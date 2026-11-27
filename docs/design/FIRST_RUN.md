# First-run wireframes

Phase 1 interaction draft for [Window Seat](../DESIGN_SYSTEM.md#window-seat). The flow uses Connect as the first example, defaults to a gentle five-minute window, and offers a challenge preview before sign-in. The wireframes establish the reading order and control placement.

## 1. Choose a starting point

```text
+------------------------------------+   +------------------------------------+
| Bearly There                       |   | Back                               |
|                                    |   |                                    |
| [Small bear illustration]          |   | What feels doable today?           |
|                                    |   |                                    |
| Choose a journey                   |   | Comfort                            |
|                                    |   | (•) Start gently                   |
| ( ) Connect                        |   | ( ) Try a small stretch            |
|     Practice talking with people   |   |                                    |
| ( ) Grow                           |   | Time                               |
|     Try an everyday skill          |   | (•) Up to 5 minutes                |
| ( ) Explore                        |   | ( ) Up to 15 minutes               |
|     Try something different        |   |                                    |
|                                    |   | [ See my first challenge ]         |
| [ Continue ]                       |   |                                    |
+------------------------------------+   +------------------------------------+
```

The user selects a journey. The next screen starts with gentle and five minutes selected. They can continue with those defaults or change them. Use the same choices in Settings. Keep the welcome and onboarding separate from the main tabs until the first suggestion is ready.

Use a small window vignette on the journey screen. Render the journey names and descriptions as plum or dark ink on ivory. Leave room for text scaling and wrapped descriptions.

## 2. See the challenge and step away

```text
+------------------------------------+   +------------------------------------+
| Today                     Settings |   | Back                               |
|                                    |   |                                    |
| [Bear illustration]                |   | Ask one small question             |
| “We can start small.”              |   | Connect · 2–5 min                  |
|                                    |   |                                    |
| Connect · 2–5 min                  |   | Ask someone you know how their     |
| Ask one small question             |   | day is going.                      |
|                                    |   |                                    |
| [ View challenge ]                 |   | Why try it?                        |
|                                    |   | It’s a way to start talking.       |
|                                    |   |                                    |
|                                    |   | [ Make it smaller ]                |
|                                    |   | Try something else                 |
|                                    |   | Skip today                         |
|                                    |   |                                    |
|                                    |   | When you’re back                   |
| Today     Journeys     Honeycomb   |   | [ I did it ]     [ I tried ]       |
+------------------------------------+   +------------------------------------+
```

- **Make it smaller** previews “Practice the question on your own.” Confirming it updates the current suggestion. The title, context, and saved outcome reflect what the user chose.
- **Try something else** offers another suitable challenge in the same check-in. Keep the current one available until the replacement is chosen. If choices run out, keep the smaller step and skip available where applicable.
- **Skip today** returns to a quiet Today screen with “All good. Take the day at your pace.” The next day opens with a fresh suggestion.
- Opening details is enough to return later. Show “Finish a previous step” with its title on Today when the latest unfinished step is from a prior day. The new suggestion remains available.
- **I did it** and **I tried** are equally prominent. The first logged outcome opens **Keep your progress**, with **Sign in** and **Later**. Later keeps the outcome as a draft on this device and adds **Finish saving** on Today. If the save fails, keep the draft and show **Try again**. Show “Step saved” and award honey only after the save succeeds.

Today uses a short, rain-blue collage with the bear beside a window. Place the challenge underneath on ivory, with the “View challenge” action in plum. On the details screen, give the instruction the first reading position after the title and time.

## 3. See the result and revisit a memory

```text
+------------------------------------+   +------------------------------------+
| Step saved                         |   | Honeycomb                          |
|                                    |   |                                    |
| [Bear reaction]                    |   | [ Comb ]        [ List ]           |
| “You made a little room to talk.”  |   |                                    |
|                                    |   |            ⬡  ⬢                    |
| Honey earned · A new memory        |   |          ⬡  ⬡                      |
|                                    |   |                                    |
| [ Add a reflection ]               |   | Ask one small question             |
| View my honeycomb                  |   | Connect · Today                    |
|                                    |   |                                    |
| [ Done ]                           |   | [ View memory ]                    |
|                                    |   |                                    |
|                                    |   | Today     Journeys     Honeycomb   |
+------------------------------------+   +------------------------------------+
```

The outcome screen offers **Done** immediately. Reflection opens a small form with a private prompt, **Save reflection**, and **Cancel**. An attempt uses “You gave it a try,” shows the same honey reward, and offers **View activity** to open the List view. A list row identifies the challenge, journey, date, and whether it was completed or attempted. A cell or list row opens the same memory detail. For an empty history, use “Your experiences will appear here” with a return link to Today.

Keep the bear’s reaction to a small portrait. In the comb, give the selected amber or rain-blue cell a plum outline and place its memory summary on the ivory surface below.

## Screen structure

| Screen | Main content and navigation |
| --- | --- |
| Today | Bear, current suggestion, challenge entry point, and a short link to the most recent experience when available. |
| Journeys | Connect, Grow, and Explore as three distinct choices. A journey detail shows its purpose, available path, and where the user left off. **Choose this journey** updates future suggestions. |
| Honeycomb | A spatial view of completed experiences and a chronological List view of attempts and completions. From either, open the dated memory and its private reflection if present. |
| Settings | Open from Today through a labeled settings control. Group journey and challenge preferences, accessibility, privacy, account, and the single MVP cosmetic under labeled rows. |

Today, Journeys, and Honeycomb are the three persistent tabs. Push challenge details, journey details, and memory details onto the stack for their parent tab so Back restores the previous place. Onboarding and sign-in have a clear return path to the current challenge.
