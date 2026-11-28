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

On a separate check-in, **I tried** saves an attempt in the **List** view and earns the same one honey. **Skip today** ends that day's suggestion. Journey and pace changes apply to the next suggestion. The preview stores progress on the current device and offers one Grow and Explore sample alongside Connect.

On Today, check that the full bear scene and the two main actions are easy to see on your phone. In **Hive**, try **Comb** and **List**, then open the current journey to see the linked steps. In **You**, change the step size and check that it applies to the next suggestion. Repeat the walkthrough with larger text and Reduce Motion enabled.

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
