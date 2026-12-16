import { ImageResponse } from "next/og";
import { profile } from "@/lib/portfolio";

export const alt = `${profile.name}, ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background: "#151412", color: "#f5f0e7", padding: 80, flexDirection: "column", justifyContent: "center" }}>
      <div style={{ display: "flex", color: "#efd18e", fontSize: 27 }}>{profile.initials} / PORTFOLIO</div>
      <div style={{ display: "flex", fontSize: 100, marginTop: 30 }}>{profile.name}</div>
      <div style={{ display: "flex", color: "#c6bcae", fontSize: 36, marginTop: 20 }}>{profile.title}</div>
    </div>,
    size,
  );
}
