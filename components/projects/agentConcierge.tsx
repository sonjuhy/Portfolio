import PortfolioContext from "@/context/context";
import { useAppSelector } from "@/context/redux/hooks";
import { Box, Paper, Tooltip, Typography } from "@mui/material";
import Link from "next/link";
import React, { useContext, useState } from "react";
import styled from "styled-components";

const MainContainer = styled.div`
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const textHan = `Slack · Ubuntu 서버 · Obsidian Vault · Google Workspace를 잇는 개인 AI 에이전트 데몬입니다. bwrap 샌드박스와 무도구 경로 분리, Slack 승인 게이트로 실사용 보안과 자동화를 함께 구현했습니다.`;

const textEng = `Personal AI assistant daemon connecting Slack, an Ubuntu server, Obsidian Vault, and Google Workspace with bubblewrap sandboxing, toolless external-text isolation, and human approval gates.`;

export default function AgentConcierge() {
  const [hover, setHover] = useState(false);
  const smallMode = useAppSelector((state) => state.page.smallMode);
  const darkMode = useAppSelector((state) => state.page.darkMode);
  const language = useAppSelector((state) => state.language.type);
  const fontSize = smallMode ? 13 : 18;
  const { prefix } = useContext(PortfolioContext);

  return (
    <div
      style={{
        padding: smallMode ? "0.75rem 0.5rem" : "2rem",
        height: "100%",
        boxSizing: "border-box",
      }}
    >
      <div
        onMouseOver={() => {
          setHover(true);
        }}
        onMouseOut={() => {
          setHover(false);
        }}
        style={{ height: "100%" }}
      >
        <Link
          href="https://github.com/sonjuhy/agent-concierge"
          target="_blank"
          style={{ display: "block", height: "100%" }}
        >
          <Tooltip
            title={smallMode ? "" : language ? `${textHan}` : `${textEng}`}
            arrow
            placement="left"
          >
            <Paper
              elevation={3}
              style={{
                display: "flex",
                flexDirection: "column",
                cursor: "pointer",
                borderRadius: "15px",
                height: "100%",
                overflow: "hidden",
              }}
            >
              <Box
                sx={{
                  width: "100%",
                  display: "flex",
                  flexDirection: "column",
                  height: "100%",
                }}
              >
                <div
                  style={{
                    overflow: "hidden",
                    borderRadius: "15px",
                    width: "100%",
                    aspectRatio: "16 / 10",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    flexShrink: 0,
                  }}
                >
                  <img
                    alt="agent-concierge Thumbnail"
                    src={`${prefix}/image/agent_concierge.svg`}
                    width="100%"
                    height="100%"
                    style={{
                      objectFit: "cover",
                      width: "100%",
                      height: "100%",
                      transform: hover ? "scale(1.1)" : "scale(1.0)",
                      transition: "transform 0.3s ease",
                    }}
                  />
                </div>
                <Box sx={{ margin: "1rem" }}>
                  <Typography fontSize={smallMode ? 12 : undefined}>
                    Personal ▪ 2026.11 ~ Present
                  </Typography>
                  <Typography
                    fontSize={fontSize}
                    fontWeight={"bold"}
                    color={
                      hover
                        ? darkMode
                          ? "#59f"
                          : "#27f"
                        : darkMode
                        ? "#fff"
                        : "#000"
                    }
                  >
                    {language
                      ? "agent-concierge (개인 AI 비서 데몬)"
                      : "agent-concierge (Personal AI Daemon)"}
                  </Typography>
                  <MainContainer>
                    <Typography
                      fontSize={smallMode ? 11 : 12}
                      style={smallMode ? { marginTop: "0.5rem" } : {}}
                    >
                      {language ? `${textHan}` : `${textEng}`}
                    </Typography>
                  </MainContainer>
                </Box>
              </Box>
            </Paper>
          </Tooltip>
        </Link>
      </div>
    </div>
  );
}
