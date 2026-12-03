import PortfolioContext from "@/context/context";
import { useAppDispatch, useAppSelector } from "@/context/redux/hooks";
import { Box, Tooltip, Typography } from "@mui/material";
import Link from "next/link";
import React, { useContext, useState } from "react";

const textHan = `MyHome 진행 과정 중 발생한 문제와 해결을 담았습니다.`;
const textEng = `About IoT Project Version 1`;

export default function Portfolio() {
  const { prefix } = useContext(PortfolioContext);
  const smallMode = useAppSelector((state) => state.page.smallMode);
  const language = useAppSelector((state) => state.language.type);
  const fontSize = smallMode ? 18 : 32;

  const [hover, setHover] = useState(false);
  return (
    <div
      style={{
        padding: smallMode ? "1rem 0.5rem" : "2rem",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        onMouseOver={() => {
          setHover(true);
        }}
        onMouseOut={() => {
          setHover(false);
        }}
        style={{
          height: "auto",
          width: "100%",
          maxWidth: smallMode ? "100%" : "300px",
        }}
      >
        <Link
          href={`${prefix}/portfolio-sequence`}
          target="_blank"
          style={{ display: "block", width: "100%" }}
        >
          <Tooltip
            title={smallMode ? "" : language ? `${textHan}` : `${textEng}`}
            arrow
            placement="left"
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                cursor: "pointer",
                height: "100%",
              }}
            >
              <Box
                sx={{ height: "100%", width: "100%", minWidth: 0 }}
              >
                <div
                  style={{
                    overflow: "hidden",
                    borderRadius: "15px",
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  <img
                    alt="profile"
                    src={`${prefix}/image/sequence.png`}
                    width="100%"
                    height="auto"
                    style={
                      smallMode
                        ? {
                            borderRadius: "15px",
                            objectFit: "cover",
                            width: "100%",
                          }
                        : {
                            borderRadius: "15px",
                            objectFit: "cover",
                            transform: hover ? "scale(1.1)" : "scale(1.0)",
                            transition: "transform 0.3s ease",
                          }
                    }
                  />
                </div>
                <Box sx={{ margin: "1rem", minWidth: 0 }}>
                  {language ? (
                    <div>
                      <Typography fontWeight={"bold"}>
                        MyHome 진행과정
                      </Typography>
                      <Typography
                        fontSize={smallMode ? fontSize * 0.8 : fontSize * 0.4}
                        style={{
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                        }}
                      >
                        MyHome 진행 과정 중 발생한 문제와 해결을 담았습니다.
                      </Typography>
                    </div>
                  ) : (
                    <div>
                      <Typography fontWeight={"bold"}>
                        MyHome Sequence
                      </Typography>
                      <Typography
                        fontSize={smallMode ? fontSize * 0.8 : fontSize * 0.4}
                        style={{
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                        }}
                      >
                        About IoT Project Version 1
                      </Typography>
                    </div>
                  )}
                </Box>
              </Box>
            </Box>
          </Tooltip>
        </Link>
      </div>
      {/*       
      <div className="container px-4 mx-auto">
          <div className="lg:space-x-5 lg:flex lg:flex-row item-center lg:-mx-4 flex flex-col-reverse text-center lg:text-left">
              <div className="lg:px-4 lg:mt-12 ">
                {language && (
                  <h1 className="text-2xl font-bold text-gray-900 lg:text-5xl dark:text-white">
                    MyHome 진행 과정
                  </h1>
                )}
                {!language && (
                  <h1 className="text-2xl font-bold text-gray-900 lg:text-5xl dark:text-white">
                    MyHome Process
                  </h1>
                )}
                  <div className="mt-6 text-gray-800 dark:text-white">
                    {language && (
                      <div>
                      <p className="mb-4">
                        개인 프로젝트인 MyHome Project를 진행 및 리팩토링하며 업그레이드를 한 과정을 담은 포트폴리오입니다.
                      </p>
                      <p className="mb-4">
                        개발 과정을 통하여 얻은 에러 및 해결 방안, 그리고 깨달은 점 등을 담았습니다.
                      </p>
                      <p className="mb-4">
                        더 자세한 내용과 과정은 포트폴리오를 클릭하셔서 확인하실 수 있습니다. 감사합니다.
                      </p>
                  </div>
                    )}
                    {!language && (
                      <div>
                      <p className="mb-4">
                        This is a portfolio that contains the process of progressing and refactoring and upgrading my personal project, the MyHome Project.
                      </p>
                      <p className="mb-4">
                        It contains errors, solutions, and realizations obtained through the development process.
                      </p>
                      <p className="mb-4">
                        You can click on the portfolio for more details and process, thank you.
                      </p>
                  </div>
                    )}
                </div>
              </div>
              <div className="flex-shrink-0 lg:mt-12 lg:px-4 mb-10" style={{margin:'auto'}}>
                  <img
                      alt="profile"
                      src={`${prefix}/image/sequence.png`}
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
