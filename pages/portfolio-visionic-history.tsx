import React from "react";
import type { GetStaticProps } from "next";
import PortfolioDetailLayout from "@/components/portfolio/PortfolioDetailLayout";
import HistoryTimeline from "@/components/history";
import {
  getVisionicGalleryImages,
  type GalleryImageItem,
} from "@/modules/visionicGallery";

interface PageProps {
  galleryImages: GalleryImageItem[];
}

export default function PortfolioVisionicHistoryPage({
  galleryImages,
}: PageProps) {
  return (
    <PortfolioDetailLayout
      title="AI Optimization History"
      description="Backbone architecture evolution, DDP training optimization, and Edge/ONNX inference benchmark history."
    >
      <HistoryTimeline galleryImages={galleryImages} />
    </PortfolioDetailLayout>
  );
}

export const getStaticProps: GetStaticProps<PageProps> = async () => {
  const galleryImages = getVisionicGalleryImages("history");
  return {
    props: {
      galleryImages,
    },
  };
};
