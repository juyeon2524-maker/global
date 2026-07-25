import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const eyebrow = siteConfig.brandName;
const title = "내 보장, 지금 이대로 괜찮을까?";
const subtitle = `무료 보장분석 · 상담예약 · ${siteConfig.repName} ${siteConfig.repTitle}`;

async function loadGoogleFont(text: string, weight: number) {
  const url = `https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@${weight}&text=${encodeURIComponent(
    text
  )}`;
  const css = await (await fetch(url)).text();
  const match = css.match(/src: url\(([^)]+)\) format\('(opentype|truetype)'\)/);
  if (match) {
    const res = await fetch(match[1]);
    if (res.ok) return res.arrayBuffer();
  }
  throw new Error("Failed to load font for OG image");
}

export default async function OpengraphImage() {
  const allText = eyebrow + title + subtitle;
  const [bold, medium] = await Promise.all([
    loadGoogleFont(allText, 700),
    loadGoogleFont(allText, 500),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#0b2545",
          padding: "90px",
          fontFamily: "Noto Sans KR",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              background: "#c9972e",
              display: "flex",
            }}
          />
          <span
            style={{
              fontSize: 32,
              fontWeight: 500,
              color: "#c9972e",
              letterSpacing: 1,
            }}
          >
            {eyebrow}
          </span>
        </div>

        <div
          style={{
            marginTop: 36,
            fontSize: 68,
            fontWeight: 700,
            color: "#ffffff",
            lineHeight: 1.35,
            display: "flex",
          }}
        >
          {title}
        </div>

        <div
          style={{
            marginTop: 36,
            fontSize: 30,
            fontWeight: 500,
            color: "rgba(255,255,255,0.72)",
            display: "flex",
          }}
        >
          {subtitle}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Noto Sans KR", data: bold, weight: 700, style: "normal" },
        { name: "Noto Sans KR", data: medium, weight: 500, style: "normal" },
      ],
    }
  );
}
