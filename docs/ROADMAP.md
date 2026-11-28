# Bearly There development roadmap

Each phase ends with a review and a Git checkpoint. The product owner approves the direction before the next phase begins. The work below is proposed.

| Phase | Outcome and review |
| --- | --- |
| 0. Product discovery | Review the target audience, challenge loop, reward model, MVP boundaries, and technical trade-offs. Agree on the initial pilot audience and user flow. |
| 1. Art direction and design | Compare distinct visual directions and bear personalities. Review a low-fidelity first-run flow, navigation, draft tokens, and honeycomb sketches with accessibility in mind. |
| 2. Technical foundation | Confirm compatible stable dependencies, initialize the selected app stack, and verify clean install, type checks, tests, and native builds on iOS and Android. |
| 3. Core prototype | Use curated local fixtures to walk through onboarding, one Connect challenge, returning after the challenge, and a simple honeycomb reveal. Invite feedback on whether the step is clear and feels achievable before expanding the library. |
| 4. Challenges and journeys | Implement the remaining paths, reviewed challenge content, and the selection and outcome rules. Exercise easier options, swaps, skips, late returns, and journey switching. |
| 5. Rewards and honeycomb | Build honey earning and a usable private history with tappable cells and an accessible list. Test repeat actions and confirm that each memory stays linked to the right challenge. |
| 6. Local persistence and recovery | Verify local data across upgrades and restarts. Add confirmed reset and document on-device storage. Accounts and cloud sync can be reviewed after the MVP. |
| 7. Bear companion | Refine the bear’s expressions and motion. Test celebration, welcome-back behavior, and reduced motion. |
| 8. Personalization | Refine preference controls and selection based on pilot feedback. Consider reminders and broader personalization after the MVP validates the basic loop. |
| 9. Pilot and polish | Test the full app on both platforms, including varied screen sizes, accessibility settings, missed days, interruptions, and reconnecting. Evaluate whether testers find the real-world steps useful. |
| 10. Release preparation | Review end-to-end privacy behavior, production builds, store materials, and release documentation. |

The proposed change to the original sequence is to put the smallest useful honeycomb reveal into Phase 3. A local prototype can demonstrate whether the full loop feels worth returning to before we expand the reward and persistence work.

## Phase 1 decision

The product owner selected [Window Seat](DESIGN_SYSTEM.md#window-seat). The [first-run wireframes](design/FIRST_RUN.md) use that direction for the companion, challenge surfaces, and honeycomb.

## Phase 2 technical foundation

The development preview establishes the Expo project, Window Seat tokens, and the Today, Journeys, Honeycomb, and Settings routes. The [preview instructions](../README.md#run-the-development-preview) show how to open it and check navigation.

Verification passed for a clean npm install, lint, TypeScript, three navigation tests, and Expo bundle export for both platforms. The local development server also served Expo Go manifests and bundles for Android and iOS. GitHub compiled the Android debug build and the unsigned iOS simulator build. Physical-device launch and accessibility checks remain pending. [Phase 2 verification run](https://github.com/Thomas1255/bearly-there/actions/runs/46066802672)

## Phase 3 core prototype

The Window Seat preview shows the welcome, starting preferences, one curated suggestion, a smaller option, three outcome paths, and the first honeycomb memory. It saves the current step and progress on the device. Connect is the main review path with one starter sample each for Grow and Explore. [Manual walkthrough](../README.md#try-the-first-challenge)

During review, check how quickly you can tell what to do, how easy it is to choose a smaller step, and whether revisiting the memory feels worthwhile.

The Phase 3 baseline passed GitHub’s tests, bundle exports, Android debug build, and iOS simulator build. The Today layout follow-up passed lint, type checking, 10 tests, and both local bundle exports. The revised screen still needs a visual check on a phone. [Phase 3 baseline verification](https://github.com/Thomas1255/bearly-there/actions/runs/46072170193)

The illustrated redesign follows the owner’s new reference. It adds the sunrise cover, the three pace presets, Today’s completion shortcut, the tappable Hive, journey paths, and You tab. It uses the existing saved progress and the existing one-honey reward per attempt or completion. Seven-cell progress counts saved completions. The full progressive challenge library is Phase 4 work. [Redesigned preview walkthrough](../README.md#try-the-first-challenge)

The redesign passed a clean dependency install, lint, type checking, 11 automated tests, and iOS and Android bundle exports. The tests cover the new navigation and completion shortcut as well as reopening a saved easier step. Review the visuals on a phone in Expo Go, including the Today actions on a small screen and the Hive at larger text sizes.

## Phase 4 challenges and journeys

Connect, Grow, and Explore each have seven curated steps and a solo alternative for every step. Today offers untried steps first, returns to unfinished ones, and adapts the suggestion to the chosen comfort and time. Completion of either version counts toward the same step, and each saved memory retains the exact activity. Existing check-ins load under the same IDs and format. The earlier practice question, which was shared across two suggestions, now counts toward the question step.

Lint, TypeScript, 15 automated tests, and Android and iOS bundle exports passed. The tests walk through all seven steps at each pace and exercise late returns, switching, and existing save data.

Review all three maps and the tone of the challenges on a phone before the next phase. The [preview walkthrough](../README.md#review-the-seven-step-journeys) covers smaller steps, switching, and returning on a later day.

## Phase 5 rewards and Hive

Comb and List show seven entries per page, with controls to browse older and newer entries and filter by journey. Comb shows completed steps, while List includes attempts as well. Links from the result screen open the page containing the saved date. Each day has one saved outcome and earns one honey for a completion or an attempt. Today and Hive calculate the balance from those saved outcomes, which keeps rewards consistent across restarts and repeat practice.

Lint, TypeScript, 17 automated tests, and Android and iOS bundle exports passed. The tests open an older memory from its result screen, distinguish repeated challenges by date, and verify that filtering leaves the honey total intact.

Review both Hive views on a phone and check how easy it is to find a dated memory. The [Hive walkthrough](../README.md#browse-the-hive) covers paging, filtering, and the reward total.

## Phase 6 local persistence and recovery

Settings explains which progress is saved on the device and offers a confirmed reset. Reset erases only Bearly There’s save and returns to onboarding after storage reports success. The app can retry a temporary read failure and leaves an unreadable save in place until the user confirms a reset. It continues to read the original local save format.

Lint, TypeScript, 20 automated tests, and Android and iOS bundle exports passed. Tests cover temporary read failure, an earlier save with a reflection, canceling a reset, and restarting after a successful reset. The on-device confirmation dialog remains for phone review.

Review the cancel and confirm paths on a disposable profile. [Local save walkthrough](../README.md#review-local-saves)

## Phase 7 bear companion

Today pairs the waving bear with a short greeting after a full calendar day without a check-in. An unfinished step remains available with a simple invitation to return to it. The bear has a new raised-paw pose that animates briefly after a completion is saved, with a static pose when Reduce Motion is enabled. Revisiting a saved result keeps the pose still. Attempts receive an acknowledgment and keep their honey reward.

Lint, TypeScript, 22 automated tests, and iOS and Android bundle exports passed. Tests cover both completion paths, opening an older result, the return greeting, and suppressing the cheer animation with Reduce Motion.

Check the greeting and celebration timing on a phone. [Bear reactions walkthrough](../README.md#review-the-bears-reactions)

## Phase 8 pending approval

Review how the step-size presets are explained and applied, then refine them using pilot feedback. Review reminders as an optional feature.
