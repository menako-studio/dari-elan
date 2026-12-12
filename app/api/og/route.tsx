import { ImageResponse } from "next/og";

export const runtime = "edge";

const TAGLINE = "to be the link between humans and memories.";

// Google Fonts serves a TrueType subset of just `text` to a plain fetch (Vercel's documented pattern).
// Returns null on any failure so the card still renders in the default font.
async function loadFont(family: string, text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=${family}&text=${encodeURIComponent(text)}`)
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    const res = await fetch(url);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const title = searchParams.get("title") || "dari elan";
    const category = searchParams.get("category") || "Photography";
    const labels = `Elan Budikusumah${category}Ubud & Canggu, Balidarielan.com`;

    const [serif, serifItalic, sans] = await Promise.all([
      loadFont("EB+Garamond", title),
      loadFont("EB+Garamond:ital@1", TAGLINE),
      loadFont("Inter", labels),
    ]);
    const fonts = [
      serif && { name: "Garamond", data: serif, style: "normal" as const, weight: 400 as const },
      serifItalic && { name: "Garamond", data: serifItalic, style: "italic" as const, weight: 400 as const },
      sans && { name: "Inter", data: sans, style: "normal" as const, weight: 400 as const },
    ].filter((f) => !!f);

    // Brand palette only (see DESIGN.md); no camera or date claims
    return new ImageResponse(
      (
        <div
          style={{
            height: "100%",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            backgroundColor: "#FFFDF4",
            padding: "80px 100px",
            fontFamily: "Garamond, serif",
            color: "#1B1A17",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
              borderBottom: "1px solid #DDD6C6",
              paddingBottom: "28px",
              fontFamily: "Inter, sans-serif",
              fontSize: 24,
              color: "#5C574E",
            }}
          >
            <span>Elan Budikusumah</span>
            <span>{category}</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 88, lineHeight: 1.1, maxWidth: "960px" }}>{title}</span>
            <span style={{ fontSize: 36, fontStyle: "italic", marginTop: "24px", color: "#5C574E" }}>
              {TAGLINE}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
              borderTop: "1px solid #DDD6C6",
              paddingTop: "28px",
              fontFamily: "Inter, sans-serif",
              fontSize: 22,
              color: "#5C574E",
            }}
          >
            <span>Ubud &amp; Canggu, Bali</span>
            <span style={{ borderBottom: "2px solid #D36F83" }}>darielan.com</span>
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
        fonts,
      }
    );
  } catch (e: unknown) {
    const errorMsg = e instanceof Error ? e.message : "Unknown error";
    return new Response(`Failed to generate OG image: ${errorMsg}`, {
      status: 500,
    });
  }
}
