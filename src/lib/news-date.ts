const TIME_ZONE = "Asia/Tokyo";

export function formatNewsDate(date: Date) {
  return new Intl.DateTimeFormat("ja-JP", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

export function toNewsDateInputValue(date: Date) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function parseNewsDate(value: string) {
  if (!value) return new Date();

  const date = new Date(`${value}T00:00:00.000+09:00`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(date.getTime()) || toNewsDateInputValue(date) !== value) {
    throw new Error("掲載日を正しく入力してください。");
  }
  return date;
}
