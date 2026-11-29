import React from "react";

export type JsonLdData =
  | Record<string, unknown>
  | Array<Record<string, unknown>>
  | null
  | undefined;

export interface JsonLdProps {
  data: JsonLdData;
  id?: string;
}

/**
 * Safely serialize JSON-LD to prevent XSS vulnerability inside HTML <script> tags.
 * Replaces <, >, and & with unicode escape sequences so </script> cannot break out of the tag.
 */
export function safeJsonLdStringify(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");
}

export default function JsonLd({ data, id }: JsonLdProps) {
  if (!data) return null;

  // If array is passed but empty, don't render empty script tag
  if (Array.isArray(data) && data.length === 0) return null;

  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJsonLdStringify(data) }}
    />
  );
}
