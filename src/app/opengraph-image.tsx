import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "vcomputer26 — Your Vision, Our Innovation";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          padding: "80px",
          background:
            "radial-gradient(circle at 30% 30%, #0c4a6e 0%, #0a0a0f 60%), radial-gradient(circle at 80% 70%, #3b0764 0%, transparent 60%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "24px",
            marginBottom: "60px",
          }}
        >
          <div
            style={{
              width: "72px",
              height: "72px",
              borderRadius: "20px",
              background: "linear-gradient(135deg, #22D3EE 0%, #8B5CF6 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "36px",
              fontWeight: 700,
              color: "white",
            }}
          >
            v.
          </div>
          <div style={{ fontSize: "36px", fontWeight: 600, letterSpacing: "-0.02em" }}>
            vcomputer26
          </div>
        </div>

        <div
          style={{
            fontSize: "80px",
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            marginBottom: "32px",
            maxWidth: "1000px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div>Vos solutions digitales</div>
          <div
            style={{
              background:
                "linear-gradient(90deg, #22D3EE 0%, #38BDF8 50%, #8B5CF6 100%)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            sur mesure.
          </div>
        </div>

        <div
          style={{
            fontSize: "28px",
            color: "#94a3b8",
            maxWidth: "900px",
            lineHeight: 1.4,
          }}
        >
          Marketing, développement, e-commerce, CRM, IA — on construit, on déploie, on optimise.
        </div>

        <div
          style={{
            position: "absolute",
            bottom: "80px",
            right: "80px",
            fontSize: "22px",
            fontStyle: "italic",
            background:
              "linear-gradient(90deg, #22D3EE 0%, #8B5CF6 100%)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          Your Vision, Our Innovation.
        </div>
      </div>
    ),
    { ...size },
  );
}
