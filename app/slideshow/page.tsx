import type { Metadata } from "next";
import Slideshow from "@/components/Slideshow";
import { galleryPhotos } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Slideshow",
  description: "The 2026 race season in photos, full screen.",
  // A kiosk view of photos already on the Team page: nothing new to index.
  robots: { index: false },
};

export default function SlideshowPage() {
  return <Slideshow photos={galleryPhotos} />;
}
