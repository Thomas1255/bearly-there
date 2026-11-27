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

1. On a fresh preview, choose **Connect**, continue with the five-minute default, then select **View challenge** on Today.
2. Choose **Make it smaller**, then **Use this step**. Close and reopen the app. Choose **Return to your step** and check that the solo practice step is still there.
3. Practice the question, then choose **I did it**. Add an optional reflection and open **View my honeycomb**. Tap the amber cell to see the practice step and your reflection.

On a separate check-in, **I tried** saves an attempt in the **List** view and earns the same one honey. **Skip today** ends that day's suggestion. Journey and pace changes apply to the next suggestion. The preview stores progress on the current device and offers one Grow and Explore sample alongside Connect.

On Today, check that the whole bear scene is visible in a landscape frame. After completing a step, Today shows the challenge title with **View memory**. **Settings** is below the Today content. In **Honeycomb**, tap **Comb** and **List** to try the Reacticx view switcher.

```sh
npm run lint
npm run typecheck
npm test -- --runInBand
npx expo export --platform all
```

GitHub Actions runs these checks and compiles an Android debug build and an unsigned iOS simulator build when app files change on `main`. [Mobile verification workflow](https://github.com/Thomas1255/bearly-there/actions/workflows/verify.yml)

The navigator lives in `src/app`. The shared page layout, navigation link, and Window Seat tokens live in `src/components` and `src/theme`. The preview requires zero environment variables. Keep local environment files out of Git and use `EXPO_PUBLIC_` only for values safe to include in the app bundle. [Expo environment variables](https://docs.expo.dev/guides/environment-variables/)

## Phase 1 design

Window Seat is the selected art direction. See the [design system](docs/DESIGN_SYSTEM.md#window-seat) and walk through the example challenge in the [first-run wireframes](docs/design/FIRST_RUN.md).

## Phase 0 review

The [product vision](docs/PRODUCT_VISION.md), [game design](docs/GAME_DESIGN.md), [stack evaluation](docs/ARCHITECTURE.md), and [roadmap](docs/ROADMAP.md) record the discovery work.

## Git checkpoints

The project keeps one commit per reviewable change. Verified checkpoints are pushed to the [Bearly There GitHub repository](https://github.com/Thomas1255/bearly-there). The [development instructions](AGENTS.md) describe when to make checkpoints and how to keep unrelated work out of them.

Use `git log --oneline` to find a checkpoint and `git show <commit>` to inspect it. To undo a shared change, `git revert <commit>` creates a new commit and preserves the original history.
