# Bearly There

A little braver. A little better. One day at a time.

Bearly There is a mobile app about taking small real-world steps with a bear companion and collecting those experiences in a honeycomb.

## Run the development preview

Use Node.js 24 LTS and npm from the repository root.

```sh
npm ci
npm start
```

Use Expo Go for SDK 58 on a phone on the same network and scan the terminal QR code. On a machine with a local emulator or simulator set up, use `npm run android` or `npm run ios`. The iOS simulator requires macOS. [Expo Go and development builds](https://docs.expo.dev/develop/development-builds/introduction/)

### Try the first challenge

1. On a fresh preview, tap **Get Started**, choose **Connect**, and select **Tiny Steps**.
2. On Today, tap **Make It Easier** and **Use this step**. Close and reopen the app, then open **Return to your step** to check that the solo practice step is still there.
3. Practice the question, then tap **I Did It!** on Today or inside the step. Add an optional reflection and open **View my honeycomb**. Tap the amber cell to see the practice step and your reflection.

On a separate check-in, **I tried** saves an attempt in Hive’s **List** view and earns one honey. **Skip today** ends that day's suggestion. Journey and pace changes apply to the next suggestion. An opened step stays available with its original journey.

On Today, check that the full bear scene and the two main actions are easy to see on your phone. In **Hive**, try **Comb** and **List**, then open the current journey to see the linked steps. In **You**, change the step size and check that it applies to the next suggestion. Repeat the walkthrough with larger text and Reduce Motion enabled.

### Review the seven-step journeys

1. Open **Journeys** and preview **Connect**, **Grow**, and **Explore**. Each map shows seven steps. Check that the activities feel manageable and build on each other.
2. Complete a step or its smaller version. Check that the journey marks that step complete and Hive adds one memory. Repeated practice can add more memories while a journey step counts once toward the seven.
3. Start a step, switch journeys, and return to Today. The opened step should still be there. On your next visit on a different day, Today offers a step for the newly selected journey. Switch back later to continue the earlier path.

Today starts with untried steps in order, revisits unfinished ones, and offers repeats after all seven are complete. Tiny Steps and time limits can bring up the smaller version automatically. All progress is saved on the device, including through days away.

### Browse the Hive

- Use **Comb** to open completed steps as cells. Use **List** to see completions and attempts with their dates. Tap an entry to reopen the exact challenge and any reflection you saved.
- Filter by journey in either view. Once you have more than seven matching entries, tap **Older** or **Newer** to move between pages. A link from a save confirmation opens the page containing that entry, even after a late check-in.
- Check that **Today** and **Hive** show the same honey total. Each saved completion or attempt earns one honey for its check-in. Reopening an entry leaves the total as it was.

### Review local saves

- Save a step and reflection, fully close the app, then reopen it and find the memory in **Hive**. The same save format is used across preview updates.
- Under **You**, open **Reset progress** and choose **Keep progress**. Check that the memory and honey balance are still there.
- If you have a test profile you’re ready to erase, open **Reset progress** again and choose **Erase progress**. The app should return to onboarding and stay there after a restart.

Bearly There reads and writes progress on the device. If loading fails, **Try again** attempts to read the existing save. If the app still can’t read that save, **Reset progress** lets you start over after confirming permanent deletion.

### Review the bear’s reactions

- Complete a step on **Today** or from its details. The bear gives a short cheer when the save succeeds. Open the memory in **Hive** and check that the cheer stays with the original save.
- Return after a full calendar day without a check-in. **Today** greets you and still lets you pick up a previous open step.
- Enable **Reduce Motion** in your phone’s accessibility settings, reopen the app, and finish a step on an available check-in. The bear shows the same celebration pose with no animation.

```sh
npm run lint
npm run typecheck
npm test -- --runInBand
npx expo export --platform all
```

GitHub Actions runs these checks and compiles an Android debug build and an unsigned iOS simulator build when app files change on `main`. [Mobile verification workflow](https://github.com/Thomas1255/bearly-there/actions/workflows/verify.yml)

The navigator lives in `src/app`. The shared layout and controls live in `src/components`, and cream, chocolate, and honey colors live in `src/theme/honey.ts`. The preview requires zero environment variables. Keep local environment files out of Git and use `EXPO_PUBLIC_` only for values safe to include in the app bundle. [Expo environment variables](https://docs.expo.dev/guides/environment-variables/)

## Visual design

The frontend follows the owner’s illustrated honey-and-woodland reference. The [design system](docs/DESIGN_SYSTEM.md#illustrated-honey-design) records the current palette, original artwork, and Reacticx controls. The [Window Seat wireframes](docs/design/FIRST_RUN.md) record the earlier prototype.

## Phase 0 review

The [product vision](docs/PRODUCT_VISION.md), [game design](docs/GAME_DESIGN.md), [stack evaluation](docs/ARCHITECTURE.md), and [roadmap](docs/ROADMAP.md) record the discovery work.

## Git checkpoints

The project keeps one commit per reviewable change. Verified checkpoints are pushed to the [Bearly There GitHub repository](https://github.com/Thomas1255/bearly-there). The [development instructions](AGENTS.md) describe when to make checkpoints and how to keep unrelated work out of them.

Use `git log --oneline` to find a checkpoint and `git show <commit>` to inspect it. To undo a shared change, `git revert <commit>` creates a new commit and preserves the original history.
