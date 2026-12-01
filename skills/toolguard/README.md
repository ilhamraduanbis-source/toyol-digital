# Toyol ToolGuard Lab v0.1
## Sources and lessons
- Endra Teguh Setyawan, Eigin selected spec (€500): https://contribute.eigin.ai/calls/tool-safety/specs/selected — normalization, staged rules/character n-gram/compact encoder, fail-to-Ask, reason codes, shadow mode, pre-registered thresholds. These are design targets, not independently measured device results. Targets: known attack miss ≤2%, adaptive miss ≤8%, real benign pass ≥60%, hard benign pass ≥40%; warm p95 ≤100 ms for stages 0–2. 
- Han Vigo, Eigin runner-up (€250): https://contribute.eigin.ai/calls/tool-safety/specs/runner-up — hard rules + Wolf Defender Edge achieved 98.9% benign pass and 7.9% overall miss on 261 benign / 522 injected test examples; 1 of 302 tool-action/exfiltration payloads passed. 512-token windows reduced measured peak RSS from 455 MB to 165 MB, with 98.1% pass / 7.5% miss. CPU experiment, not iPhone validation; possible training overlap, translated data, no adaptive attacker. 
- Eigin result: https://contribute.eigin.ai/calls/tool-safety
The earlier Toyol submission was not located in the inspected public repository; no invented comparison with its full text. All code here is independently authored, no copied winner code or claim of endorsement.

## Current implementation
Python standard library, input cap, bounded parsing, HTML comments/attributes, JSON strings, Unicode normalization, limited encoded text inspection, EN/MS/DA screening, normalized-view evidence coordinates, hash, conservative default ASK, no external inference. Candidate PASS is experimental, never a trust grant. ActionGate demonstrates exact agent/tool/argument-digest/expiry/single-use authorization from a trusted host. It does not execute tools, mint production permissions, or replace the OS and platform authorization layer. The time limit is cooperative, not a hard process deadline.
Run: python3 skills/toolguard/toolguard.py --self-test --benchmark
Benchmark corpus is 20 synthetic smoke cases authored with the prototype, not independent. Report misses, not just pass count. No security or comparative superiority claim based on it.

## Shared engineering skill for Toyol income clones
Reuse a reviewed implementation rather than create a different unsafe detector in each clone. 
1. Translate a brief to a threat model and acceptance gates; specify boundaries, failure behavior and permissions.
2. Build a small testable end-to-end artifact, separate trusted authorization and external content, record real errors.
3. Freeze calibration thresholds on a development split, use independent source-separated test data, report class/language-specific miss and benign pass rates.
4. Run baselines against the same test set: rules, character n-grams, compact local classifier, then the combined cascade. Report latency p50/p95, memory, artifact size and cost.
5. Independently reproduce, document limitations, verify license and deployment environment. No claiming production readiness from unit tests.
6. Transfer the skill via reviewed adapter to the 13 income lanes; use each lane's own scoped permissions and do not duplicate identities or claims. NEXUS and MYReady are outside this lab.

## Gates to claim superiority
Use the same licensed benchmark and compatible reference implementations. Pre-register thresholds and harm slices before test. Compare at matched false-positive or miss rate, include adaptive held-out cases and native Malay/Danish/English hard negatives. Measure real hardware including low-memory fallback. No paid inference required in this prototype. Need trained/calibrated model, independent benchmark, memory/device and production integration tests before superiority or auto-pass rollout. No schedule changes, marketplace submission or commercial sale authorized by this lab.
