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
| 6. Backend and persistence | Add authentication, migrations, Row Level Security, idempotent rewards, and synced progress. Verify two-device behavior, local dates, account deletion, and account isolation. |
| 7. Bear companion | Introduce approved bear art and reviewed dialogue. Test celebration, welcome-back behavior, the single MVP cosmetic, and reduced motion. |
| 8. Personalization | Refine preference controls and selection based on pilot feedback. Consider reminders and broader personalization after the MVP validates the basic loop. |
| 9. Pilot and polish | Test the full app on both platforms, including varied screen sizes, accessibility settings, missed days, interruptions, and reconnecting. Evaluate whether testers find the real-world steps useful. |
| 10. Release preparation | Review end-to-end privacy behavior, production builds, store materials, and release documentation. |

The proposed change to the original sequence is to put the smallest useful honeycomb reveal into Phase 3. A local prototype can demonstrate whether the full loop feels worth returning to before we build reward infrastructure. Durable reward state still belongs in the rewards and backend phases.

## Phase 1 review

Choose a direction from the [three Phase 1 concepts](DESIGN_SYSTEM.md) and review the [first-run wireframes](design/FIRST_RUN.md). The selected art direction and feedback on the flow will inform the final Phase 1 design decisions.

## Phase 2 pending approval

Once the design direction is confirmed and Phase 2 is approved, verify the recommended Expo dependency set on both platforms, establish the project structure and design token foundation, and verify navigation and testing with a small native build.
