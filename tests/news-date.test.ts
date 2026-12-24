import assert from "node:assert/strict";
import { after, test } from "node:test";
import { formatNewsDate, parseNewsDate, toNewsDateInputValue } from "../src/lib/news-date";

const previousTimeZone = process.env.TZ;
after(() => { if (previousTimeZone === undefined) delete process.env.TZ; else process.env.TZ = previousTimeZone; });

for (const timeZone of ["UTC", "America/Los_Angeles", "Asia/Tokyo"]) {
  test(`掲載日がサーバーのタイムゾーンに左右されない: ${timeZone}`, () => {
    process.env.TZ = timeZone;
    const date = parseNewsDate("2026-05-16");
    assert.equal(date.toISOString(), "2026-05-15T15:00:00.000Z");
    assert.equal(formatNewsDate(date), "2026年5月16日");
    assert.equal(toNewsDateInputValue(date), "2026-05-16");
  });
}

test("月末・年末と、存在しない日付を扱える", () => {
  for (const date of ["2026-01-01", "2026-12-31", "2028-02-29"]) {
    assert.equal(toNewsDateInputValue(parseNewsDate(date)), date);
  }
  for (const invalid of ["2026-02-30", "2026-13-01", "not-a-date"]) {
    assert.throws(() => parseNewsDate(invalid), /掲載日/);
  }
});
