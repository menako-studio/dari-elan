import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const title = searchParams.get("title") || "dari elan";
    const category = searchParams.get("category") || "Photography";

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
            fontFamily: "serif",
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
              fontFamily: "sans-serif",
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
              to be the link between humans and memories.
            </span>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
              borderTop: "1px solid #DDD6C6",
              paddingTop: "28px",
              fontFamily: "sans-serif",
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
      }
    );
  } catch (e: unknown) {
    const errorMsg = e instanceof Error ? e.message : "Unknown error";
    return new Response(`Failed to generate OG image: ${errorMsg}`, {
      status: 500,
    });
  }
}
