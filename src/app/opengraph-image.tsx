import { ImageResponse } from "next/og";

export const alt = "iCreate Studios — From sketch to shipment. Clothing brand manufacturer in Lagos.";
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
          background: "#0d0d0d",
          backgroundImage: "radial-gradient(#2a2a2a 2px, transparent 2px)",
          backgroundSize: "18px 18px",
          padding: 64,
          color: "#f2f0eb",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, letterSpacing: 3, textTransform: "uppercase", color: "#a9a7a2" }}>
          <span>iCreate Studios</span>
          <span>Ojuelegba, Lagos</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 70, fontSize: 120, lineHeight: 0.9, fontWeight: 900, letterSpacing: -4, textTransform: "uppercase" }}>
          <span>From sketch</span>
          <span style={{ color: "#ff3d8b" }}>to shipment.</span>
        </div>
        <div style={{ display: "flex", marginTop: "auto", gap: 14 }}>
          {["Production", "Mockups", "Branding", "Embellishment", "Shipping"].map((t) => (
            <div key={t} style={{ display: "flex", border: "2px solid #f2f0eb", borderRadius: 999, padding: "10px 22px", fontSize: 24 }}>
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
