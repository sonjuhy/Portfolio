import React from "react";
import type { GetStaticProps } from "next";
import PortfolioDetailLayout from "@/components/portfolio/PortfolioDetailLayout";
import InfraTimeline from "@/components/infra";
import {
  getVisionicGalleryImages,
  type GalleryImageItem,
} from "@/modules/visionicGallery";

interface PageProps {
  galleryImages: GalleryImageItem[];
}

export default function PortfolioVisionicInfraPage({ galleryImages }: PageProps) {
  return (
    <PortfolioDetailLayout
      title="Visionic Studio MLOps Infrastructure"
      description="FastAPI, DuckDB, and tmux based async MLOps monitoring server & automated training framework."
    >
      <InfraTimeline galleryImages={galleryImages} />
    </PortfolioDetailLayout>
  );
}

export const getStaticProps: GetStaticProps<PageProps> = async () => {
  const galleryImages = getVisionicGalleryImages("infra");
  return {
    props: {
      galleryImages,
    },
  };
};
