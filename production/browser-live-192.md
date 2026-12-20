# Avatar Studio browser patch live and verified

CE-CHANGE-20261220-192 · 20 December 2026 · 6a737f8ebd2933b96d81cb783a3b2bee92955785

All 303 cases passed on PR 63 and on the merged game, with no skipped cases. The served manifest and all 450 assets matched. Five Studio checks, twelve entry and camera checks, three Places layouts and three EST video and Chapel visits passed live.

## What changed

The Places menu wraps the teacher sample-data warning. The loaded link fits at 1280, 854 and 390 pixels. The only shipped game files changed are header-controls.css and the release manifest. The test suite now follows the current Studio, Chapel and Night Markets journeys. Camera, wardrobe, rewards, learning content, access and backend logic remain unchanged.

## Verification history

PR 63 retained the zero-skip gate. Run 50605350052 exposed a phone-only skip. The phone joystick now runs in Chromium with touch enabled and visits twice. Run 50608077795 exposed two checks reading the town label while the Chapel was loading. Both now require the rendered Chapel frame before checking the original label.

The first attempt of run 50610844338 recorded one phone EST autoplay stall. The entire affected group and aggregate passed on the same revision, with the original playback assertion. Twelve local EST repetitions and the three live visits also passed. A single stall may still warrant monitoring. No test exclusion or change to autoplay policy. Early live probes measured the trigger instead of the panel or clicked during loading. The final checks waited for startup and measured the open destination panel.

## Scope and recovery

Git tree 308ca7fec03f36223a1c65046991756d8b422156 was identical on the tested PR and main. Keep reviews 189, 190 and 191 immutable. Use the verified merge as the new baseline and retain 7c55851 as the preceding reference. Any future rollback requires a reviewed change. This is a technical release only. The Studio account cases used fictional data. No permission for real school processing, real sign-in, physical device or learning-effect acceptance is inferred. DET and CEWA requirements remain active. Tania will trigger the waiting work separately. Preserve the current game and both sector requirements.

## Evidence

https://emmanuel-ict-support.github.io/GTCEM-Career-Empire/playable-3d/

https://github.com/Emmanuel-ICT-Support/GTCEM-Career-Empire/pull/63

https://github.com/Emmanuel-ICT-Support/GTCEM-Career-Empire/actions/runs/50610844338

https://github.com/Emmanuel-ICT-Support/GTCEM-Career-Empire/actions/runs/50615142999

https://github.com/Emmanuel-ICT-Support/GTCEM-Career-Empire/actions/runs/50615142096
