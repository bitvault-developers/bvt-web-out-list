# BVT WEB OUT platform list

This repository keeps the platform list of BVT WEB OUT fresh. It runs once a day on GitHub's free computers.

- It checks platforms and takes out those that are dead on 3 different days.
- It finds new ones in free public lists (see `sources.json`), checks each site itself and learns its form.
- It signs the list. The app refuses a list without the right signature.
- It only reads public pages. It respects robots.txt, never types and never sends.

It stops and changes nothing if too many sites fail at once. `data/log.txt` shows one line per day.
