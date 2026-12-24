export const MAX_NEWS_IMAGE_SIZE = 3 * 1024 * 1024;
export const NEWS_IMAGE_ACCEPT = "image/jpeg,image/png,image/webp";

export function validateNewsImage(file: { size: number; type: string }): string | null {
  if (!NEWS_IMAGE_ACCEPT.split(",").includes(file.type)) {
    return "画像は JPG / PNG / WebP を選んでください。";
  }
  if (file.size > MAX_NEWS_IMAGE_SIZE) {
    return "画像サイズは3MB以下にしてください。";
  }
  return null;
}
