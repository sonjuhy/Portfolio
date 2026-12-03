import React, { useContext, useState } from "react";
import PortfolioContext from "@/context/context";
import { useAppSelector } from "@/context/redux/hooks";
import type { GalleryImageItem } from "@/modules/visionicGallery";

interface FigureImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className: string;
  language: boolean;
}

function FigureImage({
  src,
  alt,
  width,
  height,
  className,
  language,
}: FigureImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="p-6 text-center text-sm text-neutral-600 dark:text-neutral-300">
        {language
          ? "이미지를 불러오지 못했습니다. 아래 원본 링크를 확인해 주세요."
          : "Could not load image. Open the original asset link below."}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

interface VisionicFigureProps {
  item?: GalleryImageItem;
  maxHeightClass?: string;
}

export function VisionicFigure({
  item,
  maxHeightClass,
}: VisionicFigureProps) {
  const { prefix } = useContext(PortfolioContext);
  const darkMode = useAppSelector((state) => state.page.darkMode);
  const language = useAppSelector((state) => state.language.type);

  if (!item) {
    return null;
  }

  const title = language ? item.titleKo : item.titleEn;
  const caption = language ? item.captionKo : item.captionEn;
  const fullSrc = `${prefix}${item.src}`;

  return (
    <figure
      className={`my-5 rounded-xl border overflow-hidden ${
        darkMode
          ? "bg-[#22252a] border-neutral-700"
          : "bg-neutral-50/70 border-neutral-200"
      }`}
    >
      <a
        href={fullSrc}
        target="_blank"
        rel="noopener noreferrer"
        className="block bg-neutral-100/80 dark:bg-neutral-900/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500"
      >
        <FigureImage
          src={fullSrc}
          alt={title}
          width={item.width}
          height={item.height}
          language={language}
          className={
            maxHeightClass
              ? `w-full h-auto block ${maxHeightClass}`
              : "w-full h-auto block"
          }
        />
      </a>
      <figcaption className="p-3.5 sm:p-4 border-t border-neutral-200 dark:border-neutral-700 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <div className="text-sm font-semibold flex flex-wrap items-center gap-2">
            <span>{title}</span>
            {item.isSimulated && (
              <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300 border border-amber-300/60 dark:border-amber-800">
                {language ? "재현 프리뷰" : "Simulated preview"}
              </span>
            )}
          </div>
          {caption && (
            <p className="text-xs text-neutral-600 dark:text-neutral-300 mt-1 mb-0 leading-relaxed">
              {caption}
            </p>
          )}
        </div>
        <a
          href={fullSrc}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-medium text-sky-600 dark:text-sky-400 hover:underline shrink-0 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500"
        >
          {language ? "원본 크게 보기 ↗" : "Open full size ↗"}
        </a>
      </figcaption>
    </figure>
  );
}

interface VisionicGalleryProps {
  images?: GalleryImageItem[];
}

export default function VisionicGallery({ images = [] }: VisionicGalleryProps) {
  const { prefix } = useContext(PortfolioContext);
  const darkMode = useAppSelector((state) => state.page.darkMode);
  const language = useAppSelector((state) => state.language.type);

  if (!images || images.length === 0) {
    return null;
  }

  const gridClass =
    images.length === 1 ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2";

  return (
    <section className="mb-10">
      <h2 className="text-lg sm:text-xl font-bold pb-2 mb-4 border-b border-neutral-200 dark:border-neutral-700">
        {language ? "추가 시각화 및 실행 캡처" : "Additional Visuals & Screenshots"}
      </h2>

      <div className={`grid ${gridClass} gap-4`}>
        {images.map((item) => {
          const title = language ? item.titleKo : item.titleEn;
          const caption = language ? item.captionKo : item.captionEn;
          const fullSrc = `${prefix}${item.src}`;

          return (
            <figure
              key={item.src}
              className={`m-0 rounded-xl border overflow-hidden ${
                darkMode
                  ? "bg-[#22252a] border-neutral-700"
                  : "bg-neutral-50/70 border-neutral-200"
              }`}
            >
              <a
                href={fullSrc}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-neutral-100/80 dark:bg-neutral-900/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500"
              >
                <FigureImage
                  src={fullSrc}
                  alt={title}
                  width={item.width}
                  height={item.height}
                  language={language}
                  className="w-full h-auto max-h-96 object-contain mx-auto"
                />
              </a>
              <figcaption className="p-3.5 border-t border-neutral-200 dark:border-neutral-700">
                <div className="text-sm font-semibold flex flex-wrap items-center gap-2">
                  <span>{title}</span>
                  {item.isSimulated && (
                    <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300 border border-amber-300/60 dark:border-amber-800">
                      {language ? "재현 프리뷰" : "Simulated preview"}
                    </span>
                  )}
                </div>
                {caption && (
                  <p className="text-xs text-neutral-600 dark:text-neutral-300 mt-1 mb-0 leading-relaxed">
                    {caption}
                  </p>
                )}
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
