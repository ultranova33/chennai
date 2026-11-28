import { ImageResponse } from "next/og";

/** Link preview card (Reddit, WhatsApp, X): parchment, the masthead and the auto. */
export const alt = "CHENNAI, a field guide to the city";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const AUTO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="140 180 770 610"><circle cx="258" cy="712" r="62" fill="#1C1C1C"/><circle cx="258" cy="712" r="31" fill="#6E6E6E"/><circle cx="797" cy="712" r="62" fill="#1C1C1C"/><circle cx="797" cy="712" r="31" fill="#6E6E6E"/><path d="M185 470 V300 Q185 200 292 200 H688 Q742 200 786 268 L790 290 H372 Q328 290 324 336 V470 Z" fill="#FF9A12"/><path d="M650 300 H792 Q820 316 830 392 L834 470 H650 Z" fill="#1FBF5B"/><path d="M695 312 H786 Q806 320 813 392 L816 458 H695 Z" fill="#C2F5DE" stroke="#0B7A36" stroke-width="8"/><path fill-rule="evenodd" d="M183 466 H834 Q842 476 842 520 V642 Q842 664 820 664 H205 Q183 664 183 642 Z M532 466 V604 Q532 624 552 624 H630 Q650 624 650 604 V466 Z" fill="#1FBF5B"/><rect x="360" y="466" width="160" height="168" rx="14" fill="#0B7A36"/><path d="M160 684 Q160 580 256 578 Q352 580 354 684 Z" fill="#13B04E"/><path d="M700 684 Q700 580 798 578 Q894 580 896 684 Z" fill="#13B04E"/><rect x="153" y="478" width="58" height="98" rx="29" fill="#0B7A36"/><ellipse cx="176" cy="527" rx="13" ry="34" fill="#FF2A2F"/></svg>`;

/** Big Shoulders for the wordmark, fetched once and cached (base64); falls back to the default font offline. */
async function bigShoulders(): Promise<string | null> {
  "use cache";
  try {
    const css = await (await fetch("https://fonts.googleapis.com/css2?family=Big+Shoulders:wght@800&display=swap")).text();
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    return url ? Buffer.from(await (await fetch(url)).arrayBuffer()).toString("base64") : null;
  } catch {
    return null;
  }
}

export default async function Image() {
  const b64 = await bigShoulders();
  const font = b64 ? Buffer.from(b64, "base64") : null;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#EFE2C6",
          padding: "56px 72px",
          color: "#2E1D10",
          border: "18px solid #2E1D10",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, letterSpacing: 6, color: "#6A4F35" }}>
          <span>13.0827° N · 80.2707° E</span>
          <span>EST. 1639</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 40 }}>
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <span style={{ fontFamily: font ? "Big Shoulders" : undefined, fontSize: font ? 176 : 140, fontWeight: 800, letterSpacing: 6, lineHeight: 0.9, textShadow: "8px 7px 0 #D3921C" }}>CHENNAI</span>
            <span style={{ fontSize: 34, marginTop: 22, maxWidth: 620, lineHeight: 1.3 }}>
              Food, temples, old theatres, hidden gems, and a local who replies in Tanglish.
            </span>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img width={270} height={214} src={`data:image/svg+xml;base64,${Buffer.from(AUTO).toString("base64")}`} alt="" />
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          {["#12706B", "#B23A22", "#2B3768", "#B3285A", "#E2A12A"].map((c) => (
            <div key={c} style={{ width: 120, height: 16, background: c, borderRadius: 8 }} />
          ))}
        </div>
      </div>
    ),
    { ...size, fonts: font ? [{ name: "Big Shoulders", data: font, weight: 800, style: "normal" }] : [] },
  );
}
