import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Arrahman Welfare Foundation Pakistan",
    short_name: "AWF Pakistan",
    description:
      "Zakat-eligible humanitarian aid, food packages, student scholarships, and clean water in Pakistan.",
    start_url: "/",
    display: "standalone",
    background_color: "#fafbfc",
    theme_color: "#004d00",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
