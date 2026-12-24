import "./setup-dom";
import assert from "node:assert/strict";
import { afterEach, mock, test } from "node:test";
import { cleanup, fireEvent, render } from "@testing-library/react";
import NewsForm from "../src/app/admin/news/NewsForm";
import NewsUnavailable from "../src/components/NewsUnavailable";

afterEach(() => { cleanup(); mock.restoreAll(); });
const news = { title: "活動のお知らせ", category: "NEWS", date: new Date("2026-05-15T15:00:00Z"), content: "本文", imageUrl: "/existing.jpg", isPublished: false };

test("現在の画像を削除しても、チェックを戻して元の画像を残せる", () => {
  const view = render(<NewsForm action={async () => {}} news={news} submitLabel="更新する" />);
  const checkbox = view.getByLabelText("現在の画像を削除する") as HTMLInputElement;
  fireEvent.click(checkbox);
  assert.equal(checkbox.checked, true);
  assert.equal(view.container.querySelectorAll('img[src="/existing.jpg"]').length, 0);
  assert.ok(view.container.querySelector('input[name="removeImage"][value="on"]'));
  fireEvent.click(view.getByLabelText("現在の画像を削除する"));
  assert.equal(checkbox.checked, false);
  assert.equal(view.container.querySelectorAll('img[src="/existing.jpg"]').length, 2);
  assert.equal(view.container.querySelector('input[name="removeImage"]'), null);
});

test("削除指定のあと、新しい画像を選べば差し替えへ切り替わる", () => {
  mock.method(URL, "createObjectURL", () => "blob:replacement");
  mock.method(URL, "revokeObjectURL", () => {});
  const view = render(<NewsForm action={async () => {}} news={news} submitLabel="更新する" />);
  fireEvent.click(view.getByLabelText("現在の画像を削除する"));
  fireEvent.change(view.getByLabelText("画像", { exact: true }), { target: { files: [new File(["image"], "new.png", { type: "image/png" })] } });
  assert.equal((view.getByLabelText("現在の画像を削除する") as HTMLInputElement).checked, false);
  assert.equal(view.container.querySelector('input[name="removeImage"]'), null);
  assert.equal(view.container.querySelectorAll('img[src="blob:replacement"]').length, 2);
});

test("大きすぎる画像の選択時は案内を出し、保存を止める", () => {
  const view = render(<NewsForm action={async () => {}} news={news} submitLabel="更新する" />);
  fireEvent.change(view.getByLabelText("画像", { exact: true }), { target: { files: [new File([new Uint8Array(3 * 1024 * 1024 + 1)], "large.png", { type: "image/png" })] } });
  assert.match(view.getByRole("alert").textContent!, /3MB/);
  assert.equal((view.getByRole("button", { name: "更新する" }) as HTMLButtonElement).disabled, true);
  fireEvent.change(view.getByLabelText("画像", { exact: true }), { target: { files: [] } });
  assert.equal((view.getByRole("button", { name: "更新する" }) as HTMLButtonElement).disabled, false);
});

test("読込失敗時に再試行とロゴ付きInstagramへのリンクを案内する", () => {
  let resets = 0;
  const view = render(<NewsUnavailable reset={() => { resets++; }} />);
  fireEvent.click(view.getByRole("button", { name: "もう一度読み込む" }));
  assert.equal(resets, 1);
  const link = view.getByRole("link", { name: /Instagram/ });
  assert.equal(link.getAttribute("href"), "https://www.instagram.com/diego_pics_/");
  assert.ok(link.querySelector("svg"));
});
