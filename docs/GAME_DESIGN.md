# Bearly There game design

Phase 0 proposal for the challenge loop, progression, and MVP.

## The daily loop

1. The bear presents one suggestion with its purpose, time, and setting. The user can read it, choose an easier version, swap, or skip. Offer a different suggestion within the same check-in when the user swaps.
2. The user tries the step in real life. Opening the details keeps that assignment available to revisit, with no separate start action.
3. On return, the user records **Completed** or **Attempted**. Keep the latest opened, unfinished assignment available to log after midnight while offering a fresh suggestion for the new day. A skipped or expired suggestion leaves progress intact.
4. The bear acknowledges the effort. The user sees the reward and can add one short private reflection, such as “What felt easier than you expected?” End the flow with a clear exit.

For example, Connect might suggest asking someone you already know a low-pressure question. An easier option is to write or say the question to yourself. Completing that alternative records the practice the user actually chose. An attempt can be meaningful even when the conversation is cut short.

## Challenge content and selection

Give every curated challenge a versioned ID, title, journey, path, skill objective, steps, plain-language purpose, time range, comfort level, and a clear description of what counts as complete. Add context tags for indoor or outdoor, solo or social, cost, equipment, accessibility requirements, and repeatability. Include an easier version that practices the same skill and a reflection prompt where it helps.

Start with one journey, a comfort preference, and a time budget. Filter suggestions by explicit limits and required context. Within that set, favor the active path and vary the steps the user sees. When no candidate fits, offer a free practice step that fits the user’s stated constraints, or a choice to skip. A skip can reflect timing, access, or interest. Offer optional feedback such as “too much today” and let the user choose whether that affects future difficulty. Keep each selected challenge stable through the check-in, and record the version and alternative for future recall.

## Progress over weeks and months

- **Skills.** Make each path a sequence of related experiences with choices at each step. For a conversation path, a user can progress through rehearsing a question, asking it of someone familiar, and trying a follow-up. They can repeat useful practice, pause, or switch journeys and pick up where they left off.
- **Honey.** Award the same small amount once per daily assignment for an honest attempt or completion. Limit its use to cosmetic purchases. Test a single accessory with the MVP so the reward has a clear purpose.
- **Honeycomb.** Add one cell for each completed experience. Opening it should show what the user did, when, and any saved reflection. Make attempts visible in the private history. Keep journey differences readable through labels or shapes as well as color, and provide an accessible list view of the experiences.
- **Bear.** Use short, warm responses to greet users and acknowledge what they tried. Let the bear recognize a meaningful step or help users choose a smaller one. Give returning users a fresh suggestion and easy access to the experiences they remember. Their past cells and progress remain available.

## MVP scope

Build a thin version of the full loop on iOS and Android. Include brief onboarding, a challenge preview before sign-in, three journeys with one short path each, and roughly 6–8 curated challenges per path with lightweight alternatives. Keep selection based on preferences and simple rules. Support easier options, swaps, skips, attempts, completions, and optional short private reflections. Include a basic illustrated bear, honey with one cosmetic, a tappable honeycomb and accessible history, account sign-in, synced progress, and essential settings for preferences, privacy, and accessibility.

Defer saved-for-later queues, a dedicated journal, additional paths, expanded cosmetics, advanced animations, reminders, social features, and monetization. Design without public progress rankings, streak penalties, invasive completion proof, or generated challenges.

In a small opted-in pilot, ask users to take a challenge, step away, and return to log it. Check whether they can state the next step and find a smaller option without help. In a later session, see whether they can find an earlier experience and pick another step after taking time away. Ask whether the experience felt useful and manageable.
