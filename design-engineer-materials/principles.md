# Principles

Source prefixes R, P, LP, DS, MB: see index.md. Fifteen, merged.

1. Close every loop: acknowledgement within 100 ms and a named outcome state. Reason: open loops cause duplicate submits; silent failure is worst. | R/feedback-loop.md; R/doherty-threshold.md; P/feedback/celebrate-actions.md
2. Change state, not position: dim instead of hide, update in place, stable locations, move only the row that changed. Reason: spatial memory; the eye tracks one moving target. | P/navigation/menu-dim-never-hide.md; P/data-display/animate-single-row-on-reorder.md; R/method-of-loci.md
3. One focal element per surface, stable across visits. Reason: overused contrast gets filtered, even for critical messages. | R/contrast.md; R/selective-attention.md; R/banner-blindness.md
4. Never one channel: colour needs icon or text, affordance needs more than hover, haptics never alone. Reason: colour-blind, touch and assistive users miss it. | R/color-blind-safe-encoding.md; R/affordance.md; MB/animate-expo-motion.md
5. Peer sets of about 4-7, via grouping, defaults and recognition. Reason: capacity falls steeply and choice time rises with set size. | R/millers-law.md; R/hicks-law.md; R/recognition-over-recall.md
6. Decide whether to animate before how: gate by frequency, name the purpose in one word. Reason: the frequent user pays for every animation. | MB/animate-expo-motion.md
7. Finger moved it: spring with velocity handoff; otherwise ease-out, never ease-in; interruptions retarget from the current value. Reason: timing restarts from zero, springs carry velocity. | MB/animate-expo-motion.md; DS/faux-ui-craft.md
8. Animate only transform and opacity. Reason: layout properties re-run layout every frame for the node and siblings. | MB/animate-expo-motion.md
9. Feedback on press-in, commit on press-out; destructive only at gesture end. Reason: waiting for release reads as latency. | MB/animate-expo-motion.md; DS/rauno-interaction-design.md
10. Matching end frames prove nothing: watch the unchanged neighbour. Reason: faults live in the frames between. | DS/faux-ui-craft.md
11. Undo and preview over repeated confirms. Reason: autopilot defeats identical dialogs. | R/autopilot-slip-recovery.md; R/feedforward.md
12. Classify the situation before the treatment (empty-state kind, error type, audience). Reason: the wrong treatment patronises or dead-ends. | P/empty-states/actionable-empty-state.md; P/errors/plain-language-error-recovery.md
13. Failure and stress are central: blame the system, give recovery, strip decoration on hard tasks. Reason: bad memories outlast good; stress lowers the breakdown point. | R/negativity-bias.md; R/arousal-task-difficulty-match.md
14. Honest signals only, and asks after value. Reason: fabricated progress or counts invert into distrust; unframed asks trigger reactance. | R/labor-illusion.md; R/reward-proportionality.md; P/feedback/user-driven-permission-prompt.md
15. Observe behaviour on the slowest real device; ask "what is this, what does it do", never "was it clear?". Reason: emulators, self-report and team consensus flatter. | MB/web-phone-testing.md; LP/element-comprehension-test.md; R/false-consensus-effect.md
