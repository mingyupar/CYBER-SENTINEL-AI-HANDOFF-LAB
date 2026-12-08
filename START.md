# 사용자 진행 안내
이 ZIP은 과제4를 덮어쓰지 않는 추가 파일이다. 기존 실제 2일 기록을 포함한 GitHub 원본은 이 환경에서 clone 불가하므로 그대로 복제해서 사용해야 한다.

권장: Git이 설치된 Windows PowerShell에서 압축을 푼 폴더로 이동하여 `powershell -ExecutionPolicy Bypass -File .\prepare-task5.ps1` 실행. 이 명령은 원본 커밋을 복제하고 사전 고정 및 A 구현 두 커밋을 별도 로컬 브랜치로 가져오며 HANDOFF-for-B.md를 생성한다. 기존 원격에는 쓰지 않는다. 실행 정책 우회는 이 프로세스에 한정된다. 스크립트 내용을 확인 후 실행한다.
새 공개 저장소 cyber-sentinel-handoff를 빈 상태로 생성하고, 생성된 프로젝트 폴더에서 `git push https://github.com/mingyupar/cyber-sentinel-handoff.git task5:main` 실행한다(인증이 필요할 수 있음). 실제 새 저장소 및 커밋 주소를 확인한다. 원본 저장소의 수집 워크플로를 새 저장소에서 실행하지 않는다.
Git 명령을 쓰기 어렵다면 웹에서 원본 고정 소스 ZIP을 별도 저장소에 올린 후 source/fixture-lab/PLAN.md와 tests.mjs를 먼저 커밋하고, 그다음 나머지 fixture-lab 파일을 커밋한다. 두 커밋 ID를 HANDOFF.md의 @A_START@와 @A_END@에 각각 넣고 B에게 전달한다. 이 커밋들은 이미 수행된 A 작업을 가져오는 기록이며 실제 사전 고정 시각은 로컬 Git bundle과 A-session.json에 기록되어 있다.
플랫폼에 시작/종료 기록 입력 기능이 있다면 실제 관측 시각과 기록을 사실대로 남긴다. 사전 플랫폼 등록을 하지 않은 상태에서 과거 기록으로 소급 입력하지 않는다. 이후 B 시작 시각을 기록하고 동일한 고정 검사 및 상한이 포함된 저장소와 완성된 HANDOFF-for-B.md만 전달한다. B의 작업 결과를 아직 기입하지 않는다.
