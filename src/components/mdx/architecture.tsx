import { ArrowDown } from "lucide-react";

type Layer = { label: string; nodes: string[]; accent?: boolean };

export function Architecture({ title, layers }: { title?: string; layers: Layer[] }) {
  return (
    <figure className="not-prose my-10 rounded-lg border border-border bg-bg-elev p-5 sm:p-6">
      <div className="flex flex-col">
        {/* Index keys: the diagram never reorders, and labels or box names may repeat. */}
        {layers.map((layer, i) => (
          <div key={i} className="flex flex-col items-center">
            <div className="grid w-full gap-2 sm:grid-cols-[110px_1fr] sm:items-center sm:gap-4">
              <p className="text-xs font-medium capitalize text-subtle">{layer.label}</p>
              <div className="flex flex-wrap gap-2">
                {layer.nodes.map((n, j) => (
                  <span
                    key={j}
                    className={`rounded-md border px-2.5 py-1.5 text-sm ${
                      layer.accent ? "border-accent/50 bg-accent-soft" : "border-border bg-bg"
                    }`}
                  >
                    {n}
                  </span>
                ))}
              </div>
            </div>
            {i < layers.length - 1 && (
              <ArrowDown className="my-2 size-3.5 text-subtle sm:ml-[126px] sm:self-start" aria-hidden />
            )}
          </div>
        ))}
      </div>
      {title && (
        <figcaption className="mt-5 text-sm text-muted">{title.charAt(0).toUpperCase() + title.slice(1)}</figcaption>
      )}
    </figure>
  );
}
