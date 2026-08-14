import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "MIND — evidence-based neuroscience and psychology";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f4efe6",
          color: "#1c1914",
          padding: 72,
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 6, textTransform: "uppercase" }}>Neuroscience · Psychology · Evidence</div>
        <div style={{ fontSize: 88, fontStyle: "italic", lineHeight: 1.05 }}>Understand your mind.</div>
        <div style={{ fontSize: 28, maxWidth: 800 }}>
          Educational explanations of thought, emotion, and behavior. Not a diagnosis.
        </div>
      </div>
    ),
    size,
  );
}
