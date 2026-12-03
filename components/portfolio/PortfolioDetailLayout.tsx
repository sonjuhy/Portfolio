import React, { ReactNode, useContext, useEffect, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { useTheme as useNextTheme } from "next-themes";

import PortfolioContext from "@/context/context";
import { useAppDispatch, useAppSelector } from "@/context/redux/hooks";
import { changeLanguageMode } from "@/context/redux/feature/languageType/languageSlice";
import {
  changeDarkMode,
  changeSmallMode,
} from "@/context/redux/feature/pageSize/pageSlice";

interface PortfolioDetailLayoutProps {
  title: string;
  description?: string;
  children: ReactNode;
}

export default function PortfolioDetailLayout({
  title,
  description = "Development History Store",
  children,
}: PortfolioDetailLayoutProps) {
  const { prefix } = useContext(PortfolioContext);
  const darkMode = useAppSelector((state) => state.page.darkMode);
  const language = useAppSelector((state) => state.language.type);
  const dispatch = useAppDispatch();
  const { resolvedTheme, setTheme } = useNextTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      dispatch(changeSmallMode(window.innerWidth <= 1024));
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [dispatch]);

  const isDark = mounted ? resolvedTheme === "dark" : darkMode;

  const toggleLanguage = () => {
    dispatch(changeLanguageMode(!language));
  };

  const toggleTheme = () => {
    const nextDark = !isDark;
    setTheme(nextDark ? "dark" : "light");
    dispatch(changeDarkMode(nextDark));
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900 dark:bg-[#191b1e] dark:text-neutral-100">
      <Head>
        <title>{`${title} | Sonjuhy Portfolio`}</title>
        <link rel="icon" href={`${prefix}/favicon.ico`} />
        <meta property="og:image" content={`${prefix}/profile.png`} />
        <meta property="og:title" content={`${title} | Sonjuhy Portfolio`} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
      </Head>

      <header className="sticky top-0 z-20 border-b border-neutral-200/80 dark:border-neutral-800 bg-white/95 dark:bg-[#191b1e]/95 backdrop-blur-sm">
        <div className="max-w-4xl px-4 mx-auto h-14 flex items-center justify-between gap-3">
          <Link
            href={`${prefix}/`}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-2 -ml-2 rounded-md text-sm font-semibold text-neutral-800 dark:text-neutral-100 hover:text-sky-600 dark:hover:text-sky-400 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500"
          >
            <span aria-hidden="true">←</span>
            <span>{language ? "포트폴리오 목록" : "Portfolio"}</span>
          </Link>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={
                language ? "Switch language to English" : "한국어로 전환"
              }
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center px-3 rounded-md text-sm font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500"
            >
              {language ? "ENG" : "한국어"}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                isDark
                  ? language
                    ? "라이트 모드로 전환"
                    : "Switch to light mode"
                  : language
                  ? "다크 모드로 전환"
                  : "Switch to dark mode"
              }
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-md text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500"
            >
              {isDark ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  className="w-5 h-5"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  className="w-5 h-5"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="w-full overflow-x-hidden">
        <div className="w-full max-w-4xl mx-auto px-4 pt-6 sm:pt-8 pb-16 antialiased">
          {children}
        </div>
      </main>
    </div>
  );
}
