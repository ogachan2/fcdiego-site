import assert from "node:assert/strict";
import { test } from "node:test";
import { MAX_NEWS_IMAGE_SIZE, validateNewsImage } from "../src/lib/news-image-rules";

test("JPEG・PNG・WebPは3MBまで受け付ける", () => {
  for (const type of ["image/jpeg", "image/png", "image/webp"]) {
    assert.equal(validateNewsImage({ type, size: MAX_NEWS_IMAGE_SIZE }), null);
  }
});

test("3MBを超える画像は送信前・保存前に拒否する", () => {
  assert.match(validateNewsImage({ type: "image/png", size: MAX_NEWS_IMAGE_SIZE + 1 })!, /3MB/);
});

test("対応していない形式を拒否する", () => {
  for (const type of ["image/gif", "image/svg+xml", "text/html", ""]) {
    assert.match(validateNewsImage({ type, size: 100 })!, /JPG/);
  }
});
