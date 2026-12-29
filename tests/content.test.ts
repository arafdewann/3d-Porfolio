import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { content } from "../src/content.ts";

const links = [...content.social, ...content.projects.flatMap(({ link }) => link ?? [])];

test("every link and email looks right", () => {
  assert.match(content.email, /^\S+@\S+\.\S+$/);
  for (const { label, url } of links) {
    assert.ok(label.trim());
    assert.equal(new URL(url).protocol, "https:", url);
  }
});

test("every project picture exists and is described", () => {
  for (const { image, title } of content.projects) {
    if (!image) continue;
    assert.ok(image.alt.trim(), title);
    if (image.src.startsWith("/")) assert.ok(existsSync(`public${image.src}`), image.src);
  }
});
