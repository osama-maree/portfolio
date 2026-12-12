import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { hero, person } from "@/content/profile";

// The card LinkedIn, Slack and X show when someone shares the site: the hero in miniature, built once at build time
// from the same profile data, in the site's dark theme and font.

export const alt = `${person.name}, ${person.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const assets = join(process.cwd(), "src/assets");
const [medium, extraBold, photo] = await Promise.all([
  readFile(join(assets, "fonts/SchibstedGrotesk-500.ttf")),
  readFile(join(assets, "fonts/SchibstedGrotesk-800.ttf")),
  readFile(join(assets, "osama.jpg")),
]);
const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

// The dark theme's values from globals.css. The image renderer can't read CSS variables.
const color = {
  bg: "#0c0e0a",
  line: "#272c20",
  ink: "#eceee6",
  muted: "#9ea494",
  accent: "#b8d46c",
  gold: "#e0c870",
};

const nameStyle = { fontSize: 112, fontWeight: 800, lineHeight: 0.92, letterSpacing: "-0.045em" };

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 80px",
          backgroundColor: color.bg,
          backgroundImage: "radial-gradient(circle at 82% 18%, rgba(184, 212, 108, 0.14), transparent 50%)",
          color: color.ink,
          fontFamily: "Schibsted Grotesk",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 600 }}>
          <div style={nameStyle}>{person.firstName}</div>
          <div
            style={{
              ...nameStyle,
              backgroundImage: `linear-gradient(95deg, ${color.accent}, ${color.gold})`,
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {person.lastName}
          </div>
          <div style={{ marginTop: 44, fontSize: 34, fontWeight: 800, letterSpacing: "-0.01em" }}>{person.role}</div>
          <div style={{ marginTop: 12, fontSize: 28, lineHeight: 1.3, color: color.muted }}>{hero.headline}</div>
          <div style={{ marginTop: 40, fontSize: 24, color: color.accent }}>{new URL(person.site).host}</div>
        </div>

        <div
          style={{
            display: "flex",
            position: "relative",
            width: 380,
            height: 475,
            borderRadius: 32,
            overflow: "hidden",
            border: `1px solid ${color.line}`,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- the image renderer only takes a plain img */}
          <img src={photoSrc} alt="" width={380} height={475} style={{ objectFit: "cover" }} />
          {person.openToWork && (
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                display: "flex",
                justifyContent: "flex-end",
                padding: "80px 20px 20px",
                backgroundImage: `linear-gradient(to top, ${color.bg}, rgba(12, 14, 10, 0))`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "8px 16px",
                  borderRadius: 999,
                  border: `1px solid ${color.line}`,
                  backgroundColor: "rgba(12, 14, 10, 0.85)",
                  fontSize: 18,
                  fontWeight: 500,
                }}
              >
                <div style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: color.accent }} />
                Open to new roles
              </div>
            </div>
          )}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Schibsted Grotesk", data: medium, weight: 500, style: "normal" },
        { name: "Schibsted Grotesk", data: extraBold, weight: 800, style: "normal" },
      ],
    },
  );
}
