import fs from "fs";
import path from "path";
import { GetStaticPaths, GetStaticProps } from "next";
import PortfolioContext from "@/context/context";

import Head from "next/head";
import React, { Component, ErrorInfo, ReactNode } from "react";
import { useContext, useState } from "react";
import { Button } from "react-bootstrap";

import "react-notion-x/src/styles.css";
import { Collection } from "react-notion-x/build/third-party/collection";
import { Modal } from "react-notion-x/build/third-party/modal";
import { NotionRenderer } from "react-notion-x";
import Image from "next/image";
import Link from "next/link";

import notion from "@/modules/notion";
import { Box, Stack, Typography, Button as MuiButton } from "@mui/material";
import { useAppDispatch, useAppSelector } from "@/context/redux/hooks";
import { changeLanguageMode } from "@/context/redux/feature/languageType/languageSlice";
import { changeDarkMode } from "@/context/redux/feature/pageSize/pageSlice";

class ErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { hasError: boolean }> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(_: Error) {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("NotionRenderer Error caught by ErrorBoundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }

    return this.props.children;
  }
}

const DynamicPage = ({ result, page, recordMap }: any) => {
  const { prefix } = useContext(PortfolioContext);
  const [selected, setSelected] = useState("");

  const darkMode = useAppSelector((state) => state.page.darkMode);
  const language = useAppSelector((state) => state.language.type);

  const dispatch = useAppDispatch();

  const changeLanguage = () => {
    dispatch(changeLanguageMode(!language));
  };
  const changeLocalDarkMode = () => {
    dispatch(changeDarkMode(!darkMode));
    // toggleDarkMode();
  };

  const myUrlPage = (pageId: string) => {
    if (!pageId) return `${prefix}/`;
    return `${prefix}/${pageId.replace(/-/g, "")}`;
  };
  // 페이지 내용 렌더링
  return (
    <div className="min-h-screen dark:bg-[#2f3437]">
      <Head>
        <title>Sonjuhy Portfolio</title>
        <link rel="icon" href={`${prefix}/favicon.ico`} />
        <meta property="og:image" content={`${prefix}/profile.png`} />
        <meta property="og:title" content={"Sonjuhy Portfolio"} />
        <meta property="og:description" content="Development History Store" />
        <meta property="og:type" content="website" />
      </Head>
      <div className="sticky top-0 z-20 py-2 bg-white dark:bg-[#2f3437] md:py-6 md:mb-6 ">
        <div className="container px-4 mx-auto lg:max-w-4xl flex items-center justify-between">
          <Link
            href={"/Portfolio"}
            className={
              "font-medium tracking-wider transition-colors dark:text-white hover:text-sky-500 uppercase " +
              (selected === "main" ? "text-sky-500" : "")
            }
          >
            <Typography>SonJuHy</Typography>
          </Link>
          <Stack direction={"row"} alignItems="center">
            <Link
              href={`${prefix}/`}
              className={
                "font-medium tracking-wider transition-colors dark:text-white hover:text-sky-500 uppercase " +
                (selected === "main" ? "text-sky-500" : "")
              }
              style={{ marginRight: "1rem" }}
            >
              <Typography>Home</Typography>
            </Link>
            <Button
              variant="link"
              onClick={changeLanguage}
              className={
                "font-medium tracking-wider transition-colors dark:text-white hover:text-sky-500 uppercase "
              }
              style={{ padding: 0 }}
            >
              <Typography>{language ? "한" : "ENG"}</Typography>
            </Button>
          </Stack>
        </div>
      </div>
      <div className="w-full overflow-x-hidden dark:bg-[#2f3437]">
        <div className="w-full max-w-4xl mx-auto mt-6 md:mt-16 antialiased dark:text-white">
          <div className="w-full px-4 mx-auto">
            <div className="lg:space-x-5 lg:flex lg:flex-row item-center lg:-mx-4 flex flex-col-reverse text-center lg:text-left">
              <div className="lg:px-4 lg:mt-12 ">
                {language && (
                  <h1 className="text-2xl font-bold lg:text-5xl">
                    환영합니다!
                  </h1>
                )}
                {!language && (
                  <h1 className="text-2xl font-bold lg:text-5xl">Welcome!</h1>
                )}
                <div className="mt-6 ">
                  {language && (
                    <div>
                      <div className="mb-4">
                        <p>
                          저의 개발 기록들을 모아둔 포트폴리오를 소개하는 페이지
                          입니다.
                        </p>
                        <p>
                          포트폴리오를 클릭시, 해당 포트폴리오가 표시됩니다.
                        </p>
                      </div>
                      <div className="mb-4">
                        <Typography>
                          제 포토폴리오를 즐겨주시기 바랍니다.
                        </Typography>
                      </div>
                      <div className="mb-4">
                        <Typography>
                          메인으로 다시 돌아오시려면 [홈으로] 혹은 상단의 HOME
                          을 클릭해주시기 바랍니다.
                        </Typography>
                      </div>
                    </div>
                  )}
                  {!language && (
                    <div>
                      <div className="mb-4">
                        <Typography>
                          This is a page that introduces the portfolio that
                          collects my development records.
                        </Typography>
                        <Typography>
                          When you click on a portfolio, that portfolio is
                          displayed.
                        </Typography>
                      </div>
                      <div className="mb-4">
                        <Typography>Please enjoy my Portfolio.</Typography>
                      </div>
                      <div className="mb-4">
                        <Typography>
                          To return to the main, please click [BACK TO MAIN] or
                          HOME on header.
                        </Typography>
                      </div>
                    </div>
                  )}
                  <br />
                </div>
              </div>
            </div>
            {/* {result && (
              <div>
                <Link
                  href={"/Portfolio/portfolio-default"}
                  className={
                    "font-medium tracking-wider transition-colors   hover:text-sky-500 uppercase  "
                  }
                  style={{ marginRight: "1rem" }}
                >
                  <MainPortfolio />
                </Link>
                <Link
                  href={"/Portfolio/portfolio-sequence"}
                  className={
                    "font-medium tracking-wider transition-colors   hover:text-sky-500 uppercase  "
                  }
                  style={{ marginRight: "1rem" }}
                >
                  <MyHomeSequencePortfolio />
                </Link>
              </div>
            )}
            {!result && (
              <div>
                <hr />
                <br />
                <Link
                  href={`${prefix}/portfolioPage`}
                  className={
                    "font-medium tracking-wider transition-colors   hover:text-sky-500 uppercase  "
                  }
                  style={{ marginRight: "1rem", marginLeft: "1rem" }}
                >
                  [Back to Main]
                </Link>
                <div>
                  <NotionRenderer
                    recordMap={recordMap}
                    fullPage={true}
                    mapPageUrl={myUrlPage}
                    darkMode={false}
                    disableHeader={true}
                    components={{
                      Collection,
                      Modal,
                      nextImage: Image,
                      nextLink: Link,
                    }}
                  />
                </div>
              </div>
            )} */}
            <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
              <MuiButton 
                href={`${prefix}/`}
                variant="outlined"
                color="inherit"
                sx={{ 
                  borderRadius: '20px', 
                  padding: '8px 24px', 
                  textTransform: 'none',
                  borderColor: darkMode ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.3)',
                  '&:hover': {
                    borderColor: darkMode ? '#fff' : '#000',
                  }
                }}
              >
                <Typography fontSize="1.1rem" fontWeight="500">
                  {language ? "홈으로 돌아가기" : "Back to Main"}
                </Typography>
              </MuiButton>
            </Box>
            {recordMap && recordMap.block && Object.keys(recordMap.block).length > 0 ? (
              <div className={`notion-responsive-wrapper w-full overflow-x-hidden ${darkMode ? "dark-mode" : ""}`}>
                <ErrorBoundary
                  fallback={
                    <Box sx={{ textAlign: "center", py: 10 }}>
                      <Typography variant="h6" color="text.secondary">
                        {language 
                          ? "문서의 일부 데이터가 손상되어 내용을 불러올 수 없습니다." 
                          : "Some document data is corrupted and cannot be loaded."}
                      </Typography>
                    </Box>
                  }
                >
                  <NotionRenderer
                    recordMap={recordMap}
                    fullPage={true}
                    mapPageUrl={myUrlPage}
                    darkMode={darkMode}
                    disableHeader={true}
                    components={{
                      Collection,
                      Modal,
                      nextImage: Image,
                      nextLink: Link,
                    }}
                  />
                </ErrorBoundary>
              </div>
            ) : (
              <Box sx={{ textAlign: "center", py: 10 }}>
                <Typography variant="h6" color="text.secondary">
                  {language ? "문서를 불러올 수 없거나 빈 페이지입니다." : "Cannot load document or page is empty."}
                </Typography>
              </Box>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// getStaticPaths: 동적으로 생성될 페이지 경로들을 미리 정의
export const getStaticPaths: GetStaticPaths = async () => {
  // 여기서는 간단한 예시로 두 가지 경로를 정의합니다.
  const paths = [
    { params: { page: "portfolioPage" } },
    { params: { page: "portfolio-sequence" } },
    { params: { page: "portfolio-default" } },
    { params: { page: "portfolio-MyHomeMain" } },
    { params: { page: "portfolio-MyHome1" } },
    { params: { page: "portfolio-MyHome2" } },
    { params: { page: "portfolio-OctopUs" } },
    { params: { page: "portfolio-Detective" } },
    { params: { page: "portfolio-GaGeSaJang" } },

    { params: { page: "9aad671fc8114bf69973bda9f94b7494" } },
    { params: { page: "7303e2567bde4f6d94e0b174e3deb57a" } },
    { params: { page: "c230ca2d119846c5b3f6874259808b6c" } },
    { params: { page: "b341349cf6394704ab3be7952b71a245" } },
    { params: { page: "81166bb238a44599b6d182fe456bec94" } },
    { params: { page: "d4a67bcc857744458356cc0fac192644" } },
    { params: { page: "b52d9f9451424c53b1ce110aee1defd7" } },
    { params: { page: "1984810d501c4e26828dc1b744b3a325" } },
  ];

  return {
    paths,
    fallback: false, // fallback이 false이면 정의되지 않은 경로로의 접근은 404로 처리
  };
};

// getStaticProps: 동적 페이지의 데이터를 미리 불러와서 페이지에 전달
export const getStaticProps: GetStaticProps = async ({ params }) => {
  // params.slug를 이용하여 데이터를 불러옵니다.
  const page = params?.page as string;
  var pageNum: string = "";
  switch (page) {
    case "portfolio-default":
      pageNum = "9aad671fc8114bf69973bda9f94b7494";
      break;
    case "portfolio-MyHomeMain":
      pageNum = "7303e2567bde4f6d94e0b174e3deb57a";
      break;
    case "portfolio-MyHome1":
      pageNum = "c230ca2d119846c5b3f6874259808b6c";
      break;
    case "portfolio-MyHome2":
      pageNum = "b341349cf6394704ab3be7952b71a245";
      break;
    case "portfolio-OctopUs":
      pageNum = "81166bb238a44599b6d182fe456bec94";
      break;
    case "portfolio-Detective":
      pageNum = "d4a67bcc857744458356cc0fac192644";
      break;
    case "portfolio-GaGeSaJang":
      pageNum = "b52d9f9451424c53b1ce110aee1defd7";
      break;
    case "portfolio-sequence":
      pageNum = "1984810d501c4e26828dc1b744b3a325";
      break;
    default:
      pageNum = page;
      break;
  }

  // 여기에서 데이터를 불러와야 합니다.
  const result = page === "portfolioPage" ? true : false;
  let recordMap: any = null;
  if (!result) {
    try {
      recordMap = await notion.getPage(pageNum);
    } catch (error) {
      console.warn(
        `Notion API fetch failed for ${pageNum}, falling back to local cache:`,
        error
      );
      const cachePath = path.join(
        process.cwd(),
        "data",
        "notion-cache",
        `${pageNum}.json`
      );
      if (fs.existsSync(cachePath)) {
        recordMap = JSON.parse(fs.readFileSync(cachePath, "utf-8"));
      }
    }

    // Notion block 데이터 중 id가 없어 react-notion-x에서 TypeError(replace)가 발생하는 문제 보정
    // 더불어, recordMap.block[key].value에 { value, role } 형태의 이중 구조가 감싸져서 전달되는 현상 보정 (type 에러 원인)
    if (recordMap) {
      const flattenMap = (mapObj: any) => {
        if (!mapObj) return;
        Object.keys(mapObj).forEach((key) => {
          let itemValue = mapObj[key]?.value;
          if (itemValue && itemValue.value && itemValue.role) {
            mapObj[key].value = itemValue.value;
            itemValue = mapObj[key].value;
          }
          if (itemValue && !itemValue.id) {
            itemValue.id = key;
          }
        });
      };

      flattenMap(recordMap.block);
      flattenMap(recordMap.collection);
      flattenMap(recordMap.collection_view);
    }
  }

  return {
    props: {
      result,
      page,
      recordMap,
    },
  };
};

export default DynamicPage;
