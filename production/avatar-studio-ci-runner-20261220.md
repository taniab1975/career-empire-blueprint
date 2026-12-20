# Avatar Studio CI runner compatibility repair

20 December 2026 · CE-CHANGE-20261220-186. Discussion CE-DISCUSSION-cede097f-e1f2-49f0-a584-7c7544c13fed.

The earned Studio game78c40b5 is live: all450 served identities,5native Studio and12entry/camera cases pass. Source/unit/coverage hosted checks pass. Broader hosted browser CI remains separate.

Two jobs in CI50580454745 failed before browser tests:156072623672 and156072623677 report “Playwright does not support chromium on ubuntu26.04-x64”. This is an observed runner/browser installation incompatibility, not a passing software test or a game behavior verdict. Previous864cccCI did not run these jobs (skipped after its earlier failure), so no identical-execution baseline claim is made.

The release owner already staged exactly two changes: software-fixture and software-compatibility use ubuntu-24.04 instead of ubuntu-latest. The isolated release copy exactly matches the owner staged blob; the owner index is untouched. The installed locked Playwright1.60.0 includes ubuntu24.04-x64 support.14existing focused-workflow/shard policy tests pass before and after. Commands, assertions, retries, timeouts, permissions, failure handling and all other jobs are byte-for-byte retained. No browser/GPU fallback, skipped case, threshold or guard change is introduced.

Exact path .github/workflows/ci.yml · 100644:f156c32fb57519f5bcad8e9521b7c7ed2840b217

This product change is CI-only. No runtime source/asset, learner processing, provider, institutional permission or server setting changes. Current DET/CEWA technical applicability is independently reviewed: no new school-information flow or school-use permission; all existing real-school/CIO/backend requirements remain unverified and unchanged. This evidence is scoped non-applicability of a runtime/security-data change, not certification of the service.

Publish and verify this exact review before a genuine one-file receipt, normal guarded commit/push and hosted CI recheck. Keep the deployed Studio/camera and every source/learning safeguard.

    diff --git a/.github/workflows/ci.yml b/.github/workflows/ci.yml
    index bba0efc..f156c32 100644
    --- a/.github/workflows/ci.yml
    +++ b/.github/workflows/ci.yml
    @@ -158,7 +158,7 @@ jobs:
         name: Primary software-only Stats case
         needs: checks
         if: ${{ !inputs.focused }}
    -    runs-on: ubuntu-latest
    +    runs-on: ubuntu-24.04
         steps:
           - uses: actions/checkout@v4
           - uses: actions/setup-node@v4
    @@ -183,7 +183,7 @@ jobs:
       software-compatibility:
         name: Software startup compatibility (waiting time measured separately)
         needs: checks
    -    runs-on: ubuntu-latest
    +    runs-on: ubuntu-24.04
         timeout-minutes: 10
         steps:
           - uses: actions/checkout@v4
    
