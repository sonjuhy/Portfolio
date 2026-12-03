Visionic AI 최적화 히스토리 이미지 폴더 (public/image/visionic/history/)

1. training_curve.png — 학습 곡선 (Loss / mAP@50-95)
   - VisionicNet V11-lite (300 ep) vs V12 (Dynamic Schedule Early Stop @273 ep, Best mAP@50-95 = 0.3522, mAP@50 = 0.5107) 실측 로그 기반 생성

2. detection_sample.png — 객체 탐지 추론 샘플
   - VisionicNet LKRep V12 deploy 가중치(v12_fused_merged.onnx)로 COCO val2017 4장 실제 추론한 결과 시각화

3. gpu_utilization.png — GPU 활용률 개선 모니터링
   - v5(PIL+DDP 동기화 ~50%) → v6(cv2 파이프라인 + 락프리 DDP 70~80%) 개선(train_versions_changelog.md), V11-lite(67h)→V12(60h) 절감(RESULTS.md), mem_monitor.log(3,604개 실측 RAM 텔레메트리) 기반 생성
