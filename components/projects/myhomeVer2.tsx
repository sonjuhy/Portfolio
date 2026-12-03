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

const textHan = `기존 MyHome Project를 리팩토링 및 추가 하는
프로젝트입니다. IoT 서비스, 클라우드, 날씨 정보 제공,
공지사항 등 기능을 모바일(안드로이드)에서 뿐만 아니라
웹에서도 사용 할 수 있도록 하는 프로젝트입니다. 백엔드
개편으로 보안과 성능 또한 향상시켰습니다.`;

const textEng = ` A project to refactoring and add an existing MyHome
Project. It is a project to make functions such as IoT
services, cloud, weather information provision, and
announcements available not only on mobile(Android)
but also on the web. The backend revamp also improves
security and performance.`;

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
          href="https://github.com/sonjuhy/MyHomeVer2"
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
                    alt="profile"
                    src={`${prefix}/image/MyHome2.0_title_image.png`}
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
                <Box
                  sx={{
                    margin: "1rem",
                  }}
                >
                  <Typography fontSize={smallMode ? 12 : undefined}>
                    Personal ▪ 2023.01 ~ 2023.10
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
                    MyHome Project Ver 2.0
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
              MyHome Project Ver 2.0
            </h1>
            <div className="mt-6 text-gray-800 ">
              {language && (
                <div>
                  <p className="mb-4">
                    기존 MyHome Project를 리팩토링 및 추가 하는 프로젝트입니다.
                    IoT 서비스, 클라우드, 날씨 정보 제공, 공지사항 등 기능을
                    모바일(안드로이드)에서 뿐만 아니라 웹에서도 사용 할 수
                    있도록 하는 프로젝트입니다. 백엔드 개편으로 보안과 성능 또한
                    향상시켰습니다. 이 프로젝트는 개인 프로젝트입니다.
                  </p>
                  <p className="mb-4">
                    안드로이드 리팩토링, IoT 펌웨어(ESP8266), 백엔드(Spring Boot
                    & Django), 웹(NextJS)를 담당하였습니다.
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
                    A project to refactoring and add an existing MyHome Project.
                    It is a project to make functions such as IoT services,
                    cloud, weather information provision, and announcements
                    available not only on mobile(Android) but also on the web.
                    The backend revamp also improves security and performance.
                    This project is a private project.
                  </p>
                  <p className="mb-4">
                    Here, I was in charge of Android refactoring, Iot
                    firmware(ESP8266) change, Back-end(Spring Boot & Django),
                    Web(NextJS)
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
              src={`${prefix}/image/MyHome2.0_title_image.png`}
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
