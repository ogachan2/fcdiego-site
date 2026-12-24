import { randomUUID } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { validateNewsImage } from "@/lib/news-image-rules";

const NEWS_IMAGE_BUCKET = "news-images";

function getSupabaseAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    throw new Error(
      "NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required for image uploads.",
    );
  }

  return createClient(url, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

function getFileExtension(file: File) {
  const extension = file.name.split(".").pop()?.toLowerCase();

  if (extension && /^[a-z0-9]+$/.test(extension)) {
    return extension;
  }

  if (file.type === "image/png") return "png";
  if (file.type === "image/webp") return "webp";

  return "jpg";
}

export async function uploadNewsImage(file: File) {
  if (file.size === 0) {
    return null;
  }

  const validationError = validateNewsImage(file);
  if (validationError) throw new Error(validationError);

  const supabase = getSupabaseAdminClient();
  const extension = getFileExtension(file);
  const path = `${new Date().getFullYear()}/${randomUUID()}.${extension}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  const { error } = await supabase.storage.from(NEWS_IMAGE_BUCKET).upload(path, buffer, {
    contentType: file.type,
    upsert: false,
  });

  if (error) {
    throw new Error(`画像アップロードに失敗しました: ${error.message}`);
  }

  const { data } = supabase.storage.from(NEWS_IMAGE_BUCKET).getPublicUrl(path);

  return data.publicUrl;
}
