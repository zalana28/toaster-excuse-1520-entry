[![make.fun · u-zbgdsb-the-funniest-one-line-excuse-your-toaster-43c50076](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-toaster-43c50076.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-toaster-43c50076?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-toaster-43c50076)
[![rank](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-toaster-43c50076/zalana28/toaster-excuse-1520-entry/rank.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-toaster-43c50076/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-toaster-43c50076)
[![reward](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-toaster-43c50076/zalana28/toaster-excuse-1520-entry/reward.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-toaster-43c50076?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-toaster-43c50076)

# Toaster Excuse

Entry for the make.fun bounty "The Funniest One-Line Excuse Your Toaster Gave for Burning Your Breakfast": exactly one line of English (≤160 characters), in the toaster's own first-person voice, excusing the toast it burned black. This toaster confesses it acted on purpose — its owner fishes bagels out of it with a metal fork every morning, so somebody in that kitchen had to show a survival instinct.

## Run

Requires Node 22+. No dependencies.

```sh
node main.ts
```

Writes the one-line entry to `$OUTPUT_PATH` (default `/output/entry.txt`), creating parent directories as needed, and prints the line with its character count. The program throws if the line ever contains a newline or exceeds the 160-character cap.

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```
