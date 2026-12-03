import fs from "fs";
import path from "path";

export interface GalleryImageItem {
  id: string;
  src: string;
  width: number;
  height: number;
  titleKo: string;
  titleEn: string;
  captionKo: string;
  captionEn: string;
  isSimulated?: boolean;
}

type GalleryKind = "history" | "infra";

const IMAGE_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".webp"]);

function readImageDimensions(filePath: string): {
  width: number;
  height: number;
} {
  try {
    const buf = fs.readFileSync(filePath);
    // PNG signature + IHDR chunk
    if (
      buf.length >= 24 &&
      buf[0] === 0x89 &&
      buf[1] === 0x50 &&
      buf[2] === 0x4e &&
      buf[3] === 0x47
    ) {
      return {
        width: buf.readUInt32BE(16),
        height: buf.readUInt32BE(20),
      };
    }

    // JPEG SOF marker scan
    if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8) {
      let offset = 2;
      while (offset + 8 < buf.length) {
        if (buf[offset] !== 0xff) {
          offset++;
          continue;
        }
        const marker = buf[offset + 1];
        if (
          marker === 0xc0 ||
          marker === 0xc1 ||
          marker === 0xc2 ||
          marker === 0xc3
        ) {
          return {
            height: buf.readUInt16BE(offset + 5),
            width: buf.readUInt16BE(offset + 7),
          };
        }
        if (marker === 0xd8 || marker === 0xd9 || marker === 0x01) {
          offset += 2;
        } else {
          const segmentLen = buf.readUInt16BE(offset + 2);
          if (segmentLen < 2) break;
          offset += 2 + segmentLen;
        }
      }
    }
  } catch {
    // fallback below
  }

  return { width: 1280, height: 720 };
}

const DEFAULT_META: Record<
  GalleryKind,
  Record<string, Omit<GalleryImageItem, "id" | "src" | "width" | "height">>
> = {
  history: {
    training_curve: {
      titleKo: "학습 곡선 실측 (V11-lite vs V12)",
      titleEn: "Empirical Training Curves (V11-lite vs V12)",
      captionKo:
        "V11-lite(300 ep) 대비 Dynamic Schedule 기반 V12(273 ep 조기 종료, Best mAP@50-95 0.3522 / mAP@50 0.5107)의 실제 Loss 및 mAP 수렴 곡선",
      captionEn:
        "Measured loss and mAP convergence curves comparing V11-lite (300 ep) vs. Dynamic-Scheduled V12 (early stop at 273 ep, mAP@50-95 0.3522 / mAP@50 0.5107)",
    },
    detection_sample: {
      titleKo: "COCO val2017 ONNX 객체 탐지 실추론 샘플 (2×2)",
      titleEn: "COCO val2017 ONNX Object Detection Inference (2×2)",
      captionKo:
        "V12 fuse 완료 모델(v12_fused_merged.onnx)로 COCO val2017 이미지 4장을 실제 추론한 바운딩 박스 결과",
      captionEn:
        "Actual bounding-box inference results on 4 COCO val2017 images using the fused V12 ONNX model (v12_fused_merged.onnx)",
    },
    gpu_utilization: {
      titleKo: "GPU 활용률 개선 · Dynamic Schedule · 60시간 RAM 안정성",
      titleEn: "GPU Utilization · Dynamic Schedule · 60h RAM Telemetry",
      captionKo:
        "v5(PIL+DDP 동기화 ~50%)→v6(OpenCV+락프리 DDP 70~80%) GPU 활용률 상승, 학습 시간 절감(67h→60h) 및 3,604개 실측 RAM 텔레메트리",
      captionEn:
        "GPU utilization gain from v5 (~50%) to v6 (70–80%), training time savings (67h→60h), and 60h RAM telemetry across 3,604 samples",
    },
  },
  infra: {
    cli_tmux: {
      titleKo: "visionic run CLI & tmux 분산 학습 실행 화면",
      titleEn: "visionic run CLI & tmux Async Training Session",
      captionKo:
        "실측 V12 에폭 로그 및 --gpus 2, --mixed-precision bf16, --nexus 옵션을 기반으로 재현한 CLI & tmux 실행 화면 프리뷰",
      captionEn:
        "Simulated terminal preview rendered from measured V12 epoch logs and --gpus 2, --mixed-precision bf16, --nexus options",
      isSimulated: true,
    },
    slack_alert: {
      titleKo: "Slack 실시간 학습 라이프사이클 알림 (실제 캡처)",
      titleEn: "Slack Real-time Training Lifecycle Alerts",
      captionKo:
        "lkrep-v12-qat 학습 시작·실패(exit=1)·강제 종료/Run 상세 보기 인터랙티브 버튼·정상 종료(best_val_acc=0.344) 실제 Slack 수신 화면",
      captionEn:
        "Actual Slack alerts for lkrep-v12-qat run start, failure (exit=1), interactive stop/detail buttons, and completion (best_val_acc=0.344)",
    },
    monitoring_log: {
      titleKo: "FastAPI + DuckDB + React ECharts 모니터링 대시보드",
      titleEn: "FastAPI + DuckDB + React ECharts Monitoring Dashboard",
      captionKo:
        "실제 state.db 및 metric.duckdb 데이터를 연결한 MLOps Nexus 대시보드의 학습 지표·리소스 시계열 조회 화면",
      captionEn:
        "Live MLOps Nexus dashboard powered by state.db and metric.duckdb showing time-series training metrics and system resources",
    },
  },
};

export function getVisionicGalleryImages(
  kind: GalleryKind
): GalleryImageItem[] {
  const dirPath = path.join(process.cwd(), "public", "image", "visionic", kind);

  if (!fs.existsSync(dirPath)) {
    return [];
  }

  let entries: string[];
  try {
    entries = fs.readdirSync(dirPath);
  } catch {
    return [];
  }

  const imageFiles = entries
    .filter((file) => {
      const ext = path.extname(file).toLowerCase();
      if (!IMAGE_EXTENSIONS.has(ext)) return false;
      const fullPath = path.join(dirPath, file);
      try {
        return fs.statSync(fullPath).isFile();
      } catch {
        return false;
      }
    })
    .sort((a, b) => a.localeCompare(b));

  const metaMap = DEFAULT_META[kind];

  return imageFiles.map((filename) => {
    const fullPath = path.join(dirPath, filename);
    const { width, height } = readImageDimensions(fullPath);
    const baseName = path.basename(filename, path.extname(filename));
    const matched = metaMap[baseName];
    if (matched) {
      return {
        id: baseName,
        src: `/image/visionic/${kind}/${filename}`,
        width,
        height,
        ...matched,
      };
    }

    const fallbackTitle = baseName.replace(/[_-]+/g, " ").trim() || filename;
    return {
      id: baseName,
      src: `/image/visionic/${kind}/${filename}`,
      width,
      height,
      titleKo: fallbackTitle,
      titleEn: fallbackTitle,
      captionKo: "",
      captionEn: "",
    };
  });
}
