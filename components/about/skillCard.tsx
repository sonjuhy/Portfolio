import { useAppSelector } from "@/context/redux/hooks";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import { Box, Divider, Grid, Stack, Tab, Typography } from "@mui/material";
import { motion } from "framer-motion";
import React, { useState } from "react";

interface SkillCategory {
  titleKo: string;
  titleEn: string;
  items: string[];
}

interface SkillTabConfig {
  value: string;
  labelKo: string;
  labelEn: string;
  wrapped?: boolean;
  categories: SkillCategory[];
}

const SKILL_TABS: SkillTabConfig[] = [
  {
    value: "Available",
    labelKo: "사용 가능",
    labelEn: "Available",
    categories: [
      {
        titleKo: "AI / ML",
        titleEn: "AI / ML",
        items: ["Python", "PyTorch", "YOLO V11", "ONNX / TFLite", "LLM Agent / RAG"],
      },
      {
        titleKo: "백엔드 & DB",
        titleEn: "Backend & DB",
        items: ["FastAPI", "JAVA", "Spring Boot", "MySQL", "SQLAlchemy"],
      },
      {
        titleKo: "모바일",
        titleEn: "Mobile",
        items: ["Android (Java)"],
      },
      {
        titleKo: "인프라 & 협업",
        titleEn: "Infra & Tools",
        items: ["Docker", "Ubuntu", "Git"],
      },
    ],
  },
  {
    value: "Experienced",
    labelKo: "사용 경험",
    labelEn: "Experienced",
    categories: [
      {
        titleKo: "AI / 온디바이스 추론",
        titleEn: "AI / On-Device",
        items: ["LiteRT-LM", "OnnxRuntime", "OpenVINO"],
      },
      {
        titleKo: "백엔드 & 메시징",
        titleEn: "Backend & Messaging",
        items: [
          "Spring Security",
          "Spring Cloud GateWay",
          "Django",
          "Kafka",
          "Redis",
          "Socket I/O",
        ],
      },
      {
        titleKo: "프론트엔드 & 모바일",
        titleEn: "Frontend & Mobile",
        items: [
          "TypeScript",
          "React.js",
          "NextJS",
          "Kotlin",
          "Jetpack Compose",
        ],
      },
      {
        titleKo: "DB & 인프라",
        titleEn: "Database & Infra",
        items: ["MongoDB", "Nginx", "Jenkins"],
      },
    ],
  },
  {
    value: "Document reference",
    labelKo: "문서 참조시 가능",
    labelEn: "Document reference",
    wrapped: true,
    categories: [
      {
        titleKo: "AI / 추론 최적화",
        titleEn: "AI / Inference",
        items: ["TensorRT"],
      },
      {
        titleKo: "백엔드",
        titleEn: "Backend",
        items: ["Flask"],
      },
      {
        titleKo: "프론트엔드 & 모바일",
        titleEn: "Frontend & Mobile",
        items: ["React Native", "Vue.js"],
      },
    ],
  },
  {
    value: "ide",
    labelKo: "개발환경",
    labelEn: "IDE & Tools",
    categories: [
      {
        titleKo: "IDE / 에디터",
        titleEn: "IDE / Editor",
        items: [
          "Visual Studio Code",
          "Antigravity",
          "PyCharm",
          "IntelliJ",
          "Android Studio",
        ],
      },
      {
        titleKo: "DB / 원격 도구",
        titleEn: "DB / Remote Tools",
        items: ["MySQL WorkBench", "MobaXterm"],
      },
    ],
  },
  {
    value: "ai-tool",
    labelKo: "AI Tool",
    labelEn: "AI Tool",
    categories: [
      {
        titleKo: "AI 코딩 / 에이전트",
        titleEn: "AI Coding & Agent",
        items: ["Claude", "Codex", "Antigravity"],
      },
    ],
  },
];

export default function SkillCard() {
  const [value, setValue] = useState("Available");
  const smallMode = useAppSelector((state) => state.page.smallMode);
  const languageType = useAppSelector((state) => state.language.type);
  const fontSize = smallMode ? 18 : 32;

  const handleChange = (_event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  return (
    <div style={{ width: "100%", maxWidth: "100%", overflowX: "hidden" }}>
      <TabContext value={value}>
        <Stack
          direction={smallMode ? "row" : "column"}
          style={{ width: "100%", justifyContent: "left" }}
        >
          <TabList
            onChange={handleChange}
            centered={!smallMode}
            orientation={smallMode ? "vertical" : "horizontal"}
            sx={
              smallMode
                ? {
                    flexShrink: 0,
                    minWidth: "96px",
                    maxWidth: "120px",
                    "& .MuiTab-root": {
                      minWidth: "96px",
                      px: 1,
                      py: 1,
                      fontSize: "0.75rem",
                      alignItems: "flex-start",
                      textAlign: "left",
                    },
                  }
                : undefined
            }
          >
            {SKILL_TABS.map((tab) => (
              <Tab
                key={tab.value}
                label={languageType ? tab.labelKo : tab.labelEn}
                value={tab.value}
                wrapped={tab.wrapped}
              />
            ))}
          </TabList>

          <div id="tabPanelContainer" style={{ flex: 1, minWidth: 0 }}>
            {SKILL_TABS.map((tab) => (
              <TabPanel
                key={tab.value}
                value={tab.value}
                sx={
                  smallMode
                    ? {
                        p: "0.75rem 0.5rem 0.75rem 1rem",
                        wordBreak: "keep-all",
                        overflowWrap: "break-word",
                      }
                    : undefined
                }
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <Grid container spacing={smallMode ? 2 : 3}>
                    {tab.categories.map((category) => (
                      <Grid item xs={12} sm={12} md={6} lg={6} key={category.titleEn}>
                        <Box>
                          <Typography
                            fontWeight="bold"
                            fontSize={smallMode ? fontSize * 0.75 : fontSize * 0.48}
                            sx={{ opacity: 0.75 }}
                          >
                            {languageType ? category.titleKo : category.titleEn}
                          </Typography>
                          <Divider sx={{ my: 0.75 }} />
                          {category.items.map((item) => (
                            <Typography
                              key={item}
                              fontSize={smallMode ? fontSize * 0.8 : fontSize * 0.5}
                            >
                              ⦁ {item}
                            </Typography>
                          ))}
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                </motion.div>
              </TabPanel>
            ))}
          </div>
        </Stack>
      </TabContext>
    </div>
  );
}
