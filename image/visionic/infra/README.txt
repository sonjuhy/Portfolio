Visionic Studio 인프라 이미지 폴더 (public/image/visionic/infra/)

1. cli_tmux.png — visionic run CLI & tmux 비동기 학습 실행 화면
   - visionic run CLI 옵션(--gpus 2, --mixed-precision bf16, --nexus)과 tmux 세션(vsx-lkrep-v12-019e94) 및 V12 실제 에폭 로그 기반 렌더
   - 직접 터미널 캡처 원할 시 capture_kit/2_run_cli_tmux_demo.py 실행

2. slack_alert.png — Slack 실시간 알림 봇 수신 화면
   - 실제 nexus/notifier/payloads.py Block Kit 빌더로 생성한 lkrep-v12 라이프사이클 알림(run_started, gpu_util_high, loss_spike, run_finished)
   - 본인 Slack 채널에서 직접 캡처 원할 시 capture_kit/3_send_slack_test.py 실행

3. monitoring_log.png — FastAPI / DuckDB 로그 모니터링 화면
   - Visionic Studio FastAPI + DuckDB + React ECharts 대시보드를 실제 state.db / metric.duckdb 데이터로 로컬 실행 후 캡처
   - 직접 띄워 다른 탭(Projects, Policy 등) 캡처 원할 시 capture_kit/4_launch_monitoring_dashboard.py 실행
