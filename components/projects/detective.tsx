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
const textHan = `이미지 인식 AI를 기반으로한 안드로이드 추리 게임입니다.
스토리를 진행할때 필요한 단서들을 사진 촬영, 전송하여
클리어합니다. 이 프로젝트는 삼성 청년 SW 아카데미 특화
프로젝트입니다.`;

const textEng = `It is an Android mystery game using AI based on image
detection. When proceeding with the story, the necessary
clues are acquired through photography and transmission.
It is a project conducted as a specialization project of
Samsung Youth SW Academy.`;
export default function Projects() {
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
          href="https://github.com/sonjuhy/Detective"
          target="_blank"
          style={{ display: "block", height: "100%" }}
        >
          <Tooltip
            title={smallMode ? "" : language ? `${textHan}` : `${textEng}`}
            arrow
            placement="right"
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
                    alt="profile"
                    src={`${prefix}/image/detective.png`}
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
                    Team ▪ 2022.08 ~ 2022.10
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
                    {language ? "탐정: 렌즈 속 비밀" : "Detective"}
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
      {/* <div className="container px-4 mx-auto">
        <div className="lg:space-x-5 lg:flex lg:flex-row item-center lg:-mx-4 flex flex-col-reverse text-center lg:text-left">
          <div className="lg:px-4 lg:mt-12 ">
            {language && (
              <h1 className="text-2xl font-bold text-gray-900 lg:text-5xl ">
                탐정: 렌즈 속 비밀
              </h1>
            )}
            {!language && (
              <h1 className="text-2xl font-bold text-gray-900 lg:text-5xl ">
                Detective
              </h1>
            )}
            <div className="mt-6 text-gray-800 ">
              {language && (
                <div>
                  <p className="mb-4">
                    이미지 인식 AI를 기반으로한 안드로이드 추리 게임입니다.
                    스토리를 진행할때 필요한 단서들을 사진 촬영, 전송하여
                    클리어합니다. 이 프로젝트는 삼성 청년 SW 아카데미 특화
                    프로젝트입니다.
                  </p>
                  <p className="mb-4">
                    Spring Boot 기반 백엔드(AI와 연동 관련 기능), Yolo V5기반 AI
                    학습 및 인식 그리고 AWS 서버 설정을 담당하였습니다.
                  </p>
                  <p className="mb-4">
                    클릭하여 해당 리포지토리로 이동하여 프로젝트를 즐겨주시기
                    바랍니다.
                  </p>
                </div>
              )}
              {!language && (
                <div>
                  <p className="mb-4">
                    It is an Android mystery game using AI based on image
                    detection. When proceeding with the story, the necessary
                    clues are acquired through photography and transmission. It
                    is a project conducted as a specialization project of
                    Samsung Youth SW Academy.
                  </p>
                  <p className="mb-4">
                    Here, I was in charge of spring boot-based backend(with
                    Connect AI), image detecting AI using Yolo V5, and server
                    setting using AWS(Running AI, backend).
                  </p>
                  <p className="mb-4">
                    Please enjoy my project to click this Component.
                  </p>
                </div>
              )}
            </div>
          </div>
          <div
            className="flex-shrink-0 lg:mt-12 lg:px-4 mb-10"
            style={{ margin: "auto" }}
          >
            <img
              alt="profile"
              src={`${prefix}/image/detective.png`}
              width={250}
              height={250}
              className="rounded-full"
            />
          </div>
        </div>
      </div> */}
    </div>
  );
}
