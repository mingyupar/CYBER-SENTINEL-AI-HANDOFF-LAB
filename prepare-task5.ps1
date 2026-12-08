$ErrorActionPreference = 'Stop'
function GitRun { & git @args; if($LASTEXITCODE -ne 0){ throw 'Git command failed; stop and inspect output.' } }
$delivery = $PSScriptRoot
$target = Join-Path (Split-Path $delivery -Parent) 'cyber-sentinel-handoff'
if(Test-Path $target){throw 'Target folder already exists. Do not overwrite it.'}
GitRun clone https://github.com/mingyupar/cyber-sentinel.git $target
Push-Location $target
try {
  GitRun checkout -b task5 022875121f0f97c9f6c6d1c72d16b2343402b5ee
  New-Item -ItemType Directory -Path fixture-lab | Out-Null
  Copy-Item "$delivery/source/fixture-lab/PLAN.md","$delivery/source/fixture-lab/tests.mjs" fixture-lab
  GitRun add fixture-lab
  GitRun -c user.name='T05 project' -c user.email='t05@example.invalid' commit -m 'T05 freeze plan and ten checks (import A evidence)'
  $start = (& git rev-parse HEAD).Trim()
  Copy-Item "$delivery/source/fixture-lab/*" fixture-lab
  GitRun add fixture-lab
  GitRun -c user.name='T05 project' -c user.email='t05@example.invalid' commit -m 'T05 import A implementation and observed test results'
  $end = (& git rev-parse HEAD).Trim()
  $handoff = (Get-Content "$delivery/HANDOFF.md" -Raw -Encoding UTF8).Replace('@A_START@',$start).Replace('@A_END@',$end)
  $handoff | Set-Content "$delivery/HANDOFF-for-B.md" -Encoding UTF8
  Write-Host "A start: $start`nA end / B start: $end`nExisting task4 files unchanged; verify via git diff 022875121f0f97c9f6c6d1c72d16b2343402b5ee HEAD --stat"
  Write-Host 'No remote push performed. Create a separate public repository, then push task5:main there.'
} finally {Pop-Location}
