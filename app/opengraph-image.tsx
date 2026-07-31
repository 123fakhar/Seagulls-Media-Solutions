import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/content/site";

export const alt = `${siteConfig.name} — Performance Marketing & Customer Acquisition`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #0A1628 0%, #14274A 55%, #1E3A5F 100%)",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-80px",
            top: "-40px",
            width: "520px",
            height: "520px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(15,42,84,0.45) 0%, rgba(198,161,91,0.08) 45%, transparent 70%)",
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "32px",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "10px",
              background: "#0F2A54",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: "22px",
                height: "3px",
                background: "#C6A15B",
                display: "flex",
              }}
            />
          </div>
          <span
            style={{
              fontSize: "22px",
              fontWeight: 600,
              color: "#94A3B8",
              letterSpacing: "0.04em",
            }}
          >
            {siteConfig.shortName}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: "58px",
            fontWeight: 600,
            color: "#F5F3EC",
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            maxWidth: "900px",
          }}
        >
          <span>Own Your Outcome</span>
        </div>

        <p
          style={{
            marginTop: "28px",
            fontSize: "24px",
            color: "#94A3B8",
            lineHeight: 1.45,
            maxWidth: "780px",
            display: "flex",
          }}
        >
          {siteConfig.tagline}
        </p>
      </div>
    ),
    { ...size },
  );
}
