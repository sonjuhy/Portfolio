import React from "react";
import PortfolioDetailLayout from "@/components/portfolio/PortfolioDetailLayout";
import DelveDetail from "@/components/delve";

export default function PortfolioDelvePage() {
  return (
    <PortfolioDetailLayout
      title="Delve — On-device Personal AI Agent"
      description="100% on-device Android personal AI agent built with Kotlin Clean Architecture, ObjectBox HNSW, MediaPipe, and LiteRT-LM Gemma 3n."
    >
      <DelveDetail />
    </PortfolioDetailLayout>
  );
}
