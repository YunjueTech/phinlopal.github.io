import { useInView } from "./motion";

type Cell = { s: "sq" | "circle" | "tri" | "tri2" | "dia" | "half" | "halfd" | "logo" | "small" | ""; c: string };

const C = (s: Cell["s"], c = ""): Cell => ({ s, c });
const ROWS: Cell[][] = [
  [C("small", "bg-sky"), C("sq", "bg-sage"), C("tri", "bg-coral"), C(""), C("sq", "bg-lime"), C("sq", "bg-sage"), C("sq", "bg-lime"), C("dia", "bg-coral"), C("sq", "bg-peach"), C(""), C("")],
  [C(""), C("circle", "bg-lime"), C("sq", "bg-peach"), C("tri2", "bg-coral"), C("sq", "bg-sky"), C("logo", "bg-coral"), C("sq", "bg-sky"), C("halfd", "bg-sage"), C("halfd", "bg-sage"), C("sq", "bg-lime"), C("")],
  [C("small", "bg-sage"), C("sq", "bg-lime-soft"), C(""), C("sq", "bg-sage"), C("sq", "bg-coral"), C("half", "bg-sage"), C("sq", "bg-lime-soft"), C("sq", "bg-sky"), C("sq", "bg-lime"), C(""), C("small", "bg-lime-soft")],
];

function Shape({ cell }: { cell: Cell }) {
  const { s, c } = cell;
  if (!s) return <div />;
  const map: Record<string, string> = {
    sq: "",
    circle: "rounded-full",
    tri: "[clip-path:polygon(0_100%,100%_0,100%_100%)]",
    tri2: "[clip-path:polygon(0_100%,100%_0,0_0)]",
    dia: "[clip-path:polygon(50%_0,100%_50%,50%_100%,0_50%)]",
    half: "rounded-t-full",
    halfd: "rounded-b-full",
    small: "scale-75",
    logo: "rounded-full grid place-items-center",
  };
  return (
    <div className={`aspect-square ${c} ${map[s]}`}>
      {s === "logo" && (
        <span className="grid size-1/3 place-items-center rounded-full bg-ink">
          <span className="size-1/2 rounded-full bg-lime" />
        </span>
      )}
    </div>
  );
}

/** Geometric tile mosaic that pops in cell-by-cell (loopsii footer motif). */
export function Mosaic() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2);
  return (
    <div ref={ref} className="corners grid grid-cols-11 border-y border-hairline">
      {ROWS.flat().map((cell, i) => (
        <div
          key={i}
          className="transition-all duration-700 [transition-timing-function:var(--ease-out-expo)]"
          style={{
            transitionDelay: `${(i % 11) * 45 + Math.floor(i / 11) * 80}ms`,
            transform: inView ? "none" : "scale(0) rotate(-45deg)",
            opacity: inView ? 1 : 0,
          }}
        >
          <Shape cell={cell} />
        </div>
      ))}
    </div>
  );
}
