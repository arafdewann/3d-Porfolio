import assert from "node:assert/strict";
import { test } from "node:test";
import { jagged, makeBolt, ribbon, seeded } from "../src/storm/bolt.ts";

const top = { x: 1, y: 7 };
const hammer = { x: -0.5, y: 3 };

test("the bolt starts in the sky and ends on the hammer", () => {
  for (let seed = 0; seed < 50; seed += 1) {
    const points = jagged(top, hammer, seeded(seed));
    assert.deepEqual(points[0], top);
    assert.deepEqual(points.at(-1), hammer);
    assert.equal(points.length, 33);
    assert.ok(points.every(({ x, y }) => Math.abs(x) < 4 && y > 1 && y < 9));
  }
});

test("the same seed gives the same bolt", () => {
  assert.deepEqual(makeBolt(top, hammer, seeded(5)), makeBolt(top, hammer, seeded(5)));
  assert.notDeepEqual(makeBolt(top, hammer, seeded(5)), makeBolt(top, hammer, seeded(6)));
});

test("branches are thinner than the main bolt", () => {
  const [main, ...branches] = makeBolt(top, hammer, seeded(1));
  assert.equal(main!.width, 1);
  assert.equal(branches.length, 5);
  assert.ok(branches.every(({ width }) => width <= 0.5));
});

test("the ribbon has two triangles for each piece and no broken numbers", () => {
  const corners = ribbon({ points: [top, hammer, hammer], width: 1 }, 0.1, 0);
  assert.equal(corners.length, 2 * 6 * 3);
  assert.ok(corners.every(Number.isFinite));
});
