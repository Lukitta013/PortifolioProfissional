// Gera public/og.png (1200x630) para Open Graph / Twitter Card. Rode com `npm run og`.
import sharp from "sharp";

const W = 1200;
const H = 630;
const photo = await sharp("public/images/profile/perfil.webp")
  .resize(300, 300)
  .composite([
    {
      input: Buffer.from(
        '<svg width="300" height="300"><circle cx="150" cy="150" r="150"/></svg>',
      ),
      blend: "dest-in",
    },
  ])
  .png()
  .toBuffer();

const svg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="#16181d"/>
  <g font-family="Inter, Helvetica, Arial, sans-serif" fill="#f2f3f5">
    <text x="80" y="200" font-family="monospace" font-size="26" fill="#5fd3b0">portfólio · desenvolvimento de software</text>
    <text x="80" y="290" font-size="64" font-weight="700">Lucas Inácio</text>
    <text x="80" y="360" font-size="64" font-weight="700">de Carvalho</text>
    <text x="80" y="430" font-size="30" fill="#b4b8c2">Desenvolvimento de Software Multiplataforma</text>
    <text x="80" y="470" font-size="30" fill="#b4b8c2">FATEC São José dos Campos</text>
    <text x="80" y="550" font-family="monospace" font-size="24" fill="#8b909c">Java · Spring · TypeScript · Node.js · Python · React</text>
  </g>
</svg>`;

await sharp(Buffer.from(svg))
  .composite([{ input: photo, left: 820, top: 165 }])
  .png({ compressionLevel: 9 })
  .toFile("public/og.png");

console.log("public/og.png gerado");
