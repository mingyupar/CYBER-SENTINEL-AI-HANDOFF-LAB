# CYBER SENTINEL — KOREA CYBER DEFENSE v2

## 실행
index.html은 CSS/JS 포함 단일 파일입니다. 첫 화면에는 공식 국내 과거 통계와 사건 조사 기록이 표시됩니다. 인터넷 없이도 과거 데이터와 합성 테스트를 확인할 수 있습니다. 실제 KEV 조회에는 인터넷이 필요합니다.

## 데이터 구분
- KOREA COMMAND: 2026.07.30 과기정통부·KISA 상반기 보고(https://eiec.kdi.re.kr/policy/materialView.do?num=284894), 유형별 보조 보도(화면 링크), 정부 SKT 및 KT/LGU+ 조사 발표(화면 링크). 과거 신고 통계와 사건 요약이며 실시간 공격 로그가 아닙니다. 기타 = 1236-487-373. 국내 지도는 상징적 도형입니다.
- LIVE KEV: CISA 공식 GitHub 미러(https://github.com/cisagov/kev-data)의 count, dateReleased, vulnerabilities. 목록의 전체 등록 취약점 수를 추적합니다. 공격 건수가 아니며 갱신이 없으면 변화가 0일 수 있습니다. 조회 시각과 발표 시각은 구분합니다.
- TEST LAB: 자체 합성 테스트. 공식 fixture 원본 검증을 대체하지 않습니다.

## GitHub Pages
ZIP 내부 파일과 숨김 폴더 .github를 모두 공개 저장소 루트에 업로드한 뒤 Settings > Pages에서 main / root 배포를 설정합니다. Actions > Collect actual KEV record > Run workflow로 실제 정상값을 저장합니다. 서로 다른 실제 KST 날짜에 실행합니다. 공개 URL에서 DAILY RECORDS를 검사하고 과제 플랫폼의 일별 영수증을 별도로 기록합니다. 자동 조회로 브라우저에도 저장되지만 다른 기기에서 확인할 기록은 GitHub Actions를 통해 data/records.json에 보존하세요. 합성 데이터를 제출 기록으로 사용하지 않습니다.

## 검증 범위
Chromium의 콘텐츠 렌더링, 모의 KEV 응답, 사건 전환, 자체 합성 테스트 확인. 실제 네트워크 연결 및 공식 fixture 원본 해시 대조, 이틀간 실제 기록과 공개 배포는 미검증. 개발 환경에서 외부 다운로드 DNS 제한이 있었음.

## v2.1
쿠팡 개인정보위 최종 조사(2026-06-11) 추가. LIVE KEV 중앙 코어 클릭 시 전체/랜섬웨어 확인/최근 7일 목록 필터 전환, 스캔 정지 및 상세 목록 이동. 실제 공격 위치를 표시하지 않음.

## v2.2
- 공식 원본에서 웹으로 확인한 카탈로그 건수와 4개 항목을 참고 자료로 분리 표시. 실제 수집 기록이 아님.
- GitHub 공식 미러 연결 오류 또는 5xx 시 CISA 공식 사이트로 재시도.
- 공개 기록은 Actions의 수동 Collect actual KEV record 워크플로로 보존. 실제 날짜 영수증은 플랫폼에서 별도 확보.
