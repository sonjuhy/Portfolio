import React from "react";

import PortfolioContext from "../../context/context";
import { useContext } from "react";

import AgentConcierge from "./agentConcierge";
import Delve from "./delve";
import MyHomeVer1 from "./myhomeVer1";
import MyHomeVer2 from "./myhomeVer2";
import OctopUs from "./octopUs";
import Detective from "./detective";
import Gagesajang from "./gagesajang";
import Study from "./study";
import AIStudy from "./aiStudy";
import VLMStudy from "./vlmStudy";
import Link from "next/link";
import { useAppSelector } from "@/context/redux/hooks";
import { Box, Divider, Grid, Typography } from "@mui/material";

/**
 *
 * like blog page
 */
export default function Projects() {
  const smallMode = useAppSelector((state) => state.page.smallMode);
  const darkMode = useAppSelector((state) => state.page.smallMode);
  const language = useAppSelector((state) => state.language.type);

  const { prefix } = useContext(PortfolioContext);
  return (
    <div>
      <div
        style={{
          width: "100%",
          paddingLeft: smallMode ? "1rem" : "2rem",
          paddingRight: smallMode ? "1rem" : "2rem",
          boxSizing: "border-box",
        }}
      >
        {language && (
          <div>
            <Typography
              fontWeight={"bold"}
              fontSize={smallMode ? 15 : 20}
              style={{ marginBottom: "0.5rem" }}
            >
              제가 개발한 프로젝트를 소개하는 페이지 입니다.
            </Typography>
            <Typography fontSize={smallMode ? 13 : 16}>
              ▪ 프로젝트를 클릭시, 해당 프로젝트의 깃허브 또는 상세 문서로 이동합니다.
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
              This page is introduced to you about my projects.
            </Typography>
            <Typography fontSize={smallMode ? 13 : 16}>
              ▪ Click on each project to open its GitHub repository or detail page.
            </Typography>
          </div>
        )}
      </div>
      <br />
      <Divider variant="middle" />
      {smallMode ? (
        <Box sx={{ px: "0.5rem" }}>
          <AgentConcierge />
          <Delve />
          <AIStudy />
          <VLMStudy />
          <MyHomeVer2 />
          <MyHomeVer1 />
          <Gagesajang />
          <OctopUs />
          <Detective />
          <Study />
        </Box>
      ) : (
        <Grid container alignItems="stretch">
          <Grid item xs={12} md={6}>
            <AgentConcierge />
          </Grid>
          <Grid item xs={12} md={6}>
            <Delve />
          </Grid>
          <Grid item xs={12} md={6}>
            <AIStudy />
          </Grid>
          <Grid item xs={12} md={6}>
            <VLMStudy />
          </Grid>
          <Grid item xs={12} md={6}>
            <MyHomeVer2 />
          </Grid>
          <Grid item xs={12} md={6}>
            <MyHomeVer1 />
          </Grid>
          <Grid item xs={12} md={6}>
            <Gagesajang />
          </Grid>
          <Grid item xs={12} md={6}>
            <OctopUs />
          </Grid>
          <Grid item xs={12} md={6}>
            <Detective />
          </Grid>
          <Grid item xs={12} md={6}>
            <Study />
          </Grid>
        </Grid>
      )}
    </div>
  );
}
