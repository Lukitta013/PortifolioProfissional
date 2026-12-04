"use client";

import { ImageIcon, Maximize2 } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Dictionary } from "@/content/dictionary";
import type { Locale, Screenshot } from "@/content/types";
import { cn } from "@/lib/utils";

export function ProjectGallery({
  title,
  screenshots,
  locale,
  labels,
}: {
  title: string;
  screenshots: Screenshot[];
  locale: Locale;
  labels: Dictionary["projects"];
}) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [zoomed, setZoomed] = useState<Screenshot | null>(null);

  useEffect(() => {
    if (!api) return;
    const update = () => setCurrent(api.selectedScrollSnap());
    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);

  return (
    <div>
      <Carousel setApi={setApi} aria-label={`${labels.screenshots}: ${title}`}>
        <CarouselContent>
          {screenshots.map((shot, i) => (
            <CarouselItem
              key={shot.caption.pt}
              aria-label={`${i + 1} / ${screenshots.length}`}
            >
              <figure>
                <div className="relative aspect-[16/10] overflow-hidden rounded-md border bg-muted">
                  {shot.src ? (
                    <button
                      type="button"
                      onClick={() => setZoomed(shot)}
                      className="group absolute inset-0 cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
                      aria-label={`${labels.enlarge}: ${shot.caption[locale]}`}
                    >
                      <Image
                        src={shot.src}
                        alt={shot.alt[locale]}
                        fill
                        sizes="(min-width: 1024px) 560px, 100vw"
                        className="object-cover object-top"
                      />
                      <span className="absolute right-2 bottom-2 rounded-md bg-background/80 p-1.5 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                        <Maximize2 className="size-4" aria-hidden="true" />
                      </span>
                    </button>
                  ) : (
                    <div
                      role="img"
                      aria-label={shot.alt[locale]}
                      className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:24px_24px] text-muted-foreground"
                    >
                      <ImageIcon className="size-6" aria-hidden="true" />
                      <span className="font-mono text-xs">
                        {labels.placeholder}
                      </span>
                    </div>
                  )}
                </div>
                <figcaption className="mt-2 text-sm text-muted-foreground">
                  {shot.caption[locale]}
                </figcaption>
              </figure>
            </CarouselItem>
          ))}
        </CarouselContent>

        <div className="mt-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5">
            {screenshots.map((shot, i) => (
              <button
                key={shot.caption.pt}
                type="button"
                onClick={() => api?.scrollTo(i)}
                aria-label={`${labels.goTo} ${i + 1}`}
                aria-current={i === current}
                className={cn(
                  "h-1.5 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  i === current
                    ? "w-6 bg-foreground"
                    : "w-1.5 bg-muted-foreground/40 hover:bg-muted-foreground",
                )}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <CarouselPrevious
              className="static translate-y-0"
              label={labels.prev}
            />
            <CarouselNext
              className="static translate-y-0"
              label={labels.next}
            />
          </div>
        </div>
      </Carousel>

      <Dialog
        open={zoomed !== null}
        onOpenChange={(o) => !o && setZoomed(null)}
      >
        <DialogContent
          className="max-w-[min(96vw,1400px)] p-3 sm:max-w-[min(96vw,1400px)]"
          closeLabel={labels.close}
        >
          <DialogTitle className="pr-8 text-sm">{title}</DialogTitle>
          <DialogDescription>{zoomed?.caption[locale]}</DialogDescription>
          {zoomed?.src && (
            <div className="relative h-[75vh] w-full">
              <Image
                src={zoomed.src}
                alt={zoomed.alt[locale]}
                fill
                sizes="96vw"
                className="object-contain"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
