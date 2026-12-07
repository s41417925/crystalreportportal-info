import type { CSSProperties, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import type { FlowLane, FlowNode, FlowNotePart, NodeKind } from "./content";
import { useInView } from "./Reveal";

const STEP_MS = 90;

const kindClass: Record<NodeKind, string> = {
  start: "border-foreground bg-foreground text-background",
  step: "border-border bg-background text-foreground hover:border-primary/50",
  check: "border-primary/40 bg-background text-primary hover:border-primary",
  ok: "border-primary bg-primary text-primary-foreground",
  warn: "border-warn/60 bg-warn-soft text-foreground",
};

function Node({ node, small = false }: { node: FlowNode; small?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border font-medium whitespace-normal break-words max-w-full transition duration-200 ease-out hover:-translate-y-0.5 ${
        small ? "px-2.5 py-1 text-xs" : "px-3 py-2 text-[13px]"
      } ${kindClass[node.kind]}`}
    >
      {node.kind === "check" && <span aria-hidden className="size-1.5 rotate-45 bg-primary" />}
      {node.label}
    </span>
  );
}

function Step({ index, children }: { index: number; children: ReactNode }) {
  return (
    <span className="flow-item inline-flex max-w-full" style={{ "--d": `${index * STEP_MS}ms` } as CSSProperties}>
      {children}
    </span>
  );
}

export function FlowChart({
  label,
  lanes,
  note,
  showLegend,
}: {
  label: string;
  lanes: FlowLane[];
  note: FlowNotePart[] | null;
  showLegend: boolean;
}) {
  const { ref, inView } = useInView<HTMLElement>();
  let step = 0;

  return (
    <figure
      ref={ref}
      data-inview={inView}
      aria-label={`${label}流程圖`}
      className="flow mt-10 rounded-xl border border-border bg-muted/40 p-5 md:p-7"
    >
      <figcaption className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
        <span>Flow · {label}</span>
        {showLegend && (
          <span className="flex items-center gap-4 tracking-normal normal-case">
            <span className="flex items-center gap-1.5">
              <span aria-hidden className="size-1.5 rotate-45 bg-primary" />
              檢查點
            </span>
            <span className="flex items-center gap-1.5">
              <span aria-hidden className="size-2 rounded-sm bg-primary" />
              完成
            </span>
            <span className="flex items-center gap-1.5">
              <span aria-hidden className="size-2 rounded-sm border border-warn/60 bg-warn-soft" />
              例外
            </span>
          </span>
        )}
      </figcaption>

      <div className="mt-6 flex flex-col gap-6">
        {lanes.map((lane, laneIndex) => (
          <div key={laneIndex} className={laneIndex > 0 ? "border-t border-border pt-6" : ""}>
            {lane.title && <p className="mb-4 text-xs font-bold text-primary">{lane.title}</p>}
            <div className="flex flex-col items-start gap-2 md:flex-row md:flex-wrap md:items-center">
              {lane.items.map((item, i) => (
                <div key={i} className="flex max-w-full flex-col items-start gap-2 md:flex-row md:items-center">
                  {i > 0 && !Array.isArray(item) && <Step index={step++}><span aria-hidden className="grid h-5 w-10 place-items-center text-primary/50"><ArrowRight className="size-4 rotate-90 md:rotate-0" /></span></Step>}
                  <Step index={step++}>
                    {Array.isArray(item) ? (
                      <span className="flex max-w-full flex-col gap-2 border-l border-primary/40 pl-3 sm:flex-row sm:flex-wrap">
                        {item.map((node) => <span key={node.label} className="flex min-w-0 items-center gap-2"><ArrowRight aria-hidden className="size-4 shrink-0 text-primary/60" /><Node node={node} /></span>)}
                      </span>
                    ) : <Node node={item} />}
                  </Step>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {note && (
        <div className="flow-item" style={{ "--d": `${step++ * STEP_MS}ms` } as CSSProperties}>
          <p className="mt-6 flex flex-wrap items-center gap-2 border-t border-dashed border-border pt-5 text-xs text-muted-foreground">
            {note.map((part, i) =>
              typeof part !== "string" ? (
                <Node key={i} node={part} small />
              ) : part === "—" ? (
                <span key={i} aria-hidden className="w-6 border-t border-dashed border-warn" />
              ) : (
                <span key={i}>{part}</span>
              ),
            )}
          </p>
        </div>
      )}
    </figure>
  );
}
