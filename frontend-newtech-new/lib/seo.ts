import type { Metadata } from "next";

export async function getSeoMetadataByPath(
  _path: string,
  fallback: Metadata,
): Promise<Metadata> {
  return fallback;
}
