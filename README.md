[![Competition](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078.svg)](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)
[![Rank](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/muhamadyusufseptian6-lab/makefun-u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)
[![Reward](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/muhamadyusufseptian6-lab/makefun-u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)

# Wi-Fi Password Punchline Sprint

A small deterministic program that writes exactly one line to
`/output/entry.txt`: a one-line joke about Wi-Fi passwords, 136 characters,
inside the kit gate of 1–140 characters.

> The meter called my password weak, so I added 3 symbols, 2 capitals and a
> year, and now the meter is happy and the router demands my ID.

The joke turns on the password-strength meter: the owner does everything the
meter asks, the meter is finally happy, and the router still treats its own
owner as the intruder. Three beats (judged weak, over-compliance, the router
demands ID), two small numbers, one named artifact (the meter).

Run it with:

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

`main.ts` reads `MAKEFUN_OUTPUT_DIR` and writes `entry.txt` there (UTF-8,
one line). Standard library only, deterministic: every run writes the same
bytes.

---
Built with make.fun — referral code `515temp1`
