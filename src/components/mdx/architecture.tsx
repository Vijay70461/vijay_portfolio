import { ChevronDown } from "lucide-react";

type Layer = { label: string; nodes: string[]; accent?: boolean };

/** Simple layered architecture diagram: rows of boxes joined by arrows. */
export function Architecture({ title, layers }: { title?: string; layers: Layer[] }) {
  return (
    <figure className="not-prose my-8 rounded-xl border border-border bg-bg-elev p-5 font-mono text-xs">
      {title && (
        <figcaption className="mb-4 text-muted">
          <span className="text-accent">{"//"}</span> {title}
        </figcaption>
      )}
      <div className="flex flex-col items-stretch">
        {layers.map((layer, i) => (
          <div key={layer.label} className="flex flex-col items-center">
            <div className="w-full">
              <p className="mb-1.5 text-[10px] uppercase tracking-wider text-muted">{layer.label}</p>
              <div className="flex flex-wrap gap-2">
                {layer.nodes.map((n) => (
                  <span
                    key={n}
                    className={`rounded-md border px-2.5 py-1.5 ${
                      layer.accent
                        ? "border-accent/60 bg-accent-soft text-fg"
                        : "border-border bg-bg text-fg"
                    }`}
                  >
                    {n}
                  </span>
                ))}
              </div>
            </div>
            {i < layers.length - 1 && <ChevronDown className="my-2 size-4 text-accent" aria-hidden />}
          </div>
        ))}
      </div>
    </figure>
  );
}
