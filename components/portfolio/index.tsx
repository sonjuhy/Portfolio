import { useAppSelector } from "@/context/redux/hooks";
import { Divider, Grid, Typography } from "@mui/material";
import React from "react";

import DefaultPortfolio from "./defaultPortfolio";
import AgentConciergePortfolio from "./agentConciergePortfolio";
import DelvePortfolio from "./delvePortfolio";
import MyHomeSequencePortfolio from "./myHomeSequencePortfolio";
import MyHomeVer1Portfolio from "./myHomeVer1Portfolio";
import MyHomeVer2Portfolio from "./myHomeVer2Portfolio";
import VisionicNetHistoryPortfolio from "./visionicNetHistoryPortfolio";
import VisionicStudioInfraPortfolio from "./visionicStudioInfraPortfolio";

const MainComponent = () => {
  const smallMode = useAppSelector((state) => state.page.smallMode);
  const language = useAppSelector((state) => state.language.type);
  return (
    <div>
      <div
        style={{
          width: "100%",
          paddingLeft: "1rem",
          paddingRight: "1rem",
          boxSizing: "border-box",
        }}
      >
        <div style={{ paddingTop: smallMode ? "1.5rem" : "2rem", paddingBottom: smallMode ? "1.5rem" : "2rem" }}>
          {language && (
            <div>
              <Typography
                fontWeight={"bold"}
                fontSize={smallMode ? 15 : 20}
                style={{ marginBottom: "0.5rem" }}
              >
                저의 포트폴리오를 소개하는 페이지 입니다.
              </Typography>
              <Typography fontSize={smallMode ? 13 : 16}>
                ▪ 포트폴리오를 클릭시, 해당 사이트 또는 상세 내역으로 이동합니다.
              </Typography>
            </div>
          )}
          {!language && (
            <div>
              <Typography
                fontWeight={"bold"}
                fontSize={smallMode ? 16 : 20}
                style={{ marginBottom: "0.5rem" }}
              >
                This page introduces you to my portfolios.
              </Typography>
              <Typography fontSize={smallMode ? 13 : 16}>
                ▪ Click on each portfolio to view details or navigate to its website.
              </Typography>
            </div>
          )}
        </div>

        <br />
        <Divider variant="middle" />

        <div
          id="content_container"
          style={{ transition: "width 0.5s, height 0.5s" }}
        >
          {smallMode ? (
            <div style={{ marginBottom: "1rem" }}>
              <DefaultPortfolio />
              <AgentConciergePortfolio />
              <DelvePortfolio />
              <VisionicNetHistoryPortfolio />
              <VisionicStudioInfraPortfolio />
              <MyHomeSequencePortfolio />
              <MyHomeVer1Portfolio />
              <MyHomeVer2Portfolio />
            </div>
          ) : (
            <Grid container alignItems="stretch">
              <Grid item xs={12} md={6}>
                <DefaultPortfolio />
              </Grid>
              <Grid item xs={12} md={6}>
                <AgentConciergePortfolio />
              </Grid>
              <Grid item xs={12} md={6}>
                <DelvePortfolio />
              </Grid>
              <Grid item xs={12} md={6}>
                <VisionicNetHistoryPortfolio />
              </Grid>
              <Grid item xs={12} md={6}>
                <VisionicStudioInfraPortfolio />
              </Grid>
              <Grid item xs={12} md={6}>
                <MyHomeSequencePortfolio />
              </Grid>
              <Grid item xs={12} md={6}>
                <MyHomeVer1Portfolio />
              </Grid>
              <Grid item xs={12} md={6}>
                <MyHomeVer2Portfolio />
              </Grid>
            </Grid>
          )}
        </div>
      </div>
    </div>
  );
};
export default MainComponent;
