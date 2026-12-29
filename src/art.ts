/** Simple drawings for projects that don't have a picture yet. */
import type { Project } from "./content.ts";
import { s } from "./dom.ts";

const DARK = "#2b2523";
const ORANGE = "#d2431c";
const PEACH = "#f5d2c5";

function network(): SVGElement[] {
  const points = [[320, 180], [120, 90], [150, 270], [500, 80], [530, 260], [320, 40], [320, 320]] as const;
  const [centre, ...others] = points;
  return [
    ...others.map(([x, y]) => s("path", { d: `M${centre[0]} ${centre[1]}L${x} ${y}`, stroke: PEACH, "stroke-width": 3, "stroke-dasharray": "8 8", class: "flow" })),
    ...others.map(([x, y]) => s("rect", { x: x - 34, y: y - 22, width: 68, height: 44, rx: 8, fill: DARK, stroke: PEACH, "stroke-width": 3 })),
    s("circle", { cx: centre[0], cy: centre[1], r: 42, fill: ORANGE }),
  ];
}

function calendar(): SVGElement[] {
  const cells: SVGElement[] = [];
  for (let row = 0; row < 4; row += 1) {
    for (let column = 0; column < 6; column += 1) {
      const chosen = (row * 6 + column) % 7 === 3;
      cells.push(s("rect", { x: 88 + column * 80, y: 62 + row * 62, width: 66, height: 48, rx: 8, fill: chosen ? ORANGE : DARK, stroke: chosen ? ORANGE : "#55463f", "stroke-width": 2 }));
    }
  }
  return cells;
}

function chip(): SVGElement[] {
  const pins = Array.from({ length: 6 }, (_, i) => {
    const at = 118 + i * 25;
    return s("path", { d: `M205 ${at}H110M435 ${at}H530M${245 + i * 30} 65V22M${245 + i * 30} 295V338`, stroke: PEACH, "stroke-width": 5, "stroke-linecap": "round" });
  });
  return [
    ...pins,
    s("rect", { x: 205, y: 65, width: 230, height: 230, rx: 18, fill: DARK, stroke: PEACH, "stroke-width": 4 }),
    s("rect", { x: 260, y: 120, width: 120, height: 120, rx: 10, fill: ORANGE }),
  ];
}

function code(): SVGElement[] {
  const widths = [180, 260, 130, 300, 210, 90];
  return [
    s("rect", { x: 90, y: 40, width: 460, height: 280, rx: 14, fill: DARK, stroke: PEACH, "stroke-width": 3 }),
    ...widths.map((width, i) => s("rect", { x: 125 + (i % 3) * 34, y: 85 + i * 36, width, height: 13, rx: 6, fill: i % 2 ? PEACH : ORANGE })),
  ];
}

const DRAWINGS: Record<Project["art"], () => SVGElement[]> = { network, calendar, chip, code };

export function draw(kind: Project["art"]): SVGSVGElement {
  return s("svg", { viewBox: "0 0 640 360", preserveAspectRatio: "xMidYMid slice", "aria-hidden": "true" }, s("rect", { width: 640, height: 360, fill: "#1e1b1a" }), ...DRAWINGS[kind]());
}
