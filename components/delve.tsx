import React, { useContext } from "react";
import Link from "next/link";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import MemoryIcon from "@mui/icons-material/Memory";
import SmartphoneIcon from "@mui/icons-material/Smartphone";

import PortfolioContext from "@/context/context";
import { useAppSelector } from "@/context/redux/hooks";

interface PipelineCardItem {
  name: string;
  titleKo: string;
  titleEn: string;
  tech: string;
  featuresKo: string[];
  featuresEn: string[];
  accentColor: string;
  icon: React.ReactNode;
}

const rawContractText = `Agent Link v1 — HTTP Contract (Tailscale Private Mesh)
====================================================================
Transport: HTTP over Tailscale (10s connect/read timeout, UTF-8 JSON, Bearer token)
Note: Standalone variant excludes :service:service-agent-link at Gradle build time.

Endpoints implemented in Delve (linked variant):
1. GET  /v1/health   - Pre-pairing reachability check (unauthenticated)
2. POST /v1/pair     - Body: {"code":"ABCD-EFGH","device":"<Build.MODEL>"}
                       Returns: {token, api, version, places[]}
3. GET  /v1/places   - Sync geofence radii on launch, 6h interval, or places_version diff
4. POST /v1/events   - WorkManager batch (up to 50 events, ISO-8601 + device tz offset)
                       Strict parser: only {ok, duplicate, stale, rejected} dequeues id;
                       missing mandatory fields trigger retry with exponential backoff.
5. GET  /v1/context  - 60s cached schedule/todo/delivery/weather summary for local RAG
                       Prompt-injection defense: 200 chars/item, 20 items/section cap,
                       newline stripped, framed as untrusted reference data only.
6. DELETE /v1/device - Unpair device and unconditionally clear local link credentials.

Derived Event Emission Policy (when user toggles are ON):
- place enter : immediate when measured inside saved radius
- place exit  : 2 consecutive readings > (radius + 50m) with accuracy <= 100m
- location    : only outside saved places; >= 15 min elapsed or >= 500 m moved
- delivery    : whitelisted app notifications on status transition only

Verification Status:
- Both standaloneDebug and linkedDebug variants compile cleanly.
- 43 Kotlin test files verify geofencing, location policy, delivery parsing,
  pairing flow, and context formatting in isolation.
- End-to-end live phone + linked build + agent-concierge run is the next step.`;

const moduleGroups = [
  {
    group: ":app",
    modules: [":app"],
    descKo: "Compose Material 3 UI, Quick Tile, 설정 및 의존성 조립",
    descEn: "Jetpack Compose Material 3 UI, Quick Tile, settings, and DI wiring",
  },
  {
    group: ":core (6)",
    modules: [
      ":core:common",
      ":core:model",
      ":core:database",
      ":core:embedding",
      ":core:llm",
      ":core:modeldownload",
    ],
    descKo: "ObjectBox HNSW DB, MediaPipe 임베딩, LiteRT-LM Gemma 3n 추론, 모델 자산 다운로더",
    descEn: "ObjectBox HNSW DB, MediaPipe embedder, LiteRT-LM Gemma 3n inference, asset downloader",
  },
  {
    group: ":feature (5)",
    modules: [
      ":feature:capture",
      ":feature:notification",
      ":feature:usage",
      ":feature:import",
      ":feature:rag",
    ],
    descKo: "Accessibility 화면 캡처, 알림 통합, 사용량, 백업 임포트, 온디바이스 RAG 검색/도구 호출",
    descEn: "Accessibility capture, notification listener, usage telemetry, backup import, RAG/tools",
  },
  {
    group: ":service (1)",
    modules: [":service:service-agent-link"],
    descKo: "linked 빌드 전용 Tailscale Agent Link v1 클라이언트 및 WorkManager 이벤트 큐",
    descEn: "Tailscale Agent Link v1 client and WorkManager event queue (excluded in standalone)",
  },
];

const pipelineCards: PipelineCardItem[] = [
  {
    name: "On-Device Context & Vector Store",
    titleKo: "컨텍스트 수집 및 로컬 HNSW 인덱싱",
    titleEn: "Context Ingestion & Local HNSW Indexing",
    tech: "AccessibilityService · NotificationListener · ML Kit OCR · MediaPipe · ObjectBox",
    featuresKo: [
      "사용자 명시 요청(퀵타일/제스처) 및 허용 앱 대상 Accessibility 화면 캡처 + 한국어 OCR(ML Kit) · PDF 파싱",
      "NotificationListener로 메시징·배송 알림을 통합하며 불필요한 SMS 원문 조회 권한은 요구하지 않음",
      "MediaPipe Text Embedder로 기기 내부에서 벡터화한 뒤 ObjectBox HNSW 인덱스에 저장 (클라우드 전송 0건)",
      "SMS 백업 파일 및 사용자 직접 입력 과거 대화 임포트로 초기 맥락 콜드스타트 보완",
    ],
    featuresEn: [
      "User-triggered Accessibility capture (Quick Tile / gesture) with ML Kit Korean OCR and PDF text extraction",
      "Integrates messaging and parcel notifications via NotificationListener without requesting raw SMS read permissions",
      "Generates text embeddings locally with MediaPipe and indexes into ObjectBox HNSW vector DB",
      "Supports importing archived SMS backups and manual notes to avoid cold-start gaps",
    ],
    accentColor: "#2563eb",
    icon: <SmartphoneIcon fontSize="small" aria-hidden="true" />,
  },
  {
    name: "LiteRT-LM Inference & Tool Execution",
    titleKo: "Galaxy S22 기준 Gemma 3n 온디바이스 추론",
    titleEn: "Gemma 3n Inference Tuned for Galaxy S22",
    tech: "LiteRT-LM 0.16 (Gemma 3n E2B/E4B) · Clean Architecture · Android Intent Tools",
    featuresKo: [
      "AICore(Gemini Nano)가 Snapdragon 8 Gen 3+ 이상만 지원해 Galaxy S22(SD 8 Gen 1, 8GB) 대응을 위해 LiteRT-LM Gemma 3n 채택",
      "사용자 질문 의도에 따라 로컬 벡터 기록 조회 도구와 Android Intent 실행 도구를 선택적으로 호출",
      "Strict Response Parser & Backoff: linked 모드에서 서버 응답 누락/형식 오류를 5xx로 간주해 데이터 유실 방지",
      "외부 /v1/context 텍스트는 항목 200자·섹션 20건 제한 및 '참고용 데이터' 프롬프트 래핑으로 인젝션 차단",
    ],
    featuresEn: [
      "Selected LiteRT-LM Gemma 3n E2B/E4B over AICore (Gemini Nano) to support Galaxy S22 (Snapdragon 8 Gen 1, 8 GB RAM)",
      "Routes queries dynamically across local vector retrieval tools and executable Android Intent actions",
      "Applies strict JSON contract validation in linked mode to prevent silent queue drops",
      "Bounds /v1/context strings (200 chars/item, 20 items/section) and frames them as non-executable reference data",
    ],
    accentColor: "#7c3aed",
    icon: <MemoryIcon fontSize="small" aria-hidden="true" />,
  },
];

const variantComparisonRows = [
  {
    aspectKo: "모듈 구성",
    aspectEn: "Module Scope",
    standaloneKo: ":service:service-agent-link 빌드 타임 제외 (Play 배포용)",
    standaloneEn: "Excludes :service:service-agent-link at build time",
    linkedKo: "Agent Link 애드온 모듈 포함 (개인 서버 페어링 전까지 비활성)",
    linkedEn: "Includes Agent Link module (inert until explicitly paired)",
  },
  {
    aspectKo: "외부 네트워크 전송",
    aspectEn: "Outbound Data",
    standaloneKo: "없음 (최초 Gemma 3n / 임베딩 모델 파일 다운로드만 예외)",
    standaloneEn: "None (initial model weight download only)",
    linkedKo: "사용자가 켠 파생 이벤트만 본인 Tailscale 서버로 전송 (장소·이동·택배 상태)",
    linkedEn: "User-toggled derived events only (place, throttled location, parcel status) via Tailscale",
  },
  {
    aspectKo: "원문 프라이버시",
    aspectEn: "Raw Text Privacy",
    standaloneKo: "수집·임베딩·RAG·추론 100% 폰 내부 완결",
    standaloneEn: "100% on-device capture, embedding, RAG, and generation",
    linkedKo: "알림·메시지·OCR·질문/답변 원문은 linked 모드에서도 기기 외부 반출 금지",
    linkedEn: "Raw notifications, OCR, messages, and prompts never leave the phone",
  },
];

export default function DelveDetail() {
  const { prefix } = useContext(PortfolioContext);
  const darkMode = useAppSelector((state) => state.page.darkMode);
  const language = useAppSelector((state) => state.language.type);

  return (
    <div className="w-full space-y-10">
      {/* 1. Compact Banner & Document Title */}
      <header className="space-y-4">
        <div className="w-full overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800 bg-[#0d1424] flex items-center justify-center py-2">
          <img
            src={`${prefix}/image/delve.png`}
            alt="Delve On-device AI Agent Logo"
            width={481}
            height={486}
            className="h-24 sm:h-32 w-auto object-contain"
          />
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">
            {language
              ? "Delve — 100% 온디바이스 Android 개인 AI 에이전트"
              : "Delve — 100% On-Device Android Personal AI Agent"}
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed m-0">
            {language
              ? "클라우드 전송 없이 Android 기기 내부에서 화면 맥락·알림·문서를 벡터화하고 Gemma 3n 온디바이스 LLM으로 질의·실행을 수행하는 13모듈 Clean Architecture 네이티브 앱입니다."
              : "A 13-module Clean Architecture Kotlin app indexing on-device screen context, notifications, and documents into ObjectBox HNSW for local Gemma 3n RAG and tool execution."}
          </p>
        </div>
      </header>

      {/* 2. Notion Properties Table */}
      <section aria-label={language ? "프로젝트 요약 속성" : "Project properties"}>
        <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 overflow-hidden">
          <dl className="divide-y divide-neutral-200 dark:divide-neutral-800 text-sm m-0">
            <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] bg-neutral-50/70 dark:bg-neutral-900/40">
              <dt className="px-4 py-2.5 font-medium text-neutral-500 dark:text-neutral-400">
                {language ? "개발 기간" : "Period"}
              </dt>
              <dd className="px-4 py-2.5 font-medium tabular-nums">
                2026.11 ~ Present
              </dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr]">
              <dt className="px-4 py-2.5 font-medium text-neutral-500 dark:text-neutral-400">
                {language ? "역할" : "Role"}
              </dt>
              <dd className="px-4 py-2.5">
                {language
                  ? "1인 설계 · 개발 (네이티브 Android 아키텍처, 온디바이스 RAG, Agent Link v1)"
                  : "Solo Architect & Developer (Android Native Architecture, On-device RAG, Agent Link v1)"}
              </dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] bg-neutral-50/70 dark:bg-neutral-900/40">
              <dt className="px-4 py-2.5 font-medium text-neutral-500 dark:text-neutral-400">
                {language ? "타깃 기기" : "Baseline Device"}
              </dt>
              <dd className="px-4 py-2.5 font-medium">
                Galaxy S22 (Snapdragon 8 Gen 1 · 8 GB RAM) · Android API 34+
              </dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr]">
              <dt className="px-4 py-2.5 font-medium text-neutral-500 dark:text-neutral-400">
                {language ? "기술 스택" : "Stack"}
              </dt>
              <dd className="px-4 py-2.5 font-mono text-xs sm:text-sm text-neutral-700 dark:text-neutral-200">
                Kotlin 2.3 · Jetpack Compose (Material 3) · LiteRT-LM 0.16 (Gemma 3n E2B/E4B) · MediaPipe Text Embedder · ObjectBox 6 (HNSW) · ML Kit Korean OCR · WorkManager
              </dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] bg-neutral-50/70 dark:bg-neutral-900/40">
              <dt className="px-4 py-2.5 font-medium text-neutral-500 dark:text-neutral-400">
                {language ? "규모 · 검증" : "Architecture & Tests"}
              </dt>
              <dd className="px-4 py-2.5 font-medium tabular-nums text-emerald-700 dark:text-emerald-400">
                {language
                  ? "13개 Gradle 모듈 (Clean Architecture + MVVM) · Kotlin 182파일 · 단위 테스트 43파일"
                  : "13 Gradle modules (Clean Architecture + MVVM) · 182 Kotlin files · 43 unit test files"}
              </dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr]">
              <dt className="px-4 py-2.5 font-medium text-neutral-500 dark:text-neutral-400">
                {language ? "저장소" : "Repository"}
              </dt>
              <dd className="px-4 py-2.5 text-neutral-600 dark:text-neutral-300">
                {language
                  ? "Private Repository (본 페이지에 아키텍처 및 연동 규격 문서화)"
                  : "Private Repository (Architecture and protocol documented on this page)"}
              </dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] bg-neutral-50/70 dark:bg-neutral-900/40">
              <dt className="px-4 py-2.5 font-medium text-neutral-500 dark:text-neutral-400">
                {language ? "연동 서버" : "Linked Server"}
              </dt>
              <dd className="px-4 py-2.5">
                <Link
                  href={`${prefix}/portfolio-agent-concierge`}
                  className="text-sky-600 dark:text-sky-400 hover:underline rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500"
                >
                  {language
                    ? "agent-concierge — Agent Link v1 개인 AI 서버 데몬 ↗"
                    : "agent-concierge — Agent Link v1 Personal Server Daemon ↗"}
                </Link>
              </dd>
            </div>
          </dl>
        </div>

        {/* Overview Callout */}
        <div
          className={`mt-4 rounded-xl p-4 text-sm leading-relaxed border-l-4 border-violet-600 ${
            darkMode
              ? "bg-neutral-900/60 text-neutral-200"
              : "bg-neutral-50 text-neutral-800"
          }`}
        >
          {language
            ? "단독(standalone) 빌드에서는 사용자 데이터가 기기 밖으로 단 1바이트도 나가지 않는 Zero-Cloud RAG로 동작하며, 선택적 애드온(linked) 빌드에서는 Tailscale 사설망으로 파생 이벤트만 개인 agent-concierge 서버에 연결합니다."
            : "Runs 100% locally in standalone builds with Zero-Cloud RAG, and optionally pairs over Tailscale in linked builds to exchange only derived context events with a personal agent-concierge server."}
        </div>
      </section>

      {/* 3. Section 1: On-Device Pipeline */}
      <section>
        <h2 className="text-lg sm:text-xl font-bold pb-2 mb-4 border-b border-neutral-200 dark:border-neutral-800">
          {language ? "1. 온디바이스 RAG & 에이전트 파이프라인" : "1. On-Device RAG & Agentic Pipeline"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pipelineCards.map((item) => (
            <div
              key={item.name}
              className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4 sm:p-5"
              style={{ borderTop: `3px solid ${item.accentColor}` }}
            >
              <div className="flex items-center gap-2 mb-1.5">
                <span style={{ color: item.accentColor }}>{item.icon}</span>
                <h3
                  className="text-lg font-bold m-0"
                  style={{ color: item.accentColor }}
                >
                  {item.name}
                </h3>
              </div>
              <div className="text-sm font-semibold mb-1">
                {language ? item.titleKo : item.titleEn}
              </div>
              <div className="font-mono text-xs text-neutral-500 dark:text-neutral-400 mb-3 pb-3 border-b border-neutral-200 dark:border-neutral-800">
                {item.tech}
              </div>

              <ul className="list-disc pl-5 space-y-2 text-sm text-neutral-700 dark:text-neutral-300 m-0 leading-relaxed">
                {(language ? item.featuresKo : item.featuresEn).map(
                  (text, idx) => (
                    <li key={idx}>{text}</li>
                  )
                )}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Section 2: Dual Build Variants (standalone vs linked) */}
      <section>
        <h2 className="text-lg sm:text-xl font-bold pb-2 mb-4 border-b border-neutral-200 dark:border-neutral-800">
          {language ? "2. 이중 빌드 변형 (standalone vs linked)" : "2. Dual Build Variants (standalone vs linked)"}
        </h2>

        <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-neutral-50 dark:bg-neutral-900/60 border-b border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-300">
                <th className="px-4 py-2.5 font-semibold">
                  {language ? "구분" : "Dimension"}
                </th>
                <th className="px-4 py-2.5 font-semibold text-emerald-700 dark:text-emerald-400">
                  standalone (Default)
                </th>
                <th className="px-4 py-2.5 font-semibold text-sky-700 dark:text-sky-400">
                  linked (Agent Link v1)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
              {variantComparisonRows.map((row) => (
                <tr key={row.aspectEn}>
                  <td className="px-4 py-2.5 font-medium whitespace-nowrap text-neutral-800 dark:text-neutral-100">
                    {language ? row.aspectKo : row.aspectEn}
                  </td>
                  <td className="px-4 py-2.5 text-neutral-700 dark:text-neutral-300">
                    {language ? row.standaloneKo : row.standaloneEn}
                  </td>
                  <td className="px-4 py-2.5 text-neutral-700 dark:text-neutral-300">
                    {language ? row.linkedKo : row.linkedEn}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div
          className={`mt-4 rounded-xl border p-4 text-xs sm:text-sm leading-relaxed ${
            darkMode
              ? "bg-neutral-900/40 border-neutral-800 text-neutral-300"
              : "bg-amber-50/60 border-amber-200 text-neutral-800"
          }`}
        >
          <span className="font-semibold">
            {language ? "검증 상태 (솔직한 현재 범위): " : "Verification Status: "}
          </span>
          {language
            ? "standalone · linked 양쪽 빌드와 지오펜스(+50m 히스테리시스)·위치 정책(15분/500m 스로틀)·택배 파싱·페어링·컨텍스트 포맷 43개 단위 테스트 파일이 검증 완료되었으며, 실기기 + linked 빌드 + 서버 간 종단 간 통합 검증을 다음 마일스톤으로 두고 있습니다."
            : "Both standalone and linked variants compile cleanly, with 43 unit test files verifying geofence hysteresis (+50m), location throttling (15 min / 500 m), delivery parsing, pairing, and context sanitization. Live phone-to-server end-to-end verification is the next milestone."}
        </div>
      </section>

      {/* 5. Section 3: 13-Module Clean Architecture & Cross-Link */}
      <section>
        <h2 className="text-lg sm:text-xl font-bold pb-2 mb-4 border-b border-neutral-200 dark:border-neutral-800">
          {language ? "3. 13모듈 Clean Architecture 구조" : "3. 13-Module Clean Architecture"}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {moduleGroups.map((g) => (
            <div
              key={g.group}
              className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4"
            >
              <div className="text-sm font-bold text-neutral-900 dark:text-neutral-100 mb-1.5 font-mono">
                {g.group}
              </div>
              <div className="flex flex-wrap gap-1.5 mb-2.5">
                {g.modules.map((m) => (
                  <span
                    key={m}
                    className="px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 font-mono text-xs text-neutral-700 dark:text-neutral-200"
                  >
                    {m}
                  </span>
                ))}
              </div>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 m-0">
                {language ? g.descKo : g.descEn}
              </p>
            </div>
          ))}
        </div>

        <div
          className={`mt-5 rounded-xl border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 ${
            darkMode
              ? "bg-neutral-900/50 border-neutral-800"
              : "bg-neutral-50 border-neutral-200"
          }`}
        >
          <div>
            <div className="text-xs font-mono text-violet-600 dark:text-violet-400 mb-1">
              Companion Server Architecture
            </div>
            <p className="text-sm text-neutral-700 dark:text-neutral-200 m-0">
              {language
                ? "Delve의 Agent Link v1 이벤트를 수신하고 일정·할 일 맥락을 공급하는 개인 서버 데몬 구조를 확인해 보세요."
                : "Explore the companion personal server daemon receiving Delve Agent Link v1 events and supplying schedule/todo context."}
            </p>
          </div>
          <Link
            href={`${prefix}/portfolio-agent-concierge`}
            className="inline-flex items-center justify-center shrink-0 min-h-[44px] px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-500"
          >
            {language ? "agent-concierge 보기 →" : "View agent-concierge →"}
          </Link>
        </div>
      </section>

      {/* 6. Native Disclosure Block */}
      <section>
        <details
          className={`group rounded-xl border p-4 ${
            darkMode
              ? "bg-[#22252a] border-neutral-700"
              : "bg-neutral-50 border-neutral-200"
          }`}
        >
          <summary className="list-none flex items-center gap-2 text-sm font-medium text-sky-600 dark:text-sky-400 cursor-pointer rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500">
            <ExpandMoreIcon
              fontSize="small"
              className="shrink-0 transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
            <span>
              {language
                ? "Agent Link v1 HTTP 연동 규격 펼쳐보기"
                : "View Agent Link v1 HTTP contract summary"}
            </span>
          </summary>

          <div
            className={`mt-3 rounded-lg border p-3 sm:p-4 max-w-full overflow-x-auto ${
              darkMode
                ? "bg-[#121416] border-neutral-800 text-neutral-200"
                : "bg-white border-neutral-200 text-neutral-800"
            }`}
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            <pre
              style={{
                margin: 0,
                fontFamily: "'Fira Code', 'Courier New', Courier, monospace",
                fontSize: "0.75rem",
                lineHeight: 1.5,
                whiteSpace: "pre",
              }}
            >
              {rawContractText}
            </pre>
          </div>
        </details>
      </section>
    </div>
  );
}
