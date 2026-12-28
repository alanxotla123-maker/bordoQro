import { assetPath } from "./asset-path";

const MEDIA_BASE_URL = (process.env.NEXT_PUBLIC_MEDIA_BASE_URL ?? "").replace(
  /\/+$/,
  "",
);

export function mediaUrl(key: string): string {
  const cleanKey = key.replace(/^\/+/, "");
  if (MEDIA_BASE_URL) {
    return `${MEDIA_BASE_URL}/${cleanKey}`;
  }
  return assetPath(`/${cleanKey}`);
}
