import PortfolioContext from "@/context/context";
import { useAppSelector } from "@/context/redux/hooks";
import { Box, Tooltip, Typography } from "@mui/material";
import Link from "next/link";
import React, { useContext, useState } from "react";

const textHan =
  "Galaxy S22 기준 Gemma 3n(LiteRT-LM) + MediaPipe + ObjectBox HNSW 기반 100% 온디바이스 Android AI 에이전트";
const textEng =
  "100% on-device Android personal AI agent using LiteRT-LM Gemma 3n, MediaPipe embeddings, and ObjectBox HNSW.";

export default function DelvePortfolio() {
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
        onMouseOver={() => setHover(true)}
        onMouseOut={() => setHover(false)}
        style={{
          height: "auto",
          width: "100%",
          maxWidth: smallMode ? "100%" : "300px",
        }}
      >
        <Link
          href={`${prefix}/portfolio-delve`}
          target="_blank"
          style={{ display: "block", width: "100%" }}
        >
          <Tooltip
            title={smallMode ? "" : language ? `${textHan}` : `${textEng}`}
            arrow
            placement="right"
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
              <Box sx={{ height: "100%", width: "100%", minWidth: 0 }}>
                <div
                  style={{
                    overflow: "hidden",
                    borderRadius: "15px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    aspectRatio: "16 / 10",
                    backgroundColor: "#0d1424",
                    padding: "0.75rem",
                    boxSizing: "border-box",
                  }}
                >
                  <img
                    alt="Delve Thumbnail"
                    src={`${prefix}/image/delve.png`}
                    width={481}
                    height={486}
                    style={
                      smallMode
                        ? {
                            borderRadius: "12px",
                            objectFit: "contain",
                            maxHeight: "100%",
                            maxWidth: "100%",
                          }
                        : {
                            borderRadius: "12px",
                            objectFit: "contain",
                            maxHeight: "100%",
                            maxWidth: "100%",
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
                        Delve 온디바이스 AI 에이전트
                      </Typography>
                      <Typography
                        fontSize={smallMode ? fontSize * 0.8 : fontSize * 0.4}
                        style={{
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                        }}
                      >
                        {textHan}
                      </Typography>
                    </div>
                  ) : (
                    <div>
                      <Typography fontWeight={"bold"}>
                        Delve On-Device AI Agent
                      </Typography>
                      <Typography
                        fontSize={smallMode ? fontSize * 0.8 : fontSize * 0.4}
                        style={{
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                        }}
                      >
                        {textEng}
                      </Typography>
                    </div>
                  )}
                </Box>
              </Box>
            </Box>
          </Tooltip>
        </Link>
      </div>
    </div>
  );
}
