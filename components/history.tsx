import React, { useContext } from "react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import PortfolioContext from "@/context/context";
import { useAppSelector } from "@/context/redux/hooks";
import VisionicGallery, {
  VisionicFigure,
} from "@/components/portfolio/VisionicGallery";
import type { GalleryImageItem } from "@/modules/visionicGallery";

interface ModelVersionItem {
  version: string;
  titleKo: string;
  titleEn: string;
  changeKo: string;
  changeEn: string;
  params: string;
  latency: string;
  featuresKo: string[];
  featuresEn: string[];
  highlight?: "baseline" | "final";
}

interface TrainingItem {
  phase: string;
  titleKo: string;
  titleEn: string;
  summaryKo: string;
  summaryEn: string;
  problemKo: string[];
  problemEn: string[];
  solutionKo: string[];
  solutionEn: string[];
  resultKo: string[];
  resultEn: string[];
  badgeKo: string;
  badgeEn: string;
}

interface BenchmarkRow {
  backbone: string;
  backboneParams: string;
  totalParams: string;
  latency: string;
  ratio: string;
  highlight?: boolean;
}

const modelVersionData: ModelVersionItem[] = [
  {
    version: "V3",
    titleKo: "대형 커널 설계 기반 아키텍처 (시작점)",
    titleEn: "Large Kernel Base Architecture",
    changeKo: "PATConvV3 대형 커널(7x7) 전 단계 배치, 채널수 [80, 144, 192]",
    changeEn:
      "PATConvV3 7x7 large kernel on all stages, channels [80, 144, 192]",
    params: "1.80M (전체 3.10M)",
    latency: "PyTorch 133.5% (52.55ms) · ONNX 149.5% (30.05ms)",
    featuresKo: [
      "대형 receptive field를 갖는 독자적인 PATConv 합성곱 구조 설계",
      "연산 및 매개변수 집약도가 과도하여 추론 지연 및 리소스 오버헤드 큼",
    ],
    featuresEn: [
      "First implementation of custom PATConv blocks with a large receptive field",
      "High compute complexity leading to high latency and hardware overhead",
    ],
  },
  {
    version: "V4",
    titleKo: "깊이 밸런스 조정 버전",
    titleEn: "Depth-Balanced Variant",
    changeKo: "V3 대비 P3 및 P5 블록 깊이(depth) 1단계 증가 (+1)",
    changeEn: "Increased depth of P3 and P5 stages by +1 from V3 baseline",
    params: "1.65M (전체 2.94M)",
    latency: "PyTorch 134.9% (53.10ms) · ONNX 141.4% (28.42ms)",
    featuresKo: [
      "블록 깊이(depth) 가감을 통한 파라미터 경량화 설계 시도",
      "ONNX fuse 기준 추론 지연을 30.05ms에서 28.42ms로 단축",
    ],
    featuresEn: [
      "Explored weight reduction by adjusting specific stage depths",
      "Reduced ONNX fused latency from 30.05ms to 28.42ms",
    ],
  },
  {
    version: "V5",
    titleKo: "새 모델 라우팅 및 튜닝 기반 모델",
    titleEn: "Recipe Tuning Base Model",
    changeKo: "학습 인프라 v5 대응을 위한 lkrep_v6 모델 아키텍처 정비",
    changeEn:
      "Aligned backbone components for the v5 optimized training recipe",
    params: "1.61M",
    latency: "ONNX ~128% (대비 YOLOv8n)",
    featuresKo: [
      "Augmentation 및 scheduler 변경에 대응하여 backbone 채널 재조정",
      "수렴 안정성을 위해 모델 포스트프로세싱과의 채널 매칭 정비",
    ],
    featuresEn: [
      "Realigned backbone channels to match the optimized training augmentations",
      "Stabilized convergence curves under the revised learning rate scheduler",
    ],
  },
  {
    version: "V6",
    titleKo: "가변 커널 및 경량 블록 최적화",
    titleEn: "Flexible Kernel & Stage Optimization",
    changeKo: "LKRepDWFlexible 가변 커널(k=3/5/7) 도입 및 4→3 블록 경량화",
    changeEn:
      "LKRepDWFlexible kernels (k=3/5/7) and reduced block stages (4 to 3)",
    params: "1.10M (전체 2.39M)",
    latency: "PyTorch 111.7% (43.95ms) · ONNX 121.5% (24.43ms)",
    featuresKo: [
      "가변 크기 depthwise 대형 커널 도입으로 공간 정보 추출 유연성 확보",
      "연산 지연이 큰 공간 어텐션 모듈을 배제하고 블록 수를 감축하여 엣지 하드웨어 최적화",
    ],
    featuresEn: [
      "Dynamic depthwise kernels allowed adaptive spatial feature learning",
      "Removed high-latency attention units and compressed stages for edge latency",
    ],
  },
  {
    version: "V7 (1차 Baseline)",
    titleKo: "설계 철학 복원 백본 (1차 검증 기준)",
    titleEn: "Philosophy Restored Backbone (Initial Baseline)",
    changeKo:
      "MBConv 블록을 독자 설계한 PATConvV5(LKRep+PWConv 2개 MLP)로 대체",
    changeEn:
      "Replaced MBConv blocks with custom PATConvV5 (LKRep + twin PWConv MLPs)",
    params: "1.20M (전체 2.49M)",
    latency: "PyTorch 110.9% (43.65ms) · ONNX 115.4% (23.20ms)",
    featuresKo: [
      "PWConv 위주 + 대형 커널 reparameterization 설계 철학 복원 및 310 epoch mAP@50-95 0.3422 달성 (재학습 0.3596)",
      "ONNX Runtime 변환 시 reparameterization fuse를 거쳐 단일 연산자로 23.20ms 추론 성능 확인",
    ],
    featuresEn: [
      "Revived PWConv-heavy + LK reparameterization design, reaching 0.3422 mAP@50-95 (0.3596 on re-run)",
      "Fused into a single operator under ONNX Runtime, achieving 23.20ms CPU inference",
    ],
    highlight: "baseline",
  },
  {
    version: "V12 (최종 배포)",
    titleKo: "NPU/LiteRT 최적화 + Dynamic Schedule 최종 모델",
    titleEn: "NPU/LiteRT-Friendly + Dynamic Schedule Final Model",
    changeKo:
      "SiLU → Hardswish 교체(Sigmoid 0개) + P3/P4 VoVNet OSAPATBlock + Patience 기반 Dynamic Schedule",
    changeEn:
      "Replaced SiLU with Hardswish (0 Sigmoids) + P3/P4 VoVNet OSAPATBlock + Patience Dynamic Schedule",
    params: "3.02M (fused)",
    latency: "TFLite FP32 16.53ms (YOLO11n 17.7ms 대비 -6.6%)",
    featuresKo: [
      "epoch 229 자동 close_mosaic 전환 및 epoch 273 자동 조기 종료로 학습 시간 10% 절감(67h→60h)",
      "COCO val2017 기준 최종 mAP@50-95 0.3522 (mAP@50 0.5107) 달성 및 LiteRT/ONNX 배포 아티팩트 확정",
    ],
    featuresEn: [
      "Auto-switched to close_mosaic at ep 229 and early-stopped at ep 273, cutting GPU time by 10% (67h→60h)",
      "Achieved final COCO val2017 mAP@50-95 0.3522 (mAP@50 0.5107) with verified LiteRT/ONNX exports",
    ],
    highlight: "final",
  },
];

const trainingData: TrainingItem[] = [
  {
    phase: "Phase 1",
    titleKo: "기초 인프라 구축 및 데이터 Augmentation 도입 (v1 ~ v2)",
    titleEn: "Core Infrastructure & Advanced Augmentation (v1 ~ v2)",
    summaryKo:
      "YOLOv8 수준의 독자적인 객체 탐지 학습 루프를 확보하고, 복합 증강 기법을 시도하여 학습 기반을 닦았습니다.",
    summaryEn:
      "Established a self-contained YOLOv8-compatible training loop with DDP support and advanced data augmentations.",
    problemKo: [
      "단순 letterbox 전처리만 사용해 데이터 다양성이 크게 부족",
      "모델 학습 성능의 한계 봉착 (mAP ~0.20)",
    ],
    problemEn: [
      "Low data diversity from basic letterbox preprocessing",
      "Stagnant baseline model performance (mAP ~0.20)",
    ],
    solutionKo: [
      "accelerate 라이브러리를 활용해 multi-GPU DDP 학습 환경 구축",
      "Mosaic(4장 합성), Random Affine, Copy-Paste를 탑재한 COCODetDatasetV2 도입",
    ],
    solutionEn: [
      "Configured multi-GPU DDP environment using 'accelerate'",
      "Adopted Mosaic, Random Affine, and Copy-Paste via COCODetDatasetV2",
    ],
    resultKo: [
      "mAP@50-95 기준 0.22로 베이스라인 성능 향상",
      "heavy augmentation 적용으로 CPU bound 데이터 로딩 병목 현상 시작",
      "과도한 close_mosaic 설정(150 epoch)으로 후반 과적합 누수 식별",
    ],
    resultEn: [
      "mAP@50-95 increased to 0.22",
      "Triggered CPU bound loading bottleneck due to heavy augmentations",
      "Late-stage overfitting leakage from high close_mosaic (150 epochs)",
    ],
    badgeKo: "기초 인프라",
    badgeEn: "Core Infra",
  },
  {
    phase: "Phase 2",
    titleKo: "Multi-scale 학습 및 LR 스케줄러 고도화 (v3 ~ v4)",
    titleEn: "Multi-scale Training & Cosine Scheduling (v3 ~ v4)",
    summaryKo:
      "다양한 이미지 입력 크기에 대응하도록 스케일 불변성을 확보하고 학습 수렴 품질을 개선했습니다.",
    summaryEn:
      "Promoted scale invariance and improved optimization convergence through advanced learning rate scheduling.",
    problemKo: [
      "고정 640 해상도 학습으로 다양한 크기의 객체 탐지 한계",
      "고정 LR 및 단순 Step decay로 후반 미세 수렴 품질 저하",
      "새 백본 구조 도입 시 초반부 Gradient explosion 발산 발생",
    ],
    problemEn: [
      "Poor generalization on multi-scale objects from fixed 640 size",
      "Suboptimal late-stage convergence from plain LR policies",
      "Early-stage gradient explosion on new architecture branches",
    ],
    solutionKo: [
      "448~736 범위의 동적 Multi-scale 학습 도입",
      "Warmup + Cosine Annealing 스케줄러 적용",
      "grad_clip 강화 (10.0 → 5.0) 및 reg_max=16 설정 고정",
    ],
    solutionEn: [
      "Introduced dynamic multi-scale sizing (448–736)",
      "Applied Warmup + Cosine Annealing scheduler",
      "Tightened grad_clip (10.0 to 5.0) and fixed reg_max=16",
    ],
    resultKo: [
      "크기 변화 강건성 확보로 peak mAP 0.32 도달",
      "해상도 동기화(dist.broadcast) 통신 비용으로 GPU idle 대기 오버헤드 유발",
      "close_mosaic(150) 설정 오류 유지로 후반 성능이 0.28로 급락하는 현상 발생",
    ],
    resultEn: [
      "Peak performance reached 0.32 mAP with robust scale-invariance",
      "Introduced GPU idle overhead due to step-wise dist.broadcast resolution sync",
      "Suboptimal close_mosaic caused mAP to drop to 0.28 late in training",
    ],
    badgeKo: "스케일 & 스케줄러",
    badgeEn: "Scale & Scheduling",
  },
  {
    phase: "Phase 3",
    titleKo: "파라미터 튜닝 및 학습 파이프라인 정상화 (v5)",
    titleEn: "Hyperparameter Tuning & Single Loader (v5)",
    summaryKo:
      "v4까지의 정확도 하락 누수 지점을 차단하고, 중복 데이터 로더 구조를 개선해 리소스 소모를 절감했습니다.",
    summaryEn:
      "Corrected structural bottlenecks and resource leaks, resolving the overfitting observed in Phase 2.",
    problemKo: [
      "close_mosaic 오설정(150)에 따른 후반부 과적합 누수 해결 필요",
      "학습/미세조정에 따른 이중 데이터 로더 사용으로 과도한 CPU 워커 및 메모리 소모",
    ],
    problemEn: [
      "Need to prevent late-stage overfitting from loose close_mosaic (150)",
      "Dual loaders for training/fine-tuning wasted memory and worker processes",
    ],
    solutionKo: [
      "close_mosaic 적용 시점을 마지막 10 epoch로 변경 및 weight decay 강화(5e-4)",
      "공유 변수(mp.Value) 제어 플래그 기반 단일 데이터 로더 아키텍처 개량",
    ],
    solutionEn: [
      "Set close_mosaic to last 10 epochs and strengthened weight decay to 5e-4",
      "Refactored into a single-loader with shared mp.Value flags to toggle augmentations",
    ],
    resultKo: [
      "후반부 과적합으로 인한 성능 하락 방어 및 안정적 수렴 회복",
      "데이터 로더 개량으로 워커 프로세스 50% 절감",
      "EMA 모델 업데이트가 rank 0에 집중되는 DDP 병목 잔존",
    ],
    resultEn: [
      "Prevented late-stage mAP degradation and restored convergence stability",
      "Saved 50% of CPU worker processes by loader integration",
      "DDP load imbalance remained due to Rank 0-only EMA updates",
    ],
    badgeKo: "파라미터 & 메모리 최적화",
    badgeEn: "Params & Memory Opt",
  },
  {
    phase: "Phase 4",
    titleKo: "백본 아키텍처의 점진적 진화 (V3 ~ V7)",
    titleEn: "Backbone Architecture Evolution (V3 ~ V7)",
    summaryKo:
      "파라미터 수를 절감하면서도 정확도를 유지하는 경량 백본을 독자적으로 재설계해 1차 baseline을 확립했습니다.",
    summaryEn:
      "Iterated through structural variants to establish a lightweight custom backbone baseline.",
    problemKo: [
      "초기 V3 백본의 대형 커널(7x7) 전면 배치로 인한 파라미터 과다 (1.80M)",
      "PyTorch CPU 지연 시간 52.55ms(133.5%)·ONNX 30.05ms(149.5%)로 연산 리소스 부담",
    ],
    problemEn: [
      "Excessive backbone parameters (1.80M) from large 7x7 kernels",
      "High inference latency (52.55ms PyTorch CPU / 30.05ms ONNX)",
    ],
    solutionKo: [
      "V4(P3/P5 깊이 가감) 및 V6(LKRepDWFlexible 커널 + 공간 어텐션 제거, 블록 4→3) 도입",
      "오리지널 설계(LKRep+PWConv) 기반 PATConvV5 V7 백본 완성",
    ],
    solutionEn: [
      "Adjusted P3/P5 depths (V4) and removed spatial attention with 4→3 stage compression (V6)",
      "Finalized V7 backbone with custom PATConvV5 (LKRep + twin PWConv MLPs)",
    ],
    resultKo: [
      "백본 파라미터를 1.20M으로 경량화 달성 (전체 2.49M)",
      "PyTorch CPU 지연 시간 43.65ms(YOLOv8n 대비 110.9%)로 단축",
      "ONNX Runtime fuse 적용 시 23.20ms(YOLOv8n 대비 115.4%) 달성",
    ],
    resultEn: [
      "Slimmed backbone parameters to 1.20M (2.49M total)",
      "Reduced PyTorch CPU latency to 43.65ms (110.9% of YOLOv8n)",
      "Reparameterization fusion achieved 23.20ms under ONNX Runtime (115.4% of YOLOv8n)",
    ],
    badgeKo: "백본 경량화",
    badgeEn: "Backbone Slimming",
  },
  {
    phase: "Phase 5",
    titleKo: "GPU 병목 제거 및 V12 Dynamic Schedule 최종 배포",
    titleEn: "Zero-Bottleneck DDP & V12 Dynamic Schedule",
    summaryKo:
      "CPU 전처리·DDP 통신 병목을 제거해 GPU 활용률 70~80%를 확보하고, Dynamic Schedule 기반 V12에서 mAP@50-95 = 0.3522를 달성했습니다.",
    summaryEn:
      "Eliminated CPU/DDP overheads to reach 70–80% GPU utilization and finalized V12 at 0.3522 mAP@50-95 via Dynamic Schedule.",
    problemKo: [
      "PIL 기반 전처리 오버헤드로 GPU 평균 활용률 ~50% 정체 (CPU bound)",
      "DDP 동기화(broadcast, all_reduce) 및 rank 0 편향 EMA 연산으로 throughput 저하",
      "고정 300 epoch 학습 중 mosaic 단계가 장시간 정체(plateau)되며 시간 소모",
    ],
    problemEn: [
      "PIL augmentations caused CPU bound (~50% GPU utilization)",
      "DDP sync operations (broadcast, all_reduce) and single-rank EMA stalled throughput",
      "Fixed 300-epoch schedule spent long plateau epochs inside the mosaic phase",
    ],
    solutionKo: [
      "OpenCV+NumPy 기반 고속 전처리 파이프라인(COCODetDatasetV4) 전환 및 락프리 DDP(결정론적 시드, 전 rank 독립 EMA) 적용",
      "V7 baseline(0.3422) 이후 AGPL-3.0 배제 VoVNet OSA + Hardswish(Sigmoid 0개) 적용",
      "patience 기반 Dynamic Schedule 도입(epoch 229 close_mosaic 자동 전환, epoch 273 자동 조기 종료)",
    ],
    solutionEn: [
      "Migrated to OpenCV/NumPy pipeline (COCODetDatasetV4) and lock-free DDP with decentralized EMA",
      "Adopted BSD VoVNet OSA + Hardswish (0 Sigmoids) following the V7 baseline (0.3422)",
      "Added patience-based Dynamic Schedule (auto close_mosaic at ep 229, early stop at ep 273)",
    ],
    resultKo: [
      "GPU 평균 활용률 70~80% 수준 향상 및 V12 학습 시간 67h → 60h (-10%) 절감",
      "V12 최종 mAP@50-95 = 0.3522 (mAP@50 = 0.5107) 달성",
      "TFLite FP32 16.53ms (YOLO11n 17.7ms 대비 -6.6% latency) 배포 아티팩트 확정",
    ],
    resultEn: [
      "Raised GPU utilization to 70–80% and cut V12 training time from 67h to 60h (-10%)",
      "Achieved final V12 mAP@50-95 = 0.3522 (mAP@50 = 0.5107)",
      "Verified TFLite FP32 16.53ms deployment (-6.6% latency vs. YOLO11n 17.7ms)",
    ],
    badgeKo: "DDP & 최종 배포",
    badgeEn: "DDP & Final Deploy",
  },
];

const pytorchBenchmarkRows: BenchmarkRow[] = [
  { backbone: "yolov8n", backboneParams: "1.27M", totalParams: "2.57M", latency: "39.36ms", ratio: "100.0%" },
  { backbone: "lkrep", backboneParams: "0.84M", totalParams: "2.12M", latency: "43.25ms", ratio: "109.9%" },
  { backbone: "lkrep_v2", backboneParams: "0.79M", totalParams: "2.07M", latency: "41.28ms", ratio: "104.9%" },
  { backbone: "lkrep_v3", backboneParams: "1.80M", totalParams: "3.10M", latency: "52.55ms", ratio: "133.5%" },
  { backbone: "lkrep_v4", backboneParams: "1.65M", totalParams: "2.94M", latency: "53.10ms", ratio: "134.9%" },
  { backbone: "lkrep_v6", backboneParams: "1.10M", totalParams: "2.39M", latency: "43.95ms", ratio: "111.7%" },
  { backbone: "lkrep_v7", backboneParams: "1.20M", totalParams: "2.49M", latency: "43.65ms", ratio: "110.9%", highlight: true },
  { backbone: "lkrep_v9", backboneParams: "1.20M", totalParams: "2.49M", latency: "43.80ms", ratio: "111.3%" },
  { backbone: "patnet", backboneParams: "1.04M", totalParams: "2.32M", latency: "54.25ms", ratio: "137.8%" },
  { backbone: "mobilenetv4", backboneParams: "1.26M", totalParams: "2.79M", latency: "44.22ms", ratio: "112.4%" },
];

const onnxBenchmarkRows: BenchmarkRow[] = [
  { backbone: "yolov8n", backboneParams: "1.27M", totalParams: "2.57M", latency: "20.11ms", ratio: "100.0%" },
  { backbone: "lkrep", backboneParams: "0.84M", totalParams: "2.12M", latency: "21.04ms", ratio: "104.6%" },
  { backbone: "lkrep_v2", backboneParams: "0.79M", totalParams: "2.07M", latency: "20.20ms", ratio: "100.5%" },
  { backbone: "lkrep_v3", backboneParams: "1.80M", totalParams: "3.10M", latency: "30.05ms", ratio: "149.5%" },
  { backbone: "lkrep_v4", backboneParams: "1.65M", totalParams: "2.94M", latency: "28.42ms", ratio: "141.4%" },
  { backbone: "lkrep_v6", backboneParams: "1.10M", totalParams: "2.39M", latency: "24.43ms", ratio: "121.5%" },
  { backbone: "lkrep_v7", backboneParams: "1.20M", totalParams: "2.49M", latency: "23.20ms", ratio: "115.4%", highlight: true },
];

const rawBenchmarkText = `=========================================================================================================
  [PyTorch CPU Backbone Benchmark]
  넥: PAFPN(out=128ch) | 헤드: DecoupledHead(64ch) | 구조 완전 동일 (YOLOv8n 대비 성능 측정)
=========================================================================================================
  백본                   백본 파라미터       전체 파라미터            지연(ms)     YOLOv8n 대비
---------------------------------------------------------------------------------------------------------
  yolov8n               1.27M        2.57M        39.36ms        100.0%
  lkrep                 0.84M        2.12M        43.25ms        109.9%
  lkrep_v2              0.79M        2.07M        41.28ms        104.9%
  lkrep_v3              1.80M        3.10M        52.55ms        133.5%
  lkrep_v4              1.65M        2.94M        53.10ms        134.9%
  lkrep_v6              1.10M        2.39M        43.95ms        111.7%
  lkrep_v7              1.20M        2.49M        43.65ms        110.9%
  lkrep_v9              1.20M        2.49M        43.80ms        111.3%
  patnet                1.04M        2.32M        54.25ms        137.8%
  mobilenetv4           1.26M        2.79M        44.22ms        112.4%
=========================================================================================================

=========================================================================================================
  [ONNX Runtime CPU Backbone Benchmark] (reparameterization fuse 적용 후)
=========================================================================================================
  백본                   백본 파라미터       전체 파라미터            지연(ms)     YOLOv8n 대비
---------------------------------------------------------------------------------------------------------
  yolov8n               1.27M        2.57M        20.11ms        100.0%
  lkrep                 0.84M        2.12M        21.04ms        104.6%
  lkrep_v2              0.79M        2.07M        20.20ms        100.5%
  lkrep_v3              1.80M        3.10M        30.05ms        149.5%
  lkrep_v4              1.65M        2.94M        28.42ms        141.4%
  lkrep_v6              1.10M        2.39M        24.43ms        121.5%
  lkrep_v7              1.20M        2.49M        23.20ms        115.4%
=========================================================================================================`;

export default function HistoryTimeline({
  galleryImages = [],
}: {
  galleryImages?: GalleryImageItem[];
}) {
  const { prefix } = useContext(PortfolioContext);
  const darkMode = useAppSelector((state) => state.page.darkMode);
  const language = useAppSelector((state) => state.language.type);

  const imageById = new Map(galleryImages.map((img) => [img.id, img]));
  const trainingCurveImg = imageById.get("training_curve");
  const detectionSampleImg = imageById.get("detection_sample");
  const gpuUtilImg = imageById.get("gpu_utilization");
  const placedIds = new Set([
    "training_curve",
    "detection_sample",
    "gpu_utilization",
  ]);
  const extraImages = galleryImages.filter((img) => !placedIds.has(img.id));

  const fusionSteps = [
    {
      step: "01",
      title: "Input",
      detail: "Feature Map (640×640)",
    },
    {
      step: "02",
      title: "LKRep",
      detail: "Large Kernel (k=3/5/7)",
    },
    {
      step: "03",
      title: "Twin PWConv MLP",
      detail: "1×1 Channel Mix",
    },
    {
      step: "04",
      title: "Reparam Fuse",
      detail: "Single Operator",
    },
    {
      step: "05",
      title: "Edge Output",
      detail: "ONNX 23.20ms · TFLite 16.53ms",
    },
  ];

  return (
    <div className="w-full space-y-10">
      {/* 1. Compact Banner & Document Title */}
      <header className="space-y-4">
        <div
          className={`w-full overflow-hidden rounded-xl border flex items-center justify-center ${
            darkMode
              ? "bg-[#1D1D1B] border-neutral-800"
              : "bg-white border-neutral-200"
          }`}
        >
          <img
            src={
              darkMode
                ? `${prefix}/image/visionic_infra.png`
                : `${prefix}/image/visionic.png`
            }
            alt="Visionic AI Logo"
            width={1920}
            height={1280}
            className="w-full h-28 sm:h-36 object-contain"
          />
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">
            {language
              ? "VisionicNet — 경량 객체 탐지 모델 & 분산 학습 최적화"
              : "VisionicNet — Lightweight Object Detection & Training Optimization"}
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed m-0">
            {language
              ? "AGPL-3.0 의존성 없이 NPU/CPU 친화적 백본(V3→V7→V12)을 직접 설계하고, DDP·데이터 파이프라인 병목을 제거해 실측 mAP@50-95 0.3522와 TFLite 16.53ms를 달성한 기록입니다."
              : "Engineering record of designing NPU/CPU-friendly backbones (V3→V7→V12) without AGPL-3.0 dependencies and eliminating DDP/data bottlenecks to reach 0.3522 mAP@50-95 and 16.53ms TFLite latency."}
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
                2026.04 ~ 2026.06
              </dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr]">
              <dt className="px-4 py-2.5 font-medium text-neutral-500 dark:text-neutral-400">
                {language ? "역할" : "Role"}
              </dt>
              <dd className="px-4 py-2.5">
                {language
                  ? "1인 주도 (아키텍처 설계 · 분산 학습 파이프라인 구축 · 경량화/ONNX/LiteRT 최적화)"
                  : "Solo Lead (Architecture Design, DDP Training Pipeline & Edge/ONNX/LiteRT Optimization)"}
              </dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] bg-neutral-50/70 dark:bg-neutral-900/40">
              <dt className="px-4 py-2.5 font-medium text-neutral-500 dark:text-neutral-400">
                {language ? "핵심 기술" : "Tech Stack"}
              </dt>
              <dd className="px-4 py-2.5 font-mono text-xs sm:text-sm text-neutral-700 dark:text-neutral-200">
                PyTorch · ONNX Runtime · LiteRT (TFLite) · Accelerate (DDP) · OpenCV · PAFPN · PATConvV5 · VoVNet OSA
              </dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr]">
              <dt className="px-4 py-2.5 font-medium text-neutral-500 dark:text-neutral-400">
                {language ? "최종 성과 (V12)" : "Final (V12)"}
              </dt>
              <dd className="px-4 py-2.5 font-medium tabular-nums text-emerald-700 dark:text-emerald-400">
                mAP@50-95 0.3522 (mAP@50 0.5107) · TFLite FP32 16.53ms (-6.6% vs YOLO11n) · 3.02M fused
              </dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] bg-neutral-50/70 dark:bg-neutral-900/40">
              <dt className="px-4 py-2.5 font-medium text-neutral-500 dark:text-neutral-400">
                {language ? "1차 기준 (V7)" : "Baseline (V7)"}
              </dt>
              <dd className="px-4 py-2.5 tabular-nums text-neutral-700 dark:text-neutral-300">
                mAP@50-95 0.3422 (re-run 0.3596) · Backbone 1.20M (Total 2.49M) · ONNX CPU 23.20ms
              </dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr]">
              <dt className="px-4 py-2.5 font-medium text-neutral-500 dark:text-neutral-400">
                GitHub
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
                {language ? "기준 데이터" : "Source"}
              </dt>
              <dd className="px-4 py-2.5 font-mono text-xs sm:text-sm text-neutral-600 dark:text-neutral-300">
                backbone_benchmark.py · RESULTS.md · train_v6 logs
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
            ? "V3(1.80M, ONNX 30.05ms)에서 출발해 V7 1차 baseline(1.20M, ONNX 23.20ms, mAP 0.3422)을 확립한 뒤, Hardswish·VoVNet OSA·Dynamic Schedule을 결합한 V12에서 최종 mAP@50-95 0.3522와 TFLite 16.53ms(YOLO11n 대비 -6.6%)를 달성했습니다."
            : "Starting from V3 (1.80M, 30.05ms ONNX), we established the V7 baseline (1.20M, 23.20ms ONNX, 0.3422 mAP) and reached 0.3522 mAP@50-95 and 16.53ms TFLite latency (-6.6% vs. YOLO11n) in V12 by combining Hardswish, VoVNet OSA, and Dynamic Schedule."}
        </div>
      </section>

      {/* 3. Key Empirical Metrics + Actual Training Curve */}
      <section>
        <h2 className="text-lg sm:text-xl font-bold pb-2 mb-4 border-b border-neutral-200 dark:border-neutral-800">
          {language ? "핵심 성과 요약" : "Key Performance Summary"}
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-2">
          <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 p-3.5">
            <div className="text-xs text-neutral-500 dark:text-neutral-400 mb-1">
              {language ? "최종 정확도 (V12)" : "Final Accuracy (V12)"}
            </div>
            <div className="text-lg font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
              0.3522 mAP
            </div>
            <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5 tabular-nums">
              mAP@50 0.5107 (COCO val2017)
            </div>
          </div>

          <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 p-3.5">
            <div className="text-xs text-neutral-500 dark:text-neutral-400 mb-1">
              {language ? "최종 추론 (TFLite FP32)" : "Final Latency (TFLite)"}
            </div>
            <div className="text-lg font-bold tabular-nums text-blue-600 dark:text-blue-400">
              16.53ms
            </div>
            <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5 tabular-nums">
              YOLO11n 17.7ms 대비 -6.6%
            </div>
          </div>

          <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 p-3.5">
            <div className="text-xs text-neutral-500 dark:text-neutral-400 mb-1">
              {language ? "V7 백본 경량화" : "V7 Backbone Slimming"}
            </div>
            <div className="text-lg font-bold tabular-nums">
              1.80M → 1.20M
            </div>
            <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5 tabular-nums">
              ONNX CPU 30.05ms → 23.20ms
            </div>
          </div>

          <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 p-3.5">
            <div className="text-xs text-neutral-500 dark:text-neutral-400 mb-1">
              {language ? "학습 파이프라인 효율" : "Training Efficiency"}
            </div>
            <div className="text-lg font-bold tabular-nums">
              GPU 70~80%
            </div>
            <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5 tabular-nums">
              {language ? "학습 시간 67h → 60h (-10%)" : "67h → 60h (-10% GPU time)"}
            </div>
          </div>
        </div>

        <VisionicFigure item={trainingCurveImg} />
      </section>

      {/* 4. Section 1: Backbone Architecture Evolution (V3 -> V12) */}
      <section>
        <h2 className="text-lg sm:text-xl font-bold pb-2 mb-4 border-b border-neutral-200 dark:border-neutral-800">
          {language
            ? "1. 백본 아키텍처 진화 (V3 → V7 → V12)"
            : "1. Backbone Architecture Evolution (V3 → V7 → V12)"}
        </h2>

        {/* Responsive HTML/CSS Reparameterization Fusion Flow */}
        <div className="mb-6 rounded-xl border border-neutral-200 dark:border-neutral-800 p-4 bg-neutral-50/60 dark:bg-neutral-900/40">
          <div className="text-sm font-semibold mb-3 text-neutral-700 dark:text-neutral-200">
            {language
              ? "PATConvV5 추론 융합(Reparameterization Fuse) 파이프라인"
              : "PATConvV5 Reparameterization Fusion Flow"}
          </div>
          <ol className="grid grid-cols-1 sm:grid-cols-5 gap-2.5 list-none p-0 m-0">
            {fusionSteps.map((s) => (
              <li
                key={s.step}
                className={`rounded-lg border p-3 ${
                  s.step === "05"
                    ? "border-emerald-500/60 bg-emerald-50/60 dark:bg-emerald-950/30"
                    : "border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#22252a]"
                }`}
              >
                <div className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                  {s.step}
                </div>
                <div className="text-sm font-bold mt-0.5">{s.title}</div>
                <div className="text-xs text-neutral-600 dark:text-neutral-300 mt-0.5 tabular-nums">
                  {s.detail}
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="divide-y divide-neutral-200 dark:divide-neutral-800 border-t border-b border-neutral-200 dark:border-neutral-800">
          {modelVersionData.map((item) => {
            const accentClass =
              item.highlight === "final"
                ? "border-l-4 border-emerald-500 pl-4 bg-emerald-50/30 dark:bg-emerald-950/15"
                : item.highlight === "baseline"
                ? "border-l-4 border-blue-500 pl-4 bg-blue-50/30 dark:bg-blue-950/15"
                : "";

            return (
              <div key={item.version} className={`py-4 ${accentClass}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="font-mono text-sm font-bold text-blue-600 dark:text-blue-400">
                      {item.version}
                    </span>
                    <h3 className="text-base font-bold m-0">
                      {language ? item.titleKo : item.titleEn}
                    </h3>
                  </div>
                  <div className="font-mono text-xs text-neutral-600 dark:text-neutral-300 tabular-nums">
                    {item.params} · {item.latency}
                  </div>
                </div>

                <p className="text-sm text-neutral-600 dark:text-neutral-300 mb-2">
                  {language ? "변경점: " : "Change: "}
                  {language ? item.changeKo : item.changeEn}
                </p>

                <ul className="list-disc pl-5 space-y-1 text-sm text-neutral-700 dark:text-neutral-300 m-0">
                  {(language ? item.featuresKo : item.featuresEn).map(
                    (feat, i) => (
                      <li key={i}>{feat}</li>
                    )
                  )}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Section 2: Benchmark Comparison Tables + Detection Inference Sample */}
      <section>
        <h2 className="text-lg sm:text-xl font-bold pb-2 mb-4 border-b border-neutral-200 dark:border-neutral-800">
          {language
            ? "2. 백본 벤치마크 비교표 & 추론 결과"
            : "2. Backbone Benchmark Tables & Inference Sample"}
        </h2>

        <div className="space-y-6">
          <div>
            <h3 className="text-sm sm:text-base font-semibold mb-2">
              PyTorch CPU Backbone Benchmark{" "}
              <span className="text-xs font-normal text-neutral-500 dark:text-neutral-400">
                (PAFPN out=128ch · DecoupledHead 64ch)
              </span>
            </h3>
            <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800">
              <table className="w-full text-left border-collapse text-xs sm:text-sm tabular-nums">
                <thead className="bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-300">
                  <tr>
                    <th className="px-3 py-2.5 font-semibold">Backbone</th>
                    <th className="px-3 py-2.5 font-semibold">Backbone Params</th>
                    <th className="px-3 py-2.5 font-semibold">Total Params</th>
                    <th className="px-3 py-2.5 font-semibold">Latency</th>
                    <th className="px-3 py-2.5 font-semibold">vs YOLOv8n</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                  {pytorchBenchmarkRows.map((row) => (
                    <tr
                      key={row.backbone}
                      className={
                        row.highlight
                          ? "bg-emerald-50/80 dark:bg-emerald-950/40 font-semibold"
                          : ""
                      }
                    >
                      <td className="px-3 py-2 font-mono">{row.backbone}</td>
                      <td className="px-3 py-2">{row.backboneParams}</td>
                      <td className="px-3 py-2">{row.totalParams}</td>
                      <td className="px-3 py-2">{row.latency}</td>
                      <td className="px-3 py-2">{row.ratio}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h3 className="text-sm sm:text-base font-semibold mb-2">
              ONNX Runtime CPU Backbone Benchmark{" "}
              <span className="text-xs font-normal text-neutral-500 dark:text-neutral-400">
                (reparameterization fuse)
              </span>
            </h3>
            <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800">
              <table className="w-full text-left border-collapse text-xs sm:text-sm tabular-nums">
                <thead className="bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-300">
                  <tr>
                    <th className="px-3 py-2.5 font-semibold">Backbone</th>
                    <th className="px-3 py-2.5 font-semibold">Backbone Params</th>
                    <th className="px-3 py-2.5 font-semibold">Total Params</th>
                    <th className="px-3 py-2.5 font-semibold">Latency</th>
                    <th className="px-3 py-2.5 font-semibold">vs YOLOv8n</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                  {onnxBenchmarkRows.map((row) => (
                    <tr
                      key={row.backbone}
                      className={
                        row.highlight
                          ? "bg-emerald-50/80 dark:bg-emerald-950/40 font-semibold"
                          : ""
                      }
                    >
                      <td className="px-3 py-2 font-mono">{row.backbone}</td>
                      <td className="px-3 py-2">{row.backboneParams}</td>
                      <td className="px-3 py-2">{row.totalParams}</td>
                      <td className="px-3 py-2">{row.latency}</td>
                      <td className="px-3 py-2">{row.ratio}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <VisionicFigure item={detectionSampleImg} />
      </section>

      {/* 6. Section 3: Training Pipeline & Distributed Infra History */}
      <section>
        <h2 className="text-lg sm:text-xl font-bold pb-2 mb-4 border-b border-neutral-200 dark:border-neutral-800">
          {language
            ? "3. 학습 파이프라인 & 분산 인프라 최적화 히스토리 (Phase 1 → Phase 5)"
            : "3. Training Pipeline & Distributed Infra History (Phase 1 → Phase 5)"}
        </h2>

        <div className="space-y-6">
          {trainingData.map((item) => (
            <div
              key={item.phase}
              className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400">
                  {item.phase}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
                  {language ? item.badgeKo : item.badgeEn}
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-bold mb-1.5">
                {language ? item.titleKo : item.titleEn}
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-300 mb-4 leading-relaxed">
                {language ? item.summaryKo : item.summaryEn}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div
                  className={`rounded-lg p-3.5 border ${
                    darkMode
                      ? "bg-[#2a1e1e] border-[#4c2c2c] text-red-200"
                      : "bg-red-50/70 border-red-200 text-red-900"
                  }`}
                >
                  <div className="text-xs font-bold mb-2 text-red-700 dark:text-red-400">
                    {language ? "직면한 문제" : "Challenge"}
                  </div>
                  <ul className="list-disc pl-4 space-y-1 text-xs leading-relaxed m-0">
                    {(language ? item.problemKo : item.problemEn).map(
                      (text, i) => (
                        <li key={i}>{text}</li>
                      )
                    )}
                  </ul>
                </div>

                <div
                  className={`rounded-lg p-3.5 border ${
                    darkMode
                      ? "bg-[#1e243a] border-[#293766] text-blue-200"
                      : "bg-blue-50/70 border-blue-200 text-blue-900"
                  }`}
                >
                  <div className="text-xs font-bold mb-2 text-blue-700 dark:text-blue-400">
                    {language ? "해결 방안" : "Approach"}
                  </div>
                  <ul className="list-disc pl-4 space-y-1 text-xs leading-relaxed m-0">
                    {(language ? item.solutionKo : item.solutionEn).map(
                      (text, i) => (
                        <li key={i}>{text}</li>
                      )
                    )}
                  </ul>
                </div>

                <div
                  className={`rounded-lg p-3.5 border ${
                    darkMode
                      ? "bg-[#1e2e28] border-[#244c3c] text-emerald-200"
                      : "bg-emerald-50/70 border-emerald-200 text-emerald-900"
                  }`}
                >
                  <div className="text-xs font-bold mb-2 text-emerald-700 dark:text-emerald-400">
                    {language ? "얻은 성과" : "Outcome"}
                  </div>
                  <ul className="list-disc pl-4 space-y-1 text-xs leading-relaxed m-0">
                    {(language ? item.resultKo : item.resultEn).map(
                      (text, i) => (
                        <li key={i}>{text}</li>
                      )
                    )}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <VisionicFigure item={gpuUtilImg} />
      </section>

      <VisionicGallery images={extraImages} />

      {/* 7. Native Disclosure Block (Raw Benchmark Log) */}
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
                ? "backbone_benchmark.py 원문 벤치마크 로그 펼쳐보기"
                : "View raw backbone_benchmark.py execution logs"}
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
              {rawBenchmarkText}
            </pre>
          </div>
        </details>
      </section>
    </div>
  );
}
