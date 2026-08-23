import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background: "#FAF6EF",
          padding: "80px",
        }}
      >
        <div
          style={{
            fontSize: 30,
            fontWeight: 700,
            color: "#7C2A34",
            letterSpacing: 4,
            marginBottom: 28,
          }}
        >
          CHIBA / IBARAKI LOCAL SHOKEI LAB
        </div>
        <div
          style={{
            fontSize: 66,
            fontWeight: 700,
            color: "#2F4A3B",
            textAlign: "center",
            lineHeight: 1.3,
          }}
        >
          地域の事業を、未来へつなぐ。
        </div>
        <div
          style={{
            marginTop: 36,
            fontSize: 28,
            color: "#2B2926",
          }}
        >
          {site.name}
        </div>
      </div>
    ),
    { ...size }
  );
}
