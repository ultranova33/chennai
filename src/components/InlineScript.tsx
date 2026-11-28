/**
 * Runs during HTML parsing on full page loads; inert on client renders
 * (avoids React's "script tag while rendering" warning). Pattern from the Next 16 docs.
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
