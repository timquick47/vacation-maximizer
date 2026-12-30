# Vacation maximizer

A vacation day planner. People enter how many days they get and the dates they need, then one button books the rest around regular days off and holidays.

- Live app: https://timquick47.github.io/vacation-maximizer/
- Hosted by GitHub Pages from `main`, folder `/`. Pushing to `main` updates the live app in a few minutes.

## Rules that must not change

- All data stays on the device (`localStorage`). No accounts, tracking, analytics or outside requests. The Content-Security-Policy in `index.html` enforces this.
- This repo is public. Never put anyone's name, dates, workplace or plan in it.
- People already have saved plans. Keep the storage key `vacation-maximizer-v1` and make sure old plans and backups still load.

## Files

- `index.html`: the whole app (HTML, CSS and script, no build step)
- `sw.js`: lets it open offline
- `update-cache.py`: run `python3 update-cache.py` after every change, before committing, or phones keep the old version
- `manifest.webmanifest`, icons and `rubik-*.woff2`: home screen install and font

## How the plan works

- `solve()` picks the breaks. `ontario()` makes the starting holiday list, which people can edit.
- Each date in `S.locks` is `1` (must have off), `-1` (can't get) or `2` (unbooked by tapping, so don't fill it in again).
- `S.auto` is true after "Get me the most days off" is tapped. Adding or removing a must-have date turns it off.
- `S.sh` is the hours in a shift. `S.alt` is true when the schedule repeats every two weeks, and then `S.rot` lists the days worked in a 14-day cycle that starts on a Monday. Otherwise `S.wd` lists the weekdays worked. `works()` decides if a date is a work day. The hours never change `S.alt`. People pick their schedule themselves.
- When a shift is over 8 hours, `S.days` and `S.keep` are 8-hour days and `cap()` turns them into shifts, so a 12-hour shift uses 1.5. At 8 hours or less, one day is one shift.
- Short shifts: `S.sr` holds hours by day of the 14-day cycle and `S.sw` by weekday. When there are any, `solve()` budgets in hours instead of shifts, and the counter shows hours.
- The gold box counts only holidays that land on work days. The headline shows vacation and holidays separately, and the line under it adds them up. Regular days off, including weekends, are left out because not everyone gets weekends off. Break lengths do count them, since they are days in a row away from work.

## Writing style

Plain words, short sentences, Canadian spelling, no em dashes. It has to work well on an iPhone at 360px wide.

## Before pushing

Open it in a phone-sized browser and check: starting a new plan, the main button, tapping a day on and off, saving and loading a backup, and reloading with no internet.
