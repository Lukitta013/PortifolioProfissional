/**
 * Cloudflare Pages Function: POST /api/contact
 * Valida com Zod, verifica o Cloudflare Turnstile, aplica rate limit por IP (KV)
 * e envia o e-mail via API do Resend. Nenhuma chave chega ao navegador.
 */
import { contactSchema } from "../../lib/contact-schema";

interface KVNamespace {
  get(key: string): Promise<string | null>;
  put(
    key: string,
    value: string,
    options?: { expirationTtl?: number },
  ): Promise<void>;
}

interface Env {
  RESEND_API_KEY: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
  TURNSTILE_SECRET_KEY?: string;
  ALLOWED_ORIGIN?: string;
  RATE_LIMIT_KV?: KVNamespace;
}

type PagesContext = { request: Request; env: Env };

const RATE_LIMIT = 5; // envios por IP
const RATE_WINDOW_SECONDS = 600; // a cada 10 minutos

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

async function verifyTurnstile(
  secret: string,
  token: string | undefined,
  ip: string,
) {
  if (!token) return false;
  const body = new FormData();
  body.append("secret", secret);
  body.append("response", token);
  body.append("remoteip", ip);
  const res = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      body,
    },
  );
  const data = (await res.json()) as { success?: boolean };
  return data.success === true;
}

// shortcut: contador em KV é eventual (não atômico); para tráfego alto, use também uma regra de Rate Limiting do WAF.
async function isRateLimited(kv: KVNamespace | undefined, ip: string) {
  if (!kv) return false;
  const key = `contact:${ip}`;
  const count = Number((await kv.get(key)) ?? 0);
  if (count >= RATE_LIMIT) return true;
  await kv.put(key, String(count + 1), { expirationTtl: RATE_WINDOW_SECONDS });
  return false;
}

export const onRequestPost = async ({ request, env }: PagesContext) => {
  const origin = request.headers.get("Origin");
  if (env.ALLOWED_ORIGIN && origin !== env.ALLOWED_ORIGIN) {
    return json(403, { error: "forbidden" });
  }
  if (!request.headers.get("Content-Type")?.includes("application/json")) {
    return json(415, { error: "unsupported_media_type" });
  }
  if (Number(request.headers.get("Content-Length") ?? 0) > 10_000) {
    return json(413, { error: "payload_too_large" });
  }

  const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
  if (await isRateLimited(env.RATE_LIMIT_KV, ip)) {
    return json(429, { error: "rate_limited" });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json(400, { error: "invalid_json" });
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) return json(400, { error: "invalid_input" });
  const { name, email, message, website, turnstileToken } = parsed.data;

  // Honeypot preenchido: responde 200 para não dar pistas ao bot.
  if (website) return json(200, { ok: true });

  if (
    env.TURNSTILE_SECRET_KEY &&
    !(await verifyTurnstile(env.TURNSTILE_SECRET_KEY, turnstileToken, ip))
  ) {
    return json(403, { error: "captcha_failed" });
  }

  if (!env.RESEND_API_KEY) return json(500, { error: "not_configured" });

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: env.CONTACT_FROM_EMAIL ?? "Portfólio <onboarding@resend.dev>",
      to: [env.CONTACT_TO_EMAIL ?? "lucasinacio8000@gmail.com"],
      reply_to: email,
      subject: `[Portfólio] Nova mensagem de ${name.slice(0, 60)}`,
      text: `Nome: ${name}\nE-mail: ${email}\n\n${message}`,
      html: `<p><strong>Nome:</strong> ${escapeHtml(name)}<br><strong>E-mail:</strong> ${escapeHtml(email)}</p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    }),
  });

  if (!res.ok) return json(502, { error: "email_failed" });
  return json(200, { ok: true });
};

export const onRequest = () => json(405, { error: "method_not_allowed" });
