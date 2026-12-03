import PortfolioContext from "@/context/context";
import { useAppSelector } from "@/context/redux/hooks";
import { Box, Tooltip, Typography } from "@mui/material";
import Link from "next/link";
import React, { useContext, useState } from "react";

const textHan =
  "AI 모델 구조 개선 및 인프라 분산 학습, 추론 최적화의 기술 진화 여정 기록";
const textEng =
  "Development history of backbone networks, DDP training optimization, and hybrid video inference.";

export default function VisionicNetHistoryPortfolio() {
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
          href={`${prefix}/portfolio-visionic-history`}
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
                  }}
                >
                  <img
                    alt="AI History Thumbnail"
                    src={`${prefix}/image/visionic.png`}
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
                        AI 최적화 여정 히스토리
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
                        AI Optimization History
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
