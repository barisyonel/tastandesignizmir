import type { MetadataRoute } from "next";
import { ACIKLAMA, MARKA } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "tastandesign, İzmir iç mimarlık",
    short_name: MARKA,
    description: ACIKLAMA,
    start_url: "/",
    display: "browser",
    lang: "tr",
    background_color: "#FFFFFF",
    theme_color: "#0D1B33",
    icons: [{ src: "/icon.png", sizes: "any", type: "image/png" }],
  };
}
