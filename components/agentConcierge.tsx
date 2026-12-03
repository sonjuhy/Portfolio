import React, { useContext } from "react";
import Link from "next/link";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import HubIcon from "@mui/icons-material/Hub";
import SecurityIcon from "@mui/icons-material/Security";

import PortfolioContext from "@/context/context";
import { useAppSelector } from "@/context/redux/hooks";

interface ComponentCardItem {
  name: string;
  titleKo: string;
  titleEn: string;
  tech: string;
  featuresKo: string[];
  featuresEn: string[];
  accentColor: string;
  icon: React.ReactNode;
}

interface SecurityLayerItem {
  titleKo: string;
  titleEn: string;
  summaryKo: string;
  summaryEn: string;
  pointsKo: string[];
  pointsEn: string[];
}

const rawArchitectureText = `agent-concierge — Architecture Reference (Apache-2.0)
====================================================================
1. Core Daemon (src/agent, ~9,500 Python LOC across agent + indexer)
   - Slack Socket Mode -> Agent.on_event -> per-(user, Engine) asyncio.Queue
   - actions.py (1,620 lines): INTENT_RE gate -> JSON planner (51 intents) -> 58 handlers
   - PendingStore (SQLite): 24h expiry, one-time execution, requester-only Slack [Approve]
   - cli_runner.py: subprocess wrapper (process-group SIGKILL timeout, JSON normalization)
   - delve_server.py: aiohttp HTTP bridge over Tailscale (Bear token auth, local/Tailscale ACL)

2. Defense-in-Depth Prompt Injection & Isolation
   - Trusted user input   -> agy CLI inside bubblewrap (bwrap: RO Vault, RW _Agent_Inbox)
   - External / untrusted -> claude -p --tools "" --strict-mcp-config + tainted_threads
   - Family multi-user    -> bwrap --tmpfs / --unshare-all --share-net (vault hidden)
   - Google Workspace     -> calendar CRUD, Gmail draft (send omitted), Contacts, Docs, Sheets

3. Standalone Document Indexer (src/indexer, systemd 15-min timer)
   - Sources (~/Documents, Vault/_Assets) -> sha256 incremental cache (index.db)
   - Extraction: pymupdf4llm (PDF) / MarkItDown (DOCX, PPTX, XLSX)
   - Summarization: toolless claude --json-schema -> filtered by ontology_schema.yaml
   - Zero-token outputs: _Extracted/Local_Docs, _Entities/{Project,Org,Person}, master_index.md

4. Proactive KST Scheduler (APScheduler + SQLAlchemy data/jobs.db)
   - Daily briefing (07:30), heartbeat (5m), departure (5m), mail triage (60m),
     evening todo check (18:00), weekly habit/memory review (Sun 20:00)
   - Quiet hours guard: 22:00 - 07:00, deduplication via proactive_notified`;

const moduleRows = [
  {
    module: "actions.py",
    loc: "1,620",
    roleKo: "키워드 게이트(INTENT_RE) · 51종 인텐트 JSON 플래너 · 58개 핸들러 · PendingStore 승인 실행",
    roleEn: "Keyword gate (INTENT_RE), 51-intent JSON planner, 58 handlers, and PendingStore execution",
  },
  {
    module: "slack_app.py",
    loc: "790",
    roleKo: "Slack Socket Mode 이벤트 진입점 · 사용자/가족 식별 · (user, Engine) 직렬 큐 · 이미지/표 처리",
    roleEn: "Slack Socket Mode entrypoint, user/family auth, per-(user, Engine) queues, media/CSV triage",
  },
  {
    module: "scheduler.py",
    loc: "620",
    roleKo: "APScheduler(KST) 기반 아침 브리핑 · 출발/일정 알림 · 야간 방해금지(22:00~07:00) 제어",
    roleEn: "KST APScheduler jobs for briefings, heartbeats, departures, and quiet-hours enforcement",
  },
  {
    module: "delve.py / delve_server.py",
    loc: "340 / 350",
    roleKo: "Tailscale/로컬 ACL 기반 aiohttp 서버 · Agent Link v1 이벤트 수신 및 요약 컨텍스트 제공",
    roleEn: "Tailscale/local-ACL aiohttp server handling Agent Link v1 events and bounded context",
  },
  {
    module: "cli_runner.py / agy_profile.py",
    loc: "240 / 200",
    roleKo: "agy / claude -p 서브프로세스 그룹 제어 · 매 실행 bwrap 및 deny 규칙 동적 렌더링",
    roleEn: "Subprocess-group timeout supervisor and per-run bwrap + deny rule profile generator",
  },
  {
    module: "src/indexer/*",
    loc: "systemd 15m",
    roleKo: "SHA-256 증분 색인 · 온톨로지 태그 필터링 · _Entities 및 master_index.md 생성",
    roleEn: "SHA-256 incremental indexing, ontology tag filtering, _Entities and master_index generation",
  },
];

const componentCards: ComponentCardItem[] = [
  {
    name: "Core Daemon (src/agent)",
    titleKo: "요청 라우팅 · 결정적 실행 · HITL 승인",
    titleEn: "Routing, Deterministic Execution & HITL Approval",
    tech: "Python 3.12+ · Slack Socket Mode · asyncio · SQLite · APScheduler",
    featuresKo: [
      "사용자·엔진 단위 asyncio.Queue 직렬화로 장시간 Claude Deep 작업이 일반 agy 응답이나 가족 요청을 차단하지 않음",
      "일정·날씨·버스·길찾기 등 단순 조회는 LLM 호출 없이 Python이 직접 처리하고, 상태 변경 의도는 JSON 플래너로만 추출",
      "PendingStore 기반 1회성 [승인] 버튼(24시간 만료, 요청자 본인만 실행 가능)으로 캘린더·메일 초안·문서·시트 변경 보호",
      "SQLite(agent.db / jobs.db)로 세션·스레드 오염·프로액티브 중복 발송을 추적하고 Vault의 평문 기억 파일과 분리",
    ],
    featuresEn: [
      "Isolates long Claude runs from interactive agy turns and other family members via per-(user, Engine) queues",
      "Handles calendar reads, transit, and weather deterministically in Python while reserving JSON planning for intents",
      "Enforces requester-only one-time Slack [Approve] buttons (24h TTL) in PendingStore before mutating any state",
      "Persists thread sessions, taint flags, and notification dedup in SQLite while keeping long-term memory human-editable",
    ],
    accentColor: "#2563eb",
    icon: <HubIcon fontSize="small" aria-hidden="true" />,
  },
  {
    name: "Document Indexer & Security",
    titleKo: "온톨로지 기반 색인기 & 다층 격리",
    titleEn: "Ontology Indexer & Layered Isolation",
    tech: "bwrap · claude --tools \"\" · pymupdf4llm · MarkItDown · Obsidian Vault",
    featuresKo: [
      "15분 주기 독립 systemd 프로세스가 로컬 문서·Google Drive를 SHA-256 증분 스캔해 섀도우 마크다운 생성",
      "도구 없는 Claude 구조화 요약을 ontology_schema.yaml 기준표로 재필터링해 태그 파편화와 환각 차단",
      "엔터티(_Entities)와 통합 색인(master_index.md)을 토큰 비용 0으로 갱신하고 retrieval.py로 사전 후보 선별",
      "agy 실행 전 bwrap 마운트 정책(Vault 읽기 전용, _Agent_Inbox만 쓰기 허용)과 deny 규칙을 매회 재생성",
    ],
    featuresEn: [
      "Runs a standalone 15-minute indexer scanning local docs and Drive via SHA-256 cache into shadow Markdown files",
      "Normalizes toolless Claude JSON summaries against ontology_schema.yaml to eliminate tag drift and hallucination",
      "Builds zero-token _Entities links and master_index.md, using retrieval.py to pre-narrow candidate notes",
      "Re-renders agy deny rules and bwrap read-only Vault mounts before every invocation",
    ],
    accentColor: "#0f766e",
    icon: <SecurityIcon fontSize="small" aria-hidden="true" />,
  },
];

const securityLayers: SecurityLayerItem[] = [
  {
    titleKo: "1. 신뢰 경로 분리 & 오염(Taint) 전파",
    titleEn: "1. Execution Path Split & Taint Propagation",
    summaryKo:
      "메일·공유 문서·이미지 같은 외부 텍스트는 도구가 완전히 비활성화된 경로로만 처리해 간접 프롬프트 인젝션을 차단합니다.",
    summaryEn:
      "Routes all external content (emails, shared docs, images) strictly through a toolless engine so injected instructions cannot trigger tools.",
    pointsKo: [
      "사용자 본인 발화 -> agy (bwrap 샌드박스 + 파일/URL/명령 deny 규칙)",
      "외부 텍스트 포함 요청 -> claude -p --tools \"\" --strict-mcp-config (일회성 무세션 실행)",
      "외부 텍스트가 한 번 유입된 스레드는 tainted_threads 테이블에 기록해 이후 대화도 무도구 경로로 고정",
    ],
    pointsEn: [
      "Trusted user prompt -> agy inside bwrap sandbox with strict file/shell/URL deny rules",
      "External content -> claude -p --tools \"\" --strict-mcp-config in stateless mode",
      "Marks any thread that touched external text in tainted_threads so follow-ups remain toolless",
    ],
  },
  {
    titleKo: "2. bubblewrap(bwrap) 커널 샌드박스 & 멀티 유저 격리",
    titleEn: "2. bubblewrap (bwrap) & Multi-User Isolation",
    summaryKo:
      "소유자 프로필과 가족 계정의 HOME, OAuth 토큰, 파일시스템 뷰를 분리해 교차 열람과 무단 쓰기를 원천 차단합니다.",
    summaryEn:
      "Separates HOME directories, OAuth tokens, and filesystem visibility across owner and family accounts.",
    pointsKo: [
      "소유자 agy: 실제 홈 디렉터리를 숨기고 Vault는 읽기 전용, _Agent_Inbox와 data/agy-home만 쓰기 허용",
      "가족 사용자 외부 텍스트 격리 실행: bwrap --tmpfs / --unshare-all --share-net으로 Vault와 타인 폴더 비가시화",
      "cli_runner.py가 모든 서브프로세스를 독립 프로세스 그룹으로 실행하고 타임아웃 시 그룹 전체 SIGKILL",
    ],
    pointsEn: [
      "Owner agy: hides real $HOME, mounts Obsidian Vault read-only, allows writes only to _Agent_Inbox and profile home",
      "Family untrusted isolation: bwrap --tmpfs / --unshare-all --share-net removes Vault and peer folders from namespace",
      "cli_runner.py launches each CLI in its own process group and terminates hanging trees via group SIGKILL",
    ],
  },
  {
    titleKo: "3. Human-in-the-Loop (PendingStore) & 최소 권한 원칙",
    titleEn: "3. Human-in-the-Loop Approval & Least Privilege",
    summaryKo:
      "외부 상태를 바꾸는 모든 액션은 AI가 직접 실행하지 않고 Python이 승인 페이로드만 생성해 사람의 클릭을 기다립니다.",
    summaryEn:
      "AI outputs structured intent plans only; Python builds and waits on explicit Slack approval payloads before any mutation.",
    pointsKo: [
      "대상 범위: 캘린더 등록·수정·삭제, Gmail 임시보관함 초안 생성(메일 발송 기능은 의도적으로 미구현), 연락처·Docs·Sheets 기록",
      "승인 토큰은 24시간 만료 및 1회 소비되며 요청을 시작한 Slack 사용자 ID와 일치할 때만 실행",
      "Delve 연동 HTTP 서버(delve_server.py)는 Tailscale/로컬 대역 외 요청을 403 거부하고 GPS 좌표는 AI 프롬프트에 비노출",
    ],
    pointsEn: [
      "Covers calendar CRUD, Gmail draft creation (send intentionally unimplemented), contacts, Docs, and Sheets appends",
      "Approvals expire in 24h, consume atomically once, and verify requester Slack identity",
      "delve_server.py rejects non-Tailscale/non-local callers with 403 and keeps raw coordinates out of LLM prompts",
    ],
  },
];

export default function AgentConciergeDetail() {
  const { prefix } = useContext(PortfolioContext);
  const darkMode = useAppSelector((state) => state.page.darkMode);
  const language = useAppSelector((state) => state.language.type);

  return (
    <div className="w-full space-y-10">
      {/* 1. Compact Banner & Document Title */}
      <header className="space-y-4">
        <div className="w-full overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800 bg-[#1F2A44] flex items-center justify-center">
          <img
            src={`${prefix}/image/agent_concierge.svg`}
            alt="agent-concierge icon"
            width={1200}
            height={750}
            className="w-full h-28 sm:h-36 object-contain"
          />
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">
            {language
              ? "agent-concierge — 보안 중심 개인 AI 에이전트 데몬"
              : "agent-concierge — Security-First Personal AI Assistant Daemon"}
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed m-0">
            {language
              ? "Slack Socket Mode, Ubuntu 개인 서버(systemd), Obsidian Vault, Google Workspace, 그리고 온디바이스 앱 Delve를 하나로 잇는 24시간 상주 AI 컨시어지 시스템입니다."
              : "A 24/7 personal AI assistant daemon bridging Slack Socket Mode, a self-hosted Ubuntu server (systemd), Obsidian Vault, Google Workspace, and the Delve Android client."}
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
                  ? "1인 설계 · 개발 (코어 데몬, 문서 색인기, 샌드박스 격리, Agent Link 서버)"
                  : "Solo Architect & Developer (Core Daemon, Indexer, Sandbox Isolation, Agent Link Server)"}
              </dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] bg-neutral-50/70 dark:bg-neutral-900/40">
              <dt className="px-4 py-2.5 font-medium text-neutral-500 dark:text-neutral-400">
                {language ? "기술 스택" : "Stack"}
              </dt>
              <dd className="px-4 py-2.5 font-mono text-xs sm:text-sm text-neutral-700 dark:text-neutral-200">
                Python 3.12+ · uv · Slack Socket Mode · SQLite · APScheduler · systemd · bubblewrap (bwrap) · Google Workspace API · Obsidian Vault
              </dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr]">
              <dt className="px-4 py-2.5 font-medium text-neutral-500 dark:text-neutral-400">
                {language ? "추론 엔진" : "AI Engines"}
              </dt>
              <dd className="px-4 py-2.5 font-mono text-xs sm:text-sm text-neutral-700 dark:text-neutral-200">
                agy (Gemini CLI, trusted) · claude -p (Claude CLI, toolless / --deep)
              </dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] bg-neutral-50/70 dark:bg-neutral-900/40">
              <dt className="px-4 py-2.5 font-medium text-neutral-500 dark:text-neutral-400">
                {language ? "규모 · 검증" : "Verification"}
              </dt>
              <dd className="px-4 py-2.5 font-medium tabular-nums text-emerald-700 dark:text-emerald-400">
                {language
                  ? "Python 약 9,500줄 · pytest 22파일 / 213개 테스트 · systemd 유닛 7종"
                  : "~9,500 Python LOC · 22 pytest files / 213 tests · 7 systemd units"}
              </dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr]">
              <dt className="px-4 py-2.5 font-medium text-neutral-500 dark:text-neutral-400">
                {language ? "GitHub 저장소" : "Repository"}
              </dt>
              <dd className="px-4 py-2.5">
                <a
                  href="https://github.com/sonjuhy/agent-concierge"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-600 dark:text-sky-400 hover:underline break-all rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500"
                >
                  github.com/sonjuhy/agent-concierge (Apache-2.0) ↗
                </a>
              </dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] bg-neutral-50/70 dark:bg-neutral-900/40">
              <dt className="px-4 py-2.5 font-medium text-neutral-500 dark:text-neutral-400">
                {language ? "연동 프로젝트" : "Linked Client"}
              </dt>
              <dd className="px-4 py-2.5">
                <Link
                  href={`${prefix}/portfolio-delve`}
                  className="text-sky-600 dark:text-sky-400 hover:underline rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500"
                >
                  {language
                    ? "Delve — Tailscale 기반 Agent Link v1 모바일 클라이언트 ↗"
                    : "Delve — Agent Link v1 Mobile Client over Tailscale ↗"}
                </Link>
              </dd>
            </div>
          </dl>
        </div>

        {/* Overview Callout */}
        <div
          className={`mt-4 rounded-xl p-4 text-sm leading-relaxed border-l-4 border-sky-600 ${
            darkMode
              ? "bg-neutral-900/60 text-neutral-200"
              : "bg-neutral-50 text-neutral-800"
          }`}
        >
          {language
            ? "외부 AI를 API 키 방식 대신 기존 구독형 CLI(agy / claude -p) 서브프로세스로 오케스트레이션하고, 메일·공유 문서 같은 비신뢰 입력과 상태 변경 권한을 구조적으로 분리해 실사용 환경의 프롬프트 인젝션 위험을 통제한 개인 서버 에이전트입니다."
            : "Orchestrates CLI AI runners (agy and claude -p) as controlled subprocesses while structurally isolating untrusted external inputs and gating all side effects behind Slack human approvals."}
        </div>
      </section>

      {/* 3. Section 1: System Architecture & Request Pipeline */}
      <section>
        <h2 className="text-lg sm:text-xl font-bold pb-2 mb-4 border-b border-neutral-200 dark:border-neutral-800">
          {language ? "1. 시스템 아키텍처 및 요청 파이프라인" : "1. System Architecture & Request Pipeline"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch">
          <div className="rounded-xl border border-blue-500/50 bg-blue-50/40 dark:bg-blue-950/20 p-4 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono text-blue-700 dark:text-blue-300 mb-1">
                01 · Entrypoints
              </div>
              <h3 className="text-base font-bold text-blue-700 dark:text-blue-300 mb-2">
                {language ? "채널 & 트리거" : "Channels & Triggers"}
              </h3>
              <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 m-0">
                <li>Slack Socket Mode DM · Block Kit</li>
                <li>Delve Android (Tailscale HTTP)</li>
                <li>systemd timers (7 units, KST)</li>
              </ul>
            </div>
            <div className="mt-3 pt-2 border-t border-blue-200/70 dark:border-blue-900/50 text-xs text-neutral-600 dark:text-neutral-400">
              {language ? "사용자·엔진별 큐 분배 →" : "Dispatch to (user, Engine) queue →"}
            </div>
          </div>

          <div className="rounded-xl border border-emerald-500/50 bg-emerald-50/40 dark:bg-emerald-950/20 p-4 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono text-emerald-700 dark:text-emerald-300 mb-1">
                02 · Core Daemon
              </div>
              <h3 className="text-base font-bold text-emerald-700 dark:text-emerald-300 mb-2">
                src/agent + cli_runner
              </h3>
              <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 m-0">
                <li>
                  {language
                    ? "결정적 Python 경로 (51종 인텐트)"
                    : "Deterministic Python path (51 intents)"}
                </li>
                <li>
                  {language
                    ? "router.decide (신뢰 vs 무도구 경로)"
                    : "router.decide (trusted vs toolless)"}
                </li>
                <li>Process-group SIGKILL &amp; JSON norm</li>
              </ul>
            </div>
            <div className="mt-3 pt-2 border-t border-emerald-200/70 dark:border-emerald-900/50 text-xs text-neutral-600 dark:text-emerald-400">
              {language ? "승인·조회·색인 연동 →" : "Approval, tools & index sync →"}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3">
            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4">
              <div className="text-xs font-mono text-neutral-500 dark:text-neutral-400 mb-0.5">
                03-A · State &amp; Vault
              </div>
              <h3 className="text-sm sm:text-base font-bold mb-1">
                SQLite + Obsidian Vault
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 m-0">
                {language
                  ? "agent.db/jobs.db와 사람이 직접 편집하는 _Memory·_Indexes 마크다운 분리"
                  : "Separates SQLite operational state from human-editable Vault Markdown"}
              </p>
            </div>
            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4">
              <div className="text-xs font-mono text-neutral-500 dark:text-neutral-400 mb-0.5">
                03-B · Integrations
              </div>
              <h3 className="text-sm sm:text-base font-bold mb-1">
                Google Workspace &amp; APIs
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 m-0">
                {language
                  ? "Calendar · Gmail · Drive · Docs · Sheets · People · 대중교통/날씨"
                  : "Calendar, Gmail, Drive, Docs, Sheets, People, and transit/weather APIs"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Section 2: Core Modules */}
      <section>
        <h2 className="text-lg sm:text-xl font-bold pb-2 mb-4 border-b border-neutral-200 dark:border-neutral-800">
          {language ? "2. 핵심 서브시스템 구성" : "2. Core Subsystems"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {componentCards.map((item) => (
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

      {/* 5. Section 3: Defense-in-Depth Security */}
      <section>
        <h2 className="text-lg sm:text-xl font-bold pb-2 mb-4 border-b border-neutral-200 dark:border-neutral-800">
          {language ? "3. 다층 보안 및 프롬프트 인젝션 방어 설계" : "3. Defense-in-Depth Security Design"}
        </h2>

        <div className="divide-y divide-neutral-200 dark:divide-neutral-800 border-t border-b border-neutral-200 dark:border-neutral-800">
          {securityLayers.map((layer) => (
            <div key={layer.titleEn} className="py-4">
              <h3 className="text-base sm:text-lg font-bold mb-1">
                {language ? layer.titleKo : layer.titleEn}
              </h3>
              <p className="text-sm font-medium text-neutral-700 dark:text-neutral-200 mb-2.5">
                {language ? layer.summaryKo : layer.summaryEn}
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-neutral-600 dark:text-neutral-300 m-0">
                {(language ? layer.pointsKo : layer.pointsEn).map(
                  (point, idx) => (
                    <li key={idx}>{point}</li>
                  )
                )}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Section 4: Module Map Table & Cross-Link */}
      <section>
        <h2 className="text-lg sm:text-xl font-bold pb-2 mb-4 border-b border-neutral-200 dark:border-neutral-800">
          {language ? "4. 주요 모듈 맵 & Delve 연동" : "4. Key Module Map & Delve Integration"}
        </h2>

        <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-neutral-50 dark:bg-neutral-900/60 border-b border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-300">
                <th className="px-4 py-2.5 font-semibold">
                  {language ? "모듈" : "Module"}
                </th>
                <th className="px-4 py-2.5 font-semibold whitespace-nowrap">
                  {language ? "규모" : "Size"}
                </th>
                <th className="px-4 py-2.5 font-semibold">
                  {language ? "핵심 책임" : "Responsibility"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
              {moduleRows.map((row) => (
                <tr key={row.module}>
                  <td className="px-4 py-2.5 font-mono text-xs whitespace-nowrap font-medium text-sky-700 dark:text-sky-300">
                    {row.module}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-xs tabular-nums whitespace-nowrap text-neutral-500 dark:text-neutral-400">
                    {row.loc}
                  </td>
                  <td className="px-4 py-2.5 text-neutral-700 dark:text-neutral-200">
                    {language ? row.roleKo : row.roleEn}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div
          className={`mt-5 rounded-xl border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 ${
            darkMode
              ? "bg-neutral-900/50 border-neutral-800"
              : "bg-neutral-50 border-neutral-200"
          }`}
        >
          <div>
            <div className="text-xs font-mono text-sky-600 dark:text-sky-400 mb-1">
              Agent Link v1 (Tailscale Private Mesh)
            </div>
            <p className="text-sm text-neutral-700 dark:text-neutral-200 m-0">
              {language
                ? "Delve 안드로이드 앱의 파생 이벤트(장소 입출·이동·택배)를 받아 맥락 브리핑과 일정·할 일 대화를 연결합니다."
                : "Receives privacy-preserving derived events from the Delve Android client over Tailscale and returns bounded schedule/todo context."}
            </p>
          </div>
          <Link
            href={`${prefix}/portfolio-delve`}
            className="inline-flex items-center justify-center shrink-0 min-h-[44px] px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500"
          >
            {language ? "Delve 아키텍처 보기 →" : "View Delve Architecture →"}
          </Link>
        </div>
      </section>

      {/* 7. Native Disclosure Block */}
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
                ? "ARCHITECTURE.md 핵심 요약 펼쳐보기"
                : "View condensed ARCHITECTURE.md reference"}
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
              {rawArchitectureText}
            </pre>
          </div>
        </details>
      </section>
    </div>
  );
}
