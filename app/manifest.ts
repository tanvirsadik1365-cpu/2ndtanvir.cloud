import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tanvir.cloud — Digital Systems",
    short_name: "Tanvir.cloud",
    description: "Fast websites, useful apps, secure systems and clear growth tracking.",
    start_url: "/",
    display: "standalone",
    background_color: "#05070a",
    theme_color: "#071018",
    icons: [
      {
        src: "/tanvir-mark.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
