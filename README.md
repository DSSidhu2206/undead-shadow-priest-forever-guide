# The Forsaken Grimoire — Undead Shadow Priest 1–60 Complete Guide (WoW Classic Forever 1.60.2)

![Undead Shadow Priest Cover](assets/cover_undead_spriest.jpg)

A stylized, collector's-edition **17-page PDF guide** for leveling and playing an **Undead Shadow Priest** (with **Level 40 Discipline/Penance Dual Spec**) on **EU PvP servers** in **WoW Classic Forever (Patch 1.60.1 / 1.60.2 — accurate as of December 17, 2026)**.

## Download the Stylized PDF

- **[Undead_Shadow_Priest_Forever_Guide.pdf](./Undead_Shadow_Priest_Forever_Guide.pdf)** — Ready-to-read / print A4 stylized PDF with custom Undead WoW Forever artwork.
- **[guide.html](./guide.html)** — Interactive browser source (paired with `styles.css` and `assets/`).

## What's Inside

1. **WoW Classic Forever 1.60.1 / 1.60.2 Meta & Alt Synergy** — Shadowform's 50% mana cost reduction, critting DoTs, baseline Lv 20 Devouring Plague, Lv 32 Shadow Word: Death, Nov 2026 Vampiric Embrace hotfix (10% party / 20% self), buffed Discipline Penance, and parked Lv 35 Hunter synergy.
2. **1–60 Horde Leveling Roadmap & EU PvP Survival** — Optimal zone route incorporating Forever's **9 new dungeons** (*Hall of Thanes, Ruins of Lordaeron, Excavation Site, City of Dalaran, The Drowned City, Krol'dok, Alcaz Prison, Blackmaw Hold, Shaper's Terrace*) and **4 new regions** (*Riverglades, Shen'dralas, Mount Hyjal, Zephras Isle*).
3. **Complete All-Slot Gear Progression (Every 2–5 Levels)** — All 16 slots across 11 brackets (1–60) + dedicated Wand Priority table, with every item clearly tagged **GUARANTEED**, **DROP**, or **AH**, plus a Dual Spec Healer bag checklist.
4. **Talent Builds & Exact Point Order** — Lv 10–39 Wand/Shadow leveling, Lv 40 Shadowform respec → 60, Lv 40 Dual Spec Discipline (Penance) / Holy Healer, and Lv 60 EU PvP `14/0/37` Shadow.
5. **Spell Training Priority, Class Quests & Level 40 Gold Plan** — Exact Buy vs. Skip table to hit the **140–150g** Level 40 budget (Mount + 50g Dual Spec).
6. **Professions, Secondary Skills, Consumables & Addons** — Engineering/Tailoring/Gathering paths, First Aid in Shadowform, Cooking XP food buffs, world campfires, Fishing, and Forever UI addons.
7. **Combat Rotation, 5-Second Rule, EU PvP 1v1 Matchups & Macros** — All 8 class matchups + copy-paste macros.

## Rebuilding the PDF Locally

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new --disable-gpu --no-sandbox \
  --allow-file-access-from-files --no-pdf-header-footer \
  --print-to-pdf="Undead_Shadow_Priest_Forever_Guide.pdf" \
  "file://$(pwd)/guide.html"
```
