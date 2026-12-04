import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Casa Sol — Somewhere under the sun. A Mediterranean sanctuary in Mallorca.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Cached file reads, so the card is prerendered at build time.
 * Fonts are vendored (OFL) in src/assets/fonts to match the site's display face.
 */
async function assets() {
  "use cache";
  const root = process.cwd();
  const [photo, light, italic] = await Promise.all([
    readFile(join(root, "public/images/hero-finca-pool.jpg")),
    readFile(join(root, "src/assets/fonts/CormorantGaramond-Light.ttf")),
    readFile(join(root, "src/assets/fonts/CormorantGaramond-LightItalic.ttf")),
  ]);
  return {
    photo: `data:image/jpeg;base64,${photo.toString("base64")}`,
    light: light.buffer.slice(light.byteOffset, light.byteOffset + light.byteLength) as ArrayBuffer,
    italic: italic.buffer.slice(italic.byteOffset, italic.byteOffset + italic.byteLength) as ArrayBuffer,
  };
}

export default async function OpengraphImage() {
  const { photo, light, italic } = await assets();

  return new ImageResponse(
    (
      <div style={{ display: "flex", position: "relative", width: "100%", height: "100%", fontFamily: "Cormorant" }}>
        <img src={photo} alt="" width={1200} height={630} style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, objectFit: "cover" }} />
        <div style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, background: "rgba(37,40,34,0.42)" }} />
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            padding: "56px 72px",
            color: "#f5f1e8",
          }}
        >
          <div style={{ fontSize: 34, letterSpacing: 7 }}>CASA SOL</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 132, lineHeight: 0.92, letterSpacing: -2 }}>Somewhere</div>
            <div style={{ fontSize: 132, lineHeight: 1.02, letterSpacing: -2, fontStyle: "italic" }}>under the sun.</div>
          </div>
          <div style={{ fontSize: 26, letterSpacing: 3 }}>Mallorca · Balearic Islands</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Cormorant", data: light, weight: 300, style: "normal" },
        { name: "Cormorant", data: italic, weight: 300, style: "italic" },
      ],
    },
  );
}
