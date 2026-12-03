import React, { useContext } from "react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import SettingsIcon from "@mui/icons-material/Settings";
import TerminalIcon from "@mui/icons-material/Terminal";

import PortfolioContext from "@/context/context";
import { useAppSelector } from "@/context/redux/hooks";
import VisionicGallery, {
  VisionicFigure,
} from "@/components/portfolio/VisionicGallery";
import type { GalleryImageItem } from "@/modules/visionicGallery";

interface ArchitectureItem {
  component: string;
  titleKo: string;
  titleEn: string;
  techKo: string;
  techEn: string;
  featuresKo: string[];
  featuresEn: string[];
  accentColor: string;
  icon: React.ReactNode;
}

interface PhilosophyItem {
  concept: string;
  titleKo: string;
  titleEn: string;
  summaryKo: string;
  summaryEn: string;
  pointsKo: string[];
  pointsEn: string[];
}

const rawInfraText = `================================================================================
[Visionic Studio Specification (ai_infra.md)]
================================================================================
1. Installation / 설치 방법
--------------------------------------------------------------------------------
# 기본 클라이언트 설치
$ pip install visionic-studio

# Nexus 서버 기능 포함 설치
$ pip install "visionic-studio[server]"

# PyTorch 지원 포함 설치
$ pip install "visionic-studio[torch]"

2. Environment Setup / 환경 설정
--------------------------------------------------------------------------------
$ cp .env.example .env

3. Quickstart / 퀵스타트
--------------------------------------------------------------------------------
# 모델 정의 (experiments/my_model.py)
from visionic_ai import VisionicBase

class MyModel(VisionicBase):
    def build_model(self):
        # 모델 아키텍처 정의
        pass

    def get_dataloaders(self):
        # 데이터 로더 반환
        pass

    def training_step(self, batch, model):
        # 손실 계산 로직
        pass

# 학습 실행
$ visionic run experiments/my_model.py

4. Core Architecture Specs / 핵심 아키텍처 사양
--------------------------------------------------------------------------------
- Client Framework (Visionic AI): Python 3.12+, VisionicBase API, VisionicTrainer Engine
- Central Server (MLOps Nexus): FastAPI endpoints, tmux process management, DuckDB logger, Slack notifier
================================================================================`;

const installSnippet = `# 기본 클라이언트 설치
pip install visionic-studio

# Nexus 서버 기능 포함 설치
pip install "visionic-studio[server]"

# PyTorch 지원 포함 설치
pip install "visionic-studio[torch]"

# 환경 설정
cp .env.example .env`;

const quickstartSnippet = `# experiments/my_model.py
from visionic_ai import VisionicBase

class MyModel(VisionicBase):
    def build_model(self):
        # 모델 아키텍처 정의
        pass

    def get_dataloaders(self):
        # 데이터 로더 반환
        pass

    def training_step(self, batch, model):
        # 손실 계산 로직
        pass

# 학습 실행
visionic run experiments/my_model.py`;

const architectureData: ArchitectureItem[] = [
  {
    component: "Visionic AI",
    titleKo: "클라이언트 프레임워크 (Framework)",
    titleEn: "Client-side AI Framework",
    techKo: "Python 3.12+ | PyTorch Support",
    techEn: "Python 3.12+ | PyTorch Support",
    featuresKo: [
      "VisionicBase: 데이터 로더, 옵티마이저, 학습 스텝 정의를 강제하는 엄격한 추상 인터페이스",
      "VisionicTrainer: GPU 리소스 및 학습 메트릭을 실시간으로 수집하는 프레임워크 핵심 엔진",
      "CLI 비동기 구동: 'visionic run' 명령을 사용해 복잡한 설정 없이 원스크립트 학습 구동 지원",
    ],
    featuresEn: [
      "VisionicBase: Abstract interface enforcing loaders, optimizer, and training steps",
      "VisionicTrainer: Lightweight training engine capturing live GPU and accuracy metrics",
      "CLI Automation: Instantly run and push custom experiments via 'visionic run' CLI",
    ],
    accentColor: "#2563eb",
    icon: <TerminalIcon fontSize="small" aria-hidden="true" />,
  },
  {
    component: "MLOps Nexus",
    titleKo: "중앙 관리 서버 (Server)",
    titleEn: "Central Management Server",
    techKo: "FastAPI | DuckDB | tmux integration",
    techEn: "FastAPI | DuckDB | tmux integration",
    featuresKo: [
      "Process Supervisor: 백그라운드 학습 세션을 원격 서버에 tmux 환경으로 비동기 생성 및 통제",
      "Metric Receiver: FastAPI를 통한 학습 통계 및 시스템 리소스 로그 비동기 수집 적재",
      "DuckDB 시계열 로그: DuckDB 임베디드 데이터베이스를 사용한 경량 및 초고속 대용량 데이터 로깅",
      "Slack 알림 봇: OOM, Loss Spike 등의 학습 오류 감지 시 개발자 슬랙 채널 즉시 웹훅 알림",
    ],
    featuresEn: [
      "Process Supervisor: Generates and controls background tmux sessions automatically",
      "Metric Receiver: API endpoint receiving system resource metrics asynchronously via FastAPI",
      "DuckDB Time-Series: Ultra-fast embedded log storage capable of high-throughput log queries",
      "Slack Bot integration: Instant warning webhooks on OOM errors and sudden loss spikes",
    ],
    accentColor: "#10b981",
    icon: <SettingsIcon fontSize="small" aria-hidden="true" />,
  },
];

const philosophyData: PhilosophyItem[] = [
  {
    concept: "Separation of Concerns",
    titleKo: "관심사의 분리 (Separation of Concerns)",
    titleEn: "Separation of Concerns",
    summaryKo:
      "모델 설계 비즈니스 로직과 학습/로깅 인프라 코드를 완벽하게 물리적 분리합니다.",
    summaryEn:
      "Keeps model architecture code strictly independent of underlying telemetry and cluster logs.",
    pointsKo: [
      "사용자가 작성하는 모델 아키텍처 코드에 GPU 로깅, 서버 전송, DB 적재 등의 하위 코드를 배제",
      "하이퍼파라미터 튜닝 및 아키텍처 개량 사항에 대해서만 명확하고 순수한 Git 히스토리 유지 가능",
    ],
    pointsEn: [
      "Users focus purely on the neural network design without worrying about DB writes or servers",
      "Keeps git changelogs completely clean and focused on model-architectural evolution",
    ],
  },
  {
    concept: "Inversion of Control",
    titleKo: "제어의 역전 (Inversion of Control)",
    titleEn: "Inversion of Control",
    summaryKo:
      "프레임워크가 모델 학습 루프 전체의 제어권을 갖는 템플릿 메서드 패턴을 적용합니다.",
    summaryEn:
      "Applies the template method pattern so the framework orchestrates the loop executions.",
    pointsKo: [
      "사용자가 직접 Epoch 루프를 작성하여 발생하는 인덱싱 에러, GPU 메모리 릭 등 휴먼 에러 원천 차단",
      "프레임워크 엔진이 적절한 주기마다 사용자의 build_model, training_step을 후크(Hook) 호출",
    ],
    pointsEn: [
      "Avoids human errors like indexing issues or GPU memory leaks from custom epoch loops",
      "The trainer handles execution phases, calling build_model and training_step hooks deterministically",
    ],
  },
  {
    concept: "Lightweight Monitoring",
    titleKo: "1인 운영 최적화 비동기 모니터링",
    titleEn: "One-Man MLOps Optimization",
    summaryKo:
      "최소한의 컴퓨팅 리소스로 대규모 학습 로그를 비동기식으로 원격 실시간 모니터링합니다.",
    summaryEn:
      "Monitors massive training runs asynchronously with minimal infrastructure costs.",
    pointsKo: [
      "FastAPI와 DuckDB의 시너지로 고가의 MLOps 인프라 솔루션 없이 로컬 PC에서도 초경량 서버 구동",
      "Slack 푸시 알림 연동을 통해 모니터링 대시보드를 계속 쳐다보지 않아도 실시간 문제 상황 파악",
    ],
    pointsEn: [
      "Lightweight server starts instantly anywhere without heavy SaaS or cloud database costs",
      "Maintains persistent process supervision through tmux, allowing restarts even on connection drops",
    ],
  },
];

const roadmapData = {
  titleKo: "개발 로드맵 (Roadmap)",
  titleEn: "Future Roadmap",
  phasesKo: [
    {
      text: "Phase 1 (v0.1.0): 단일 노드 및 단일 GPU 기반 핵심 학습 파이프라인 안정화",
      done: true,
    },
    {
      text: "Phase 2.1: 상세 Slack 모니터링 페이로드 개량 및 학습 정지/재개 인터랙티브 버튼 적용",
      done: true,
    },
    {
      text: "Phase 2.2: Executor 레이어 추상화를 통한 macOS, WSL2 등 클라이언트 분산 배포 지원 확장",
      done: false,
    },
    {
      text: "Phase 2.3: 모델 성능 요약 카드 및 실험 메타데이터의 간편한 PDF/HTML 내보내기(Export) 기능",
      done: false,
    },
  ],
  phasesEn: [
    {
      text: "Phase 1 (v0.1.0): Single-node, single-GPU core training pipeline stabilization",
      done: true,
    },
    {
      text: "Phase 2.1: Interactive Slack button attachments for stopping/resuming active runs remotely",
      done: true,
    },
    {
      text: "Phase 2.2: Extend multi-platform execution via Executor abstraction to support macOS and WSL2",
      done: false,
    },
    {
      text: "Phase 2.3: Generate auto-packaged model cards and export experiment details to static layouts",
      done: false,
    },
  ],
};

export default function InfraTimeline({
  galleryImages = [],
}: {
  galleryImages?: GalleryImageItem[];
}) {
  const { prefix } = useContext(PortfolioContext);
  const darkMode = useAppSelector((state) => state.page.darkMode);
  const language = useAppSelector((state) => state.language.type);

  const imageById = new Map(galleryImages.map((img) => [img.id, img]));
  const monitoringLogImg = imageById.get("monitoring_log");
  const slackAlertImg = imageById.get("slack_alert");
  const cliTmuxImg = imageById.get("cli_tmux");
  const placedIds = new Set(["monitoring_log", "slack_alert", "cli_tmux"]);
  const extraImages = galleryImages.filter((img) => !placedIds.has(img.id));

  return (
    <div className="w-full space-y-10">
      {/* 1. Compact Banner & Document Title */}
      <header className="space-y-4">
        <div className="w-full overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800 bg-[#1D1D1B] flex items-center justify-center">
          <img
            src={`${prefix}/image/visionic_infra.png`}
            alt="Visionic Studio MLOps Infrastructure Logo"
            width={1920}
            height={1280}
            className="w-full h-28 sm:h-36 object-contain"
          />
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">
            {language
              ? "Visionic Studio — MLOps 인프라 & 학습 자동화 프레임워크"
              : "Visionic Studio — MLOps Infrastructure & Training Automation"}
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed m-0">
            {language
              ? "모델 학습 자동화 클라이언트 프레임워크(Visionic AI)와 FastAPI · DuckDB · tmux · Slack 기반 비동기 중앙 모니터링 서버(MLOps Nexus) 아키텍처입니다."
              : "Core architecture decoupling the client-side training engine (Visionic AI) from the asynchronous central monitoring server (MLOps Nexus) using FastAPI, DuckDB, tmux, and Slack."}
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
                2026.05 (v0.1.0)
              </dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr]">
              <dt className="px-4 py-2.5 font-medium text-neutral-500 dark:text-neutral-400">
                {language ? "역할" : "Role"}
              </dt>
              <dd className="px-4 py-2.5">
                {language
                  ? "1인 설계 · 개발 (Visionic AI 클라이언트 프레임워크 & MLOps Nexus 중앙 서버)"
                  : "Solo Architect & Developer (Visionic AI Client Framework & MLOps Nexus Server)"}
              </dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] bg-neutral-50/70 dark:bg-neutral-900/40">
              <dt className="px-4 py-2.5 font-medium text-neutral-500 dark:text-neutral-400">
                {language ? "클라이언트" : "Client"}
              </dt>
              <dd className="px-4 py-2.5 font-mono text-xs sm:text-sm text-neutral-700 dark:text-neutral-200">
                Python 3.12+ · PyTorch · VisionicBase · VisionicTrainer · CLI
              </dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr]">
              <dt className="px-4 py-2.5 font-medium text-neutral-500 dark:text-neutral-400">
                {language ? "중앙 서버" : "Central Server"}
              </dt>
              <dd className="px-4 py-2.5 font-mono text-xs sm:text-sm text-neutral-700 dark:text-neutral-200">
                FastAPI · DuckDB · tmux · Slack Webhook
              </dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] bg-neutral-50/70 dark:bg-neutral-900/40">
              <dt className="px-4 py-2.5 font-medium text-neutral-500 dark:text-neutral-400">
                {language ? "패키지" : "Package"}
              </dt>
              <dd className="px-4 py-2.5 font-medium tabular-nums text-emerald-700 dark:text-emerald-400">
                {language
                  ? "visionic-studio v0.1.0 (Python Wheel 배포 · 39개 모듈 · 326개 테스트)"
                  : "visionic-studio v0.1.0 (Python Wheel Package · 39 modules · 326 tests)"}
              </dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr]">
              <dt className="px-4 py-2.5 font-medium text-neutral-500 dark:text-neutral-400">
                {language ? "관련 저장소" : "Related Repo"}
              </dt>
              <dd className="px-4 py-2.5">
                <a
                  href="https://github.com/sonjuhy/VisionicAI"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-600 dark:text-sky-400 hover:underline break-all rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500"
                >
                  github.com/sonjuhy/VisionicAI ↗
                </a>
              </dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] bg-neutral-50/70 dark:bg-neutral-900/40">
              <dt className="px-4 py-2.5 font-medium text-neutral-500 dark:text-neutral-400">
                {language ? "기준 명세" : "Spec Source"}
              </dt>
              <dd className="px-4 py-2.5 font-mono text-xs sm:text-sm text-neutral-600 dark:text-neutral-300">
                ai_infra.md
              </dd>
            </div>
          </dl>
        </div>

        {/* Overview Callout */}
        <div
          className={`mt-4 rounded-xl p-4 text-sm leading-relaxed border-l-4 border-blue-600 ${
            darkMode
              ? "bg-neutral-900/60 text-neutral-200"
              : "bg-neutral-50 text-neutral-800"
          }`}
        >
          {language
            ? "모델 설계 코드(VisionicBase)와 학습·모니터링 인프라(VisionicTrainer + MLOps Nexus)를 물리적으로 분리하여, 'visionic run' 한 줄로 원격 tmux 세션 구동부터 DuckDB 시계열 로깅 및 Slack 장애 알림까지 일관되게 처리하는 1인 최적화 MLOps 아키텍처입니다."
            : "A lightweight MLOps architecture designed for solo engineers: decoupling model code (VisionicBase) from telemetry infrastructure (VisionicTrainer + MLOps Nexus) to automate tmux job control, DuckDB time-series logging, and Slack alerts via a single 'visionic run' CLI."}
        </div>
      </section>

      {/* 3. Section 1: Responsive HTML/CSS System Architecture */}
      <section>
        <h2 className="text-lg sm:text-xl font-bold pb-2 mb-4 border-b border-neutral-200 dark:border-neutral-800">
          {language ? "1. 시스템 아키텍처" : "1. System Architecture"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch">
          <div className="rounded-xl border border-blue-500/50 bg-blue-50/40 dark:bg-blue-950/20 p-4 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono text-blue-700 dark:text-blue-300 mb-1">
                01 · Client
              </div>
              <h3 className="text-base font-bold text-blue-700 dark:text-blue-300 mb-2">
                Visionic AI
              </h3>
              <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 m-0">
                <li>VisionicBase (Model Hook)</li>
                <li>VisionicTrainer Engine</li>
                <li className="font-mono">$ visionic run</li>
              </ul>
            </div>
            <div className="mt-3 pt-2 border-t border-blue-200/70 dark:border-blue-900/50 text-xs text-neutral-600 dark:text-neutral-400">
              {language ? "비동기 HTTP 메트릭 전송 →" : "Async HTTP telemetry →"}
            </div>
          </div>

          <div className="rounded-xl border border-emerald-500/50 bg-emerald-50/40 dark:bg-emerald-950/20 p-4 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono text-emerald-700 dark:text-emerald-300 mb-1">
                02 · Server
              </div>
              <h3 className="text-base font-bold text-emerald-700 dark:text-emerald-300 mb-2">
                MLOps Nexus
              </h3>
              <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 m-0">
                <li>FastAPI Metric Receiver</li>
                <li>tmux Process Supervisor</li>
                <li>SQLite State / Watchdog</li>
              </ul>
            </div>
            <div className="mt-3 pt-2 border-t border-emerald-200/70 dark:border-emerald-900/50 text-xs text-neutral-600 dark:text-neutral-400">
              {language ? "시계열 적재 및 웹훅 트리거 →" : "Log persistence & webhooks →"}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3">
            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4">
              <div className="text-xs font-mono text-neutral-500 dark:text-neutral-400 mb-0.5">
                03-A · Storage
              </div>
              <h3 className="text-sm sm:text-base font-bold mb-1">DuckDB</h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 m-0">
                {language
                  ? "임베디드 시계열 학습 지표 · GPU/RAM 로그 저장"
                  : "Embedded time-series metrics & GPU/RAM log storage"}
              </p>
            </div>
            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4">
              <div className="text-xs font-mono text-neutral-500 dark:text-neutral-400 mb-0.5">
                03-B · Alerts
              </div>
              <h3 className="text-sm sm:text-base font-bold mb-1">
                Slack Notifier
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 m-0">
                {language
                  ? "OOM · Loss Spike · 학습 시작/완료 인터랙티브 알림"
                  : "OOM, loss spike & run lifecycle interactive alerts"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Section 2: Core Components + Real Dashboard & Slack Screenshots */}
      <section>
        <h2 className="text-lg sm:text-xl font-bold pb-2 mb-4 border-b border-neutral-200 dark:border-neutral-800">
          {language ? "2. 핵심 컴포넌트 상세" : "2. Core Components"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {architectureData.map((item) => (
            <div
              key={item.component}
              className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4 sm:p-5"
              style={{ borderTop: `3px solid ${item.accentColor}` }}
            >
              <div className="flex items-center gap-2 mb-1.5">
                <span style={{ color: item.accentColor }}>{item.icon}</span>
                <h3
                  className="text-lg font-bold m-0"
                  style={{ color: item.accentColor }}
                >
                  {item.component}
                </h3>
              </div>
              <div className="text-sm font-semibold mb-1">
                {language ? item.titleKo : item.titleEn}
              </div>
              <div className="font-mono text-xs text-neutral-500 dark:text-neutral-400 mb-3 pb-3 border-b border-neutral-200 dark:border-neutral-800">
                {language ? item.techKo : item.techEn}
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

        <VisionicFigure
          item={monitoringLogImg}
          maxHeightClass="max-h-[680px] object-contain mx-auto"
        />

        <VisionicFigure
          item={slackAlertImg}
          maxHeightClass="max-w-[550px] mx-auto"
        />
      </section>

      {/* 5. Section 3: Design Philosophy */}
      <section>
        <h2 className="text-lg sm:text-xl font-bold pb-2 mb-4 border-b border-neutral-200 dark:border-neutral-800">
          {language ? "3. 핵심 설계 철학" : "3. Design Philosophy"}
        </h2>

        <div className="divide-y divide-neutral-200 dark:divide-neutral-800 border-t border-b border-neutral-200 dark:border-neutral-800">
          {philosophyData.map((item) => (
            <div key={item.concept} className="py-4">
              <h3 className="text-base sm:text-lg font-bold mb-1">
                {language ? item.titleKo : item.titleEn}
              </h3>
              <p className="text-sm font-medium text-neutral-700 dark:text-neutral-200 mb-2.5">
                {language ? item.summaryKo : item.summaryEn}
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-neutral-600 dark:text-neutral-300 m-0">
                {(language ? item.pointsKo : item.pointsEn).map((text, idx) => (
                  <li key={idx}>{text}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Section 4: Installation & Quickstart + CLI Preview */}
      <section>
        <h2 className="text-lg sm:text-xl font-bold pb-2 mb-4 border-b border-neutral-200 dark:border-neutral-800">
          {language ? "4. 설치 및 퀵스타트" : "4. Installation & Quickstart"}
        </h2>

        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-semibold mb-2 text-neutral-700 dark:text-neutral-200">
              {language ? "설치 및 환경 설정" : "Installation & Setup"}
            </h3>
            <div
              className={`rounded-xl border p-4 overflow-x-auto ${
                darkMode
                  ? "bg-[#121416] border-neutral-800 text-neutral-200"
                  : "bg-neutral-50 border-neutral-200 text-neutral-800"
              }`}
              style={{ WebkitOverflowScrolling: "touch" }}
            >
              <pre
                style={{
                  margin: 0,
                  fontFamily: "'Fira Code', 'Courier New', Courier, monospace",
                  fontSize: "0.78rem",
                  lineHeight: 1.55,
                  whiteSpace: "pre",
                }}
              >
                {installSnippet}
              </pre>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-2 text-neutral-700 dark:text-neutral-200">
              {language ? "모델 정의 및 학습 실행" : "Quickstart Example"}
            </h3>
            <div
              className={`rounded-xl border p-4 overflow-x-auto ${
                darkMode
                  ? "bg-[#121416] border-neutral-800 text-neutral-200"
                  : "bg-neutral-50 border-neutral-200 text-neutral-800"
              }`}
              style={{ WebkitOverflowScrolling: "touch" }}
            >
              <pre
                style={{
                  margin: 0,
                  fontFamily: "'Fira Code', 'Courier New', Courier, monospace",
                  fontSize: "0.78rem",
                  lineHeight: 1.55,
                  whiteSpace: "pre",
                }}
              >
                {quickstartSnippet}
              </pre>
            </div>
          </div>
        </div>

        <VisionicFigure item={cliTmuxImg} />
      </section>

      {/* 7. Section 5: Development Roadmap */}
      <section>
        <h2 className="text-lg sm:text-xl font-bold pb-2 mb-4 border-b border-neutral-200 dark:border-neutral-800">
          {language ? roadmapData.titleKo : roadmapData.titleEn}
        </h2>

        <ul className="divide-y divide-neutral-200 dark:divide-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-800 list-none p-0 m-0">
          {(language ? roadmapData.phasesKo : roadmapData.phasesEn).map(
            (item, idx) => (
              <li
                key={idx}
                className="px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm"
              >
                <span
                  className={
                    item.done
                      ? "font-medium text-neutral-900 dark:text-neutral-100"
                      : "text-neutral-600 dark:text-neutral-300"
                  }
                >
                  {item.text}
                </span>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium shrink-0 self-start sm:self-auto ${
                    item.done
                      ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300"
                      : "bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300"
                  }`}
                >
                  {item.done
                    ? language
                      ? "완료"
                      : "Completed"
                    : language
                    ? "예정"
                    : "Planned"}
                </span>
              </li>
            )
          )}
        </ul>
      </section>

      <VisionicGallery images={extraImages} />

      {/* 8. Native Disclosure Block (Raw Specification) */}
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
                ? "ai_infra.md 원본 명세서 펼쳐보기"
                : "View raw ai_infra.md specification"}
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
              {rawInfraText}
            </pre>
          </div>
        </details>
      </section>
    </div>
  );
}
