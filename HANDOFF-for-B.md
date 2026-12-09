# T05 AI A → AI B 인수인계 (1페이지 핵심)
1. **목표** — 공식 T04 fixture 패키지를 검증하고 9종 원본 입력을 자동 재생하여 각 상태·오류·행 수·변화량을 공개 결과 화면에 표시한다. 기존 CYBER SENTINEL을 보존한다. 공통 최초 요청, 검사 10개, 상한은 `source/fixture-lab/PLAN.md` 참조.
2. **현재 상태** — A는 `engine.mjs`의 정상 데이터 upsert·차이 계산·SHA-256 검증과 `verify-official.mjs`의 공식 해시 17개 대조를 구현했다. 기존 프로젝트 기준 커밋은 `022875121f0f97c9f6c6d1c72d16b2343402b5ee`. GitHub 기준 복제본: `28df5464582b1433571cb7051216fcd1cad89f80`; A 결과 업로드/B 시작 소스: `43ce6bed8b7ddcf42ef0227d2de1241a84e51d0b`. 저장소: https://github.com/mingyupar/CYBER-SENTINEL-AI-HANDOFF-LAB/tree/43ce6bed8b7ddcf42ef0227d2de1241a84e51d0b . 두 GitHub 커밋은 A 로컬 개발 이후의 이전 기록이며 실제 사전 고정 및 A 작업 버전은 아래 로컬 기록을 기준으로 한다. A 단독 로컬 구현 스냅샷은 아래 부록 참조.
3. **실행 명령** — Node.js 22; 저장소 루트에서 `node --test source/fixture-lab/tests.mjs` (별도 npm 설치 없음). 공식 ZIP을 내려받아 압축 해제하고 `node source/fixture-lab/verify-official.mjs "<압축 해제한 패키지 루트>"`. 공식 ZIP URL: https://aleph-omega.vercel.app/assets/studio-task-assets/t04-real-information-board/t04-real-information-board-public-v1.zip . 현재 A는 ZIP 자체를 내려받지 못했다.
4. **통과 검사** — T01, T02, T03, T10 (4/10). 새 임시 디렉터리에서도 같은 결과. `A-test-result.txt`, `A-reproduce-result.txt` 참조. T10은 분리된 객체에 대한 단위 검사이며 브라우저 저장소 통합 검증은 아직 아니다.
5. **남은 문제** — `engine.mjs`의 오류 분기가 아직 기존 상태를 그대로 반환하므로 T04~T09 실패. 원본 fixture JSON 파싱 및 실제 재생 UI 미구현. 원본 바이트 검증도 미실행(네트워크 제한). 첫 실패 T04: stale/timeout 및 마지막 105, 행 1이 기대값이나 현재 fresh/none.
6. **다음 작업** — B는 먼저 동일 검사 10개를 실행해 4/10을 재현한다. 오류 입력을 stale/해당 error_code로 처리하고 마지막 정상값/행을 보존한다. 회복 후 fresh/none, 다음 날짜 1행 추가를 확인한다. 공식 ZIP 실제 바이트의 17개 해시가 모두 일치할 때에만 원본 JSON을 파싱하여 9종을 공식 순서대로 재생한다(정상→5개 실패 각각 초기화→복구). 원본 필드 구조를 직접 확인하고 매핑하며 테스트용 상수로 원본을 대체하지 않는다. 별도 `source/fixture-lab/index.html`과 블라인드 비교 보고서를 공개한다. 실제 원본 실행 결과, B 시작/종료 시각·요청 수·FAIL 포함 실행 회차·최종 통과 수·고정 커밋을 기록한다. 인수인계 누락은 없으면 없음, 있으면 수정 전후를 남긴다. A/B 비교는 모델명 없이 작성하며 재작업량은 직접 입력하지 않는다.
7. **변경 금지 범위** — 기존 `index.html`, `data/records.json`, 수집 코드/워크플로, 과제4 디자인·실제 자료, `source/fixture-lab/PLAN.md`, `source/fixture-lab/tests.mjs`의 ID·입력·기대값 변경/삭제 금지. SHA-256 고정값 임의 변경 금지. 합성 재생은 실제 기록이나 브라우저 실제 데이터 저장 키를 수정하지 않는다. 이전 대화 전문을 요청하지 않는다. 상한 각각 60분·사용자 요청 15회.

---
부록: 원본 계약 https://aleph-omega.vercel.app/assets/studio-task-assets/t04-real-information-board/public-contract.json ; 공식 해시 목록 https://aleph-omega.vercel.app/assets/studio-task-assets/t04-real-information-board/asset-manifest.json . A 로컬 스냅샷은 과제4 전체 저장소가 아닌 신규 모듈만의 Git 기록이다. 원격 업로드는 사후 이전이며 플랫폼 사전 등록의 증거가 아니다. A-local-history.bundle 및 A-session.json을 보존한다. B는 위 고정 소스를 기준으로 작업하고 실제 시작/종료 기록을 남긴다.

- 로컬 사전 고정: `67f297c8d899e22d302d959eb0a1d395bc5d63ce`
- 로컬 A 구현: `785a165cca4a2278b64839d8c71fc2fa3232f3d2`
- 고정 검사 SHA-256: `668cf93fe41f3a332488ed6ba641f3e0f091b31eb4114060ae75d84bde048f27`
