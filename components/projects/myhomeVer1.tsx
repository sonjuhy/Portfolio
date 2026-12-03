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

const textHan = `오래된 집을 스마트홈으로 업그레이드 하는 프로젝트입니다.
IoT 서비스, 클라우드, 날씨 정보 제공, 공지사항 등 기능을
모바일(안드로이드)에서 사용 할 수 있도록 하는 프로젝트입니다.`;

const textEng = `Upgrade MyHome Service to smart Home. Provide Iot,
Cloud, Weather Info, Notice etc... on Mobile(Android)`;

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
          href="https://github.com/sonjuhy/MyHomeVer1"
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
                    src={`${prefix}/image/MyhomeIcon.png`}
                    style={{
                      height: "100%",
                      width: "auto",
                      maxWidth: "100%",
                      objectFit: "contain",
                      transform: hover ? "scale(1.1)" : "scale(1.0)",
                      transition: "transform 0.3s ease",
                    }}
                  />
                </div>
                <Box sx={{ margin: "1rem" }}>
                  <Typography fontSize={smallMode ? 12 : undefined}>
                    Personal ▪ 2021.01 ~ 2021.7
                  </Typography>
                  <Typography
                    fontSize={fontSize * 0.8}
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
                    MyHome Project Ver 1.0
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
            <h1 className="text-2xl font-bold text-gray-900 lg:text-5xl ">
              MyHome Project Ver 1.0
            </h1>
            <div className="mt-6 text-gray-800 ">
              {language && (
                <div>
                  <p className="mb-4">
                    오래된 집을 스마트홈으로 업그레이드 하는 프로젝트입니다. IoT
                    서비스, 클라우드, 날씨 정보 제공, 공지사항 등 기능을
                    모바일(안드로이드)에서 사용 할 수 있도록 하는
                    프로젝트입니다. 이 프로젝트는 개인 프로젝트입니다.
                  </p>
                  <p className="mb-4">
                    안드로이드, IoT 펌웨어(ESP8266), 백엔드(파이썬 & PHP)를
                    담당하였습니다.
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
                    Upgrade MyHome Service to smart Home. Provide Iot, Cloud,
                    Weather Info, Notice etc... on Mobile(Android) This project
                    is a private project.
                  </p>
                  <p className="mb-4">
                    Here, I was in charge of Android, Iot firmware(ESP8266),
                    Back-end(python & PHP)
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
              src={`${prefix}/image/MyhomeIcon.png`}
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
