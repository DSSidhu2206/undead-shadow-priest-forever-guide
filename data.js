// The Forsaken Grimoire — Rich Interactive WoW Classic Forever 1.60.2 Tooltip & Guide Database
// Accurate as of December 17, 2026

window.GRIMOIRE_DB = {
  // ==================== ITEMS (rarity: common | uncommon | rare | epic) ====================
  items: {
    // --- WANDS ---
    "Lesser Magic Wand": {
      rarity: "uncommon", slot: "Ranged • Wand", req: 5,
      stats: ["11.3 DPS (11–22 Arcane, 1.50 speed)"],
      sourceType: "AH",
      source: "Enchanting (Skill 10) — 1x Simple Wood + 1x Lesser Magic Essence. Buy on AH for 10–30s or mail from your Lv 35 Hunter.",
      tip: "Single biggest DPS jump in levels 1–12. With 5/5 Wand Spec (Lv 15–19) it outperforms Smite while costing 0 mana."
    },
    "Greater Magic Wand": {
      rarity: "uncommon", slot: "Ranged • Wand", req: 13,
      stats: ["17.5 DPS (18–35 Arcane, 1.50 speed)"],
      sourceType: "AH",
      source: "Enchanting (Skill 50) — 1x Simple Wood + 1x Greater Magic Essence. Buy on AH for 50s–1g or mail from Hunter.",
      tip: "Mandatory at Level 13. Easily carries you through RFC, Hall of Thanes, Ruins of Lordaeron, and Wailing Caverns until Lv 22."
    },
    "Cookie's Stirring Rod": {
      rarity: "uncommon", slot: "Ranged • Wand", req: 18,
      stats: ["21.3 DPS (24–45 Shadow, 1.60 speed)"],
      sourceType: "AH",
      source: "AH BoE alternative (Deadmines boss Cookie — Alliance-heavy, sometimes on Neutral AH). Or buy any Lv 18–21 green AH wand (20–24 DPS).",
      tip: "Only bother if you plan to skip Blackfathom Deeps at Lv 22."
    },
    "Gravestone Scepter": {
      rarity: "rare", slot: "Ranged • Wand", req: 18,
      stats: ["29.0 DPS (30–57 Shadow, 1.50 speed — Forever 1.60)", "+3 Spirit", "+4 Shadow Resistance"],
      sourceType: "GUARANTEED",
      source: "Quest: Blackfathom Villainy (Horde) — Starts at Bashana Runetotem in Thunder Bluff (70.8, 33.8). Kill Twilight Lord Kelris in Blackfathom Deeps (Ashenvale 14.5, 14.3).",
      tip: "Legendary leveling wand (Req Lv 18 in Forever 1.60!). 29.0 Shadow DPS + Spirit carries you easily until Lv 34–38!"
    },
    "Blackbone Wand": {
      rarity: "common", slot: "Ranged • Wand", req: 34,
      stats: ["36.2 DPS (40–76 Shadow, 1.60 speed)"],
      sourceType: "GUARANTEED",
      source: "Vendor: Sold by Wand Vendors in Undercity (Magic Quarter — Zlagk / Caretaker) and Orgrimmar (Cleft of Shadow) for ~2g 50s.",
      tip: "Zero-RNG upgrade over Gravestone Scepter if you don't get a lucky dungeon or AH wand."
    },
    "Wand of Shadow Wrath": {
      rarity: "uncommon", slot: "Ranged • Wand", req: 40,
      stats: ["42–55 DPS", "+10 to +16 Shadow Spell Damage (scales with item level)"],
      sourceType: "AH",
      source: "Auction House BoE green ('of Shadow Wrath' suffix). Search 'Shadow Wrath' under Wands on Auctionator every 4–5 levels.",
      tip: "Once you unlock Shadowform at Lv 40 (50% mana discount), +Shadow Spell Damage matters much more than raw wand DPS."
    },
    "Noxious Shooter": {
      rarity: "rare", slot: "Ranged • Wand", req: 45,
      stats: ["51.2 DPS (61–114 Nature, 1.70 speed)", "+5 Nature Resistance"],
      sourceType: "DROP",
      source: "Drop: Noxxion (Maraudon — Orange wing, Desolace 29.0, 62.5). ~20% drop rate.",
      tip: "Great raw DPS wand if you haven't grabbed Tidesong Wand or Wand of Biting Cold yet."
    },
    "Tidesong Wand": {
      rarity: "rare", slot: "Ranged • Wand", req: 48,
      stats: ["High Caster DPS + Spell Power / Intellect (Forever 1.60 Tuned)"],
      sourceType: "DROP",
      source: "Drop: Alcaz Prison (New WoW Forever 1.60 Dungeon, Lv 48–53, Dustwallow Marsh — Alcaz Island).",
      tip: "One of the best pre-51 Forever dungeon wands. Grab all Alcaz Prison quests before entering!"
    },
    "Wand of Biting Cold": {
      rarity: "rare", slot: "Ranged • Wand", req: 51,
      stats: ["63.6 DPS (74–138 Frost, 1.70 speed)", "+16 Frost Spell Damage", "+4 Intellect"],
      sourceType: "GUARANTEED",
      source: "Quest: Hero of the Frostwolf (Alterac Valley, Lv 51+). Starts at Warmaster Laggrond (Alterac Mountains 62.2, 59.0). Win 1 Alterac Valley!",
      tip: "Guaranteed massive upgrade at 51 — huge DPS + Intellect."
    },
    "Bonecreeper Stylus": {
      rarity: "rare", slot: "Ranged • Wand", req: 57,
      stats: ["65.3 DPS (72–134 Shadow, 1.60 speed)", "+11 Spell Damage & Healing", "+4 Intellect"],
      sourceType: "DROP",
      source: "Drop: Darkmaster Gandling (Final Boss of Scholomance, Western Plaguelands 69.0, 73.0). ~15% drop rate.",
      tip: "Top-tier pre-raid caster wand for both Shadow and your Discipline Healer Dual Spec."
    },
    "Skul's Ghastly Touch": {
      rarity: "rare", slot: "Ranged • Wand", req: 56,
      stats: ["60.3 DPS (71–134 Shadow, 1.70 speed)", "+14 Shadow Spell Damage"],
      sourceType: "DROP",
      source: "Drop: Skul (Rare Spawn in Stratholme Live / Undead, Eastern Plaguelands 31.2, 16.5). ~33% drop when Skul spawns.",
      tip: "Pre-raid BiS Shadow PvP & PvE wand!"
    },

    // --- WEAPONS & OFF-HANDS (VERIFIED FOREVER 1.60.2 STATS, DEC 2026) ---
    "Crescent Staff": {
      rarity: "rare", slot: "Two-Hand • Staff", req: 18,
      stats: ["+7 Agility", "+7 Intellect", "+7 Stamina", "+26 Spell Power (Forever 1.60!)"],
      sourceType: "GUARANTEED",
      source: "Quest: Leaders of the Fang (Wailing Caverns). Starts at Nara Wildmane in Thunder Bluff (75.6, 31.2). Kill the 4 Fanglords in WC (Barrens 46.0, 36.4).",
      tip: "Massively buffed in Forever 1.60 with +26 Spell Power! Best guaranteed early staff in the game."
    },
    "Odo's Ley Staff": {
      rarity: "rare", slot: "Two-Hand • Staff", req: 21,
      stats: ["+12 Spirit", "+5 Stamina", "+17 Spell Power", "+52 Healing (Forever 1.60!)"],
      sourceType: "DROP",
      source: "Drop: Odo the Blindwatcher (Shadowfang Keep, Silverpine Forest 44.8, 67.8).",
      tip: "Insane +12 Spirit & +52 Healing staff for SFK / dungeon healing if you want Spirit Tap sustain."
    },
    "Rod of the Sleepwalker": {
      rarity: "rare", slot: "Two-Hand • Staff", req: 24,
      stats: ["+11 Spirit", "+32 Spell Power (Forever 1.60!)"],
      sourceType: "DROP",
      source: "Drop: Twilight Lord Kelris (Blackfathom Deeps, Ashenvale 14.5, 14.3). ~25% drop rate.",
      tip: "Re-itemized in Forever 1.60 to +32 Spell Power + 11 Spirit! Drops from the same boss as Gravestone Scepter."
    },
    "Illusionary Rod": {
      rarity: "rare", slot: "Two-Hand • Staff", req: 34,
      stats: ["+7 Spirit", "+6 Intellect", "+10 Stamina", "+44 Spell Power", "+14 Crit Rating (Forever 1.60!)"],
      sourceType: "DROP",
      source: "Drop: Arcanist Doan (Scarlet Monastery Library, Tirisfal Glades 85.3, 32.1). ~25% drop rate.",
      tip: "MONSTER Forever 1.60 upgrade! +44 Spell Power and +14 Crit Rating at Lv 34 crushes Hypnotic Blade!"
    },
    "Hypnotic Blade": {
      rarity: "rare", slot: "Main Hand • Dagger", req: 34,
      stats: ["+8 Intellect", "+3 Spirit (pair with high-SP Off-Hand)"],
      sourceType: "DROP",
      source: "Drop: Arcanist Doan (Scarlet Monastery Library, Tirisfal Glades 85.3, 32.1). ~25% drop rate.",
      tip: "In Forever 1.60, Illusionary Rod (+44 SP, +14 Crit) from the same boss is much stronger unless you have a huge Spell Power off-hand."
    },
    "Bloodspine Staff": {
      rarity: "rare", slot: "Two-Hand • Staff", req: 36,
      stats: ["Forever 1.60 Caster Staff — High Spell Power + Int / Spirit"],
      sourceType: "DROP",
      source: "Drop: Deathless Marrow (The Drowned City — New WoW Forever 1.60 Dungeon, Lv 35–40).",
      tip: "Premier Forever 1.60 dungeon staff right before your Level 40 Shadowform spike."
    },
    "Hand of Righteousness": {
      rarity: "rare", slot: "Main Hand • Mace", req: 39,
      stats: ["+7 Stamina", "+8 Spirit (Forever 1.60)"],
      sourceType: "DROP",
      source: "Drop: High Inquisitor Whitemane (Scarlet Monastery Cathedral, Tirisfal Glades 85.3, 32.1).",
      tip: "Solid main-hand for your Level 40 Discipline (Penance) Dual Spec healer bag when paired with a healing off-hand."
    },
    "Shadowlight Athame": {
      rarity: "rare", slot: "Main Hand • Dagger", req: 41,
      stats: ["Forever 1.60 Shadow/Caster Dagger — Spell/Shadow Power + Int"],
      sourceType: "DROP",
      source: "Drop: Twilight Commander Zarmok (Krol'dok — New WoW Forever 1.60 Dungeon, Lv 40–45).",
      tip: "Tailor-made for Level 40+ Shadowform Priests. Pair with a Shadow Wrath or Spirit off-hand!"
    },
    "Zum'rah's Vexing Cane": {
      rarity: "rare", slot: "Two-Hand • Staff", req: 43,
      stats: ["+10 Intellect", "+10 Stamina", "+54 Spell Power (Forever 1.60!)"],
      sourceType: "DROP",
      source: "Drop: Witch Doctor Zum'rah (Zul'Farrak, Tanaris 38.6, 20.0). ~20% drop rate.",
      tip: "Massively buffed to +54 Spell Power + 10 Stamina in Forever 1.60! Monster EU PvP weapon for the 40s."
    },
    "Resurgence Rod": {
      rarity: "rare", slot: "Two-Hand • Staff", req: 45,
      stats: ["+11 MP5", "+37 Spell Power", "+112 Healing (Forever 1.60!)"],
      sourceType: "GUARANTEED",
      source: "Quest: Legends of Maraudon (Maraudon, Desolace). Kill Princess Theradras.",
      tip: "Guaranteed BiS Dual Spec Healer staff (+112 Healing + 11 MP5!) and still packs +37 Spell Power for Shadow."
    },
    "Kindling Stave": {
      rarity: "rare", slot: "Two-Hand • Staff", req: 48,
      stats: ["+12 Intellect", "+10 Stamina", "+60 Spell Power", "+14 Crit Rating (Forever 1.60!)"],
      sourceType: "DROP",
      source: "Drop: Pyromancer Loregrain (Blackrock Depths, Blackrock Mountain). ~25% drop rate.",
      tip: "Insane Lv 48–57 Shadow staff in Forever 1.60: +60 SP and +14 Crit Rating (and DoTs crit!)."
    },
    "Alcaz Willcrusher": {
      rarity: "rare", slot: "Weapon • Caster", req: 49,
      stats: ["Forever 1.60 Caster Weapon — High Spell Power + Stamina/Int"],
      sourceType: "DROP",
      source: "Drop: Overseer Wrex (Alcaz Prison — New WoW Forever 1.60 Dungeon, Lv 48–53, Dustwallow Marsh).",
      tip: "Run Alcaz Prison once with all quests for huge XP and a shot at this + Tidesong Wand."
    },
    "Ironbark Staff": {
      rarity: "epic", slot: "Two-Hand • Staff", req: 55,
      stats: ["+15 Intellect", "+18 Stamina", "+88 Spell Power", "+28 Crit Rating (Forever 1.60!)"],
      sourceType: "GUARANTEED",
      source: "Vendor: Arathi Basin Exalted (Rutherford Twyn / Defilers vendor, Arathi Highlands).",
      tip: "GOD-TIER EU PvP Shadow Staff in Forever 1.60! +88 Spell Power, +28 Crit Rating, and +18 Stamina!"
    },
    "Witchblade": {
      rarity: "rare", slot: "Main Hand • Dagger", req: 57,
      stats: ["+8 Intellect", "+14 Spell Damage & Healing"],
      sourceType: "DROP",
      source: "Drop: Darkmaster Gandling (Scholomance, Western Plaguelands 69.0, 73.0). ~15% drop rate.",
      tip: "Pairs with Tome of Shadow Force (AV Exalted), though Forever 1.60 staves like Rod of the Ogre Magi (+72 SP) & Ironbark Staff (+88 SP) now rival or beat 1H+OH!"
    },
    "Tome of Shadow Force": {
      rarity: "epic", slot: "Held In Off-Hand", req: 60,
      stats: ["+34 Shadow Spell Damage", "+8 Stamina"],
      sourceType: "GUARANTEED",
      source: "Vendor: Alterac Valley Exalted (Jekyll Flandring, Alterac Mountains 62.6, 59.0). Costs ~130g.",
      tip: "EPIC guaranteed pre-raid Shadow off-hand if running 1H + Off-Hand."
    },
    "Rod of the Ogre Magi": {
      rarity: "rare", slot: "Two-Hand • Staff", req: 58,
      stats: ["+11 Spirit", "+20 Intellect", "+14 Stamina", "+72 Spell Power", "+14 Crit Rating (Forever 1.60!)"],
      sourceType: "DROP",
      source: "Drop: Gordok Tribute Chest (Dire Maul North Tribute Run, Feralas 62.5, 24.9). ~25% drop rate.",
      tip: "Re-itemized to +72 Spell Power + 14 Crit Rating in Forever 1.60! Easy pre-raid BiS PvP & PvE staff."
    },

    // --- ARMOR & ACCESSORIES (KEY MILESTONES) ---
    "Talbar Mantle": {
      rarity: "uncommon", slot: "Shoulder • Cloth", req: 18,
      stats: ["+4 Intellect", "+5 Spirit"],
      sourceType: "GUARANTEED",
      source: "Quest: The Glowing Shard — Drops off Mutanus the Devourer (final boss of Wailing Caverns), starts quest in Ratchet/Barrens.",
      tip: "Earliest guaranteed caster shoulders in the game."
    },
    "Robe of the Moccasin": {
      rarity: "rare", slot: "Chest • Cloth", req: 18,
      stats: ["+7 Stamina", "+7 Spirit"],
      sourceType: "DROP",
      source: "Drop: Skum (Wailing Caverns, The Barrens 46.0, 36.4). ~25% drop rate.",
      tip: "Great early Stamina + Spirit robe; lasts until Robes of Arugal at Lv 24."
    },
    "Spidersilk Boots": {
      rarity: "rare", slot: "Feet • Cloth", req: 20,
      stats: ["+4 Stamina", "+4 Intellect", "+7 Spirit"],
      sourceType: "AH",
      source: "Tailoring (Skill 125) BoE Craft — Silk Cloth + Spider's Silk. Usually 1–3g on AH.",
      tip: "Unreal value at Lv 20 — easily lasts until level 32–35!"
    },
    "Seal of Sylvanas": {
      rarity: "rare", slot: "Finger", req: 18,
      stats: ["+3 Stamina", "+8 Strength (early stat filler; replace at 28 with WSG Ring)"],
      sourceType: "GUARANTEED",
      source: "Quest: Arugal Must Die (Shadowfang Keep). Starts at Dalar Dawnweaver in Sepulcher (Silverpine 44.2, 39.8).",
      tip: "Free blue ring from your SFK quest clear; great early Stamina until Deep Fathom + Lorekeeper's Ring."
    },
    "Insignia of the Horde": {
      rarity: "uncommon", slot: "Trinket", req: 1,
      stats: ["Use: Dispels all Fear, Polymorph, and Stun effects (5 min CD)"],
      sourceType: "GUARANTEED",
      source: "Vendor: PvP Rank 2 (Grunt) — Brave Stonehide in Orgrimmar Hall of Legends (38.0, 72.0) for ~2g.",
      tip: "NON-NEGOTIABLE on EU PvP servers. Get Rank 2 ASAP and never take this off in contested zones!"
    },
    "Feline Mantle": {
      rarity: "rare", slot: "Shoulder • Cloth", req: 22,
      stats: ["+3 Intellect", "+10 Spirit"],
      sourceType: "DROP",
      source: "Drop: Wolf Master Nandos (Shadowfang Keep, Silverpine Forest 44.8, 67.8). ~33% drop rate.",
      tip: "+10 Spirit at level 22 turbocharges Spirit Tap — lasts until SM Library or Shadoweave Shoulders!"
    },
    "Robes of Arugal": {
      rarity: "rare", slot: "Chest • Cloth", req: 24,
      stats: ["+3 Stamina", "+9 Intellect", "+10 Spirit"],
      sourceType: "DROP",
      source: "Drop: Archmage Arugal (Shadowfang Keep, Silverpine Forest 44.8, 67.8). ~33% drop rate.",
      tip: "Iconic Classic leveling chest — huge Spirit + Intellect."
    },
    "Belt of Arugal": {
      rarity: "rare", slot: "Waist • Cloth", req: 24,
      stats: ["+3 Stamina", "+5 Intellect", "+5 Spirit"],
      sourceType: "DROP",
      source: "Drop: Archmage Arugal (Shadowfang Keep, Silverpine Forest 44.8, 67.8). ~33% drop rate.",
      tip: "Drops alongside Robes of Arugal; stays strong until SM Graveyard's Deathmage Sash."
    },
    "Hands of Darkness": {
      rarity: "uncommon", slot: "Hands • Cloth", req: 24,
      stats: ["+9 Shadow Spell Damage"],
      sourceType: "AH",
      source: "Tailoring (Skill 145) BoE Craft — Silk Cloth + Shadow Oil. Usually 1–2g on AH.",
      tip: "Dirt-cheap pure Shadow Damage gloves that carry you from Lv 24 to Lv 37!"
    },
    "Deep Fathom Ring": {
      rarity: "rare", slot: "Finger", req: 24,
      stats: ["+3 Stamina", "+3 Intellect", "+6 Spirit"],
      sourceType: "GUARANTEED",
      source: "Quest: Allegiance to the Old Gods (Blackfathom Deeps). Starts at Je'neu Sancrea in Zoram'gar Outpost (Ashenvale 11.6, 34.3).",
      tip: "Guaranteed caster ring from the same BFD run as Gravestone Scepter."
    },
    "Lorekeeper's Ring": {
      rarity: "rare", slot: "Finger", req: 28,
      stats: ["+12 Spell Damage & Healing (scales by bracket: 28/38/48)", "+4 MP5"],
      sourceType: "GUARANTEED",
      source: "Vendor: Warsong Gulch Honored (Kelm Hargunth, Northern Barrens 46.8, 8.2). Available at Lv 28, 38, and 48!",
      tip: "Massive PvP & leveling ring — upgrade it again at Lv 38 and Lv 48 (Advisor's Ring)."
    },
    "Necromancer's Leggings": {
      rarity: "rare", slot: "Legs • Cloth", req: 30,
      stats: ["+10 Intellect", "+10 Spirit"],
      sourceType: "DROP",
      source: "Drop: Charlga Razorflank (Razorfen Kraul, Southern Barrens 42.2, 89.6). ~25% drop rate.",
      tip: "Huge Int/Spirit pants; hold until Shadoweave Pants at Lv 35."
    },
    "Mantle of Doan": {
      rarity: "rare", slot: "Shoulder • Cloth", req: 34,
      stats: ["+6 Intellect", "+7 Spirit"],
      sourceType: "DROP",
      source: "Drop: Arcanist Doan (Scarlet Monastery Library, Tirisfal Glades 85.3, 32.1).",
      tip: "Great balanced upgrade over Feline Mantle if you want more Intellect for dungeons."
    },
    "Robe of Doan": {
      rarity: "rare", slot: "Chest • Cloth", req: 34,
      stats: ["+10 Intellect", "+10 Spirit", "+5 Stamina"],
      sourceType: "DROP",
      source: "Drop: Arcanist Doan (Scarlet Monastery Library, Tirisfal Glades 85.3, 32.1).",
      tip: "Clean upgrade over Robes of Arugal; great for your Dual Spec Healer bag too."
    },
    "Deadman's Hand": {
      rarity: "rare", slot: "Finger", req: 34,
      stats: ["+10 Stamina", "Equip: Chance when struck in melee to freeze attacker in place for 3 sec!"],
      sourceType: "DROP",
      source: "Drop: Arcanist Doan (Scarlet Monastery Library, Tirisfal Glades 85.3, 32.1). Rare drop (~10%).",
      tip: "S-TIER EU PvP RING! Freezes Rogues and Warriors hitting you so you can walk away and Mind Flay!"
    },
    "Shadoweave Pants": {
      rarity: "uncommon", slot: "Legs • Cloth", req: 35,
      stats: ["+14 Shadow Spell Damage", "+10 Spirit"],
      sourceType: "AH",
      source: "Tailoring (Skill 210) BoE Craft — Mageweave + Shadow Silk. Cheap on AH (3–8g).",
      tip: "Start transitioning into Shadoweave pieces from Lv 35–39 to prepare for Lv 40 Shadowform!"
    },
    "Nifty Stopwatch": {
      rarity: "rare", slot: "Trinket", req: 35,
      stats: ["Use: Increases run speed by 40% for 10 sec (30 min CD)"],
      sourceType: "GUARANTEED",
      source: "Quest: This Is Going to Be Hard (Badlands). Starts at Lotwil Veriatus (Badlands 25.9, 44.9). Bring 1x Frost Oil + 1x Gyrochronatom (buy on AH).",
      tip: "Essential EU PvP escape/chase trinket — fixes Shadow Priest's low mobility!"
    },
    "Whitemane's Chapeau": {
      rarity: "rare", slot: "Head • Cloth", req: 39,
      stats: ["+14 Intellect", "+14 Spirit", "+7 Stamina"],
      sourceType: "DROP",
      source: "Drop: High Inquisitor Whitemane (Scarlet Monastery Cathedral, Tirisfal Glades 85.3, 32.1). ~33% drop rate.",
      tip: "Incredible leveling helm AND stays in your Discipline Healer Dual Spec bag until level 55+!"
    },
    "Triune Amulet": {
      rarity: "rare", slot: "Neck", req: 39,
      stats: ["+7 Stamina", "+7 Intellect", "+7 Spirit"],
      sourceType: "DROP",
      source: "Drop: High Inquisitor Whitemane (Scarlet Monastery Cathedral, Tirisfal Glades 85.3, 32.1).",
      tip: "Great balanced neck; alternative is Necklace of Calisea from the Undercity SM quest."
    },
    "Shadoweave Shoulders": {
      rarity: "uncommon", slot: "Shoulder • Cloth", req: 39,
      stats: ["+17 Shadow Spell Damage"],
      sourceType: "AH",
      source: "Tailoring (Skill 230) BoE Craft. Usually 4–10g on AH.",
      tip: "Massive Shadowform damage jump right at level 39–40. Lasts until Felcloth Shoulders at 50!"
    },
    "Robe of the Drowned": {
      rarity: "rare", slot: "Chest • Cloth", req: 37,
      stats: ["Forever 1.60 Caster Robe — Spell Power + Stamina + Int/Spirit"],
      sourceType: "DROP",
      source: "Drop: The Drowned City (New WoW Forever 1.60 Dungeon, Lv 35–40).",
      tip: "Top Forever 1.60 dungeon chest right before Dreamweave Vest at Lv 40."
    },
    "Priestess Cloak": {
      rarity: "rare", slot: "Back • Cloth", req: 36,
      stats: ["Forever 1.60 Priest/Caster Cloak — Intellect + Spirit + Spell Power"],
      sourceType: "DROP",
      source: "Drop: The Drowned City (New WoW Forever 1.60 Dungeon, Lv 35–40).",
      tip: "Great cloak for both Shadow and Discipline Dual Spec."
    },
    "Ritual-Binder's Gloves": {
      rarity: "rare", slot: "Hands • Cloth", req: 37,
      stats: ["Forever 1.60 Caster Gloves — Spell Power + Int/Spirit"],
      sourceType: "DROP",
      source: "Drop: The Drowned City (New WoW Forever 1.60 Dungeon, Lv 35–40).",
      tip: "Awesome bridge until Dreamweave Gloves at Lv 40."
    },
    "Dreamweave Gloves": {
      rarity: "rare", slot: "Hands • Cloth", req: 40,
      stats: ["+4 Intellect", "+7 Spirit", "+18 Spell Damage & Healing"],
      sourceType: "AH",
      source: "Tailoring (Skill 225) BoE Craft — Mageweave + Wildvine + Heart of the Wild. Buy on AH (~8–15g).",
      tip: "Double-duty BiS! Boosts BOTH Shadow DPS AND Discipline Penance healing from Lv 40 to 55!"
    },
    "Dreamweave Vest": {
      rarity: "rare", slot: "Chest • Cloth", req: 40,
      stats: ["+9 Intellect", "+14 Spirit", "+18 Spell Damage & Healing"],
      sourceType: "AH",
      source: "Tailoring (Skill 225) BoE Craft. Buy on AH (~10–18g).",
      tip: "Unbeatable 40–54 chest for Dual Spec Priests — huge Spirit + 18 Spell/Healing Power."
    },
    "Dreamweave Circlet": {
      rarity: "rare", slot: "Head • Cloth", req: 45,
      stats: ["+12 Intellect", "+10 Spirit", "+21 Spell Damage & Healing"],
      sourceType: "AH",
      source: "Tailoring (Skill 250) BoE Craft. Buy on AH (~15–25g).",
      tip: "Monster Lv 45 helm that works for both Shadowform and Discipline Healing!"
    },
    "Shadecaster's Leggings": {
      rarity: "rare", slot: "Legs • Cloth", req: 42,
      stats: ["Forever 1.60 Shadow/Caster Pants — Shadow/Spell Power + Int/Sta"],
      sourceType: "DROP",
      source: "Drop: Krol'dok (New WoW Forever 1.60 Dungeon, Lv 40–45).",
      tip: "Upgrades Shadoweave Pants with real Stamina/Intellect for EU PvP!"
    },
    "Carrot on a Stick": {
      rarity: "uncommon", slot: "Trinket", req: 40,
      stats: ["Equip: Increases mount speed by 3%"],
      sourceType: "GUARANTEED",
      source: "Quest: Gahz'rilla (Zul'Farrak). Starts at Wizzle Brassbolts in Shimmering Flats (Thousand Needles 78.1, 77.1). Kill Gahz'rilla in ZF.",
      tip: "Equip whenever traveling on your Lv 40 mount; swap to Nifty Stopwatch / PvP trinket in combat."
    },
    "Grips of Control": {
      rarity: "rare", slot: "Hands • Cloth", req: 49,
      stats: ["Forever 1.60 Caster Gloves — Spell Power + Stamina/Int"],
      sourceType: "DROP",
      source: "Drop: Alcaz Prison (New WoW Forever 1.60 Dungeon, Lv 48–53, Dustwallow Marsh).",
      tip: "Strong Stamina/Spell Power option from Alcaz Prison."
    },
    "Girdle of Extracted Answers": {
      rarity: "rare", slot: "Waist • Cloth", req: 49,
      stats: ["Forever 1.60 Caster Belt — Spell Power + Int/Spirit"],
      sourceType: "DROP",
      source: "Drop: Alcaz Prison (New WoW Forever 1.60 Dungeon, Lv 48–53, Dustwallow Marsh).",
      tip: "Great bridge belt until BRD's Ban'thok Sash."
    },
    "Felcloth Shoulders": {
      rarity: "rare", slot: "Shoulder • Cloth", req: 50,
      stats: ["+26 Shadow Spell Damage", "+7 Stamina"],
      sourceType: "AH",
      source: "Tailoring (Skill 270) BoE Craft — Runecloth + Felcloth + Demonic Rune. Buy on AH (~20–35g).",
      tip: "Pre-raid BiS Shadow DPS shoulders at Level 50!"
    },
    "Felcloth Pants": {
      rarity: "rare", slot: "Legs • Cloth", req: 52,
      stats: ["+37 Shadow Spell Damage", "+10 Stamina", "+12 Spirit"],
      sourceType: "AH",
      source: "Tailoring (Skill 285) BoE Craft. Buy on AH (~30–50g).",
      tip: "Massive +37 Shadow Power at Lv 52; rivals LBRS Skyshroud Leggings."
    },
    "Felcloth Hood": {
      rarity: "rare", slot: "Head • Cloth", req: 54,
      stats: ["+30 Shadow Spell Damage", "+9 Stamina", "+12 Spirit"],
      sourceType: "AH",
      source: "Tailoring (Skill 285) BoE Craft.",
      tip: "Huge Shadow DPS helm until UBRS Spellweaver's Turban or PvP R10 Helm."
    },
    "Felcloth Robe": {
      rarity: "rare", slot: "Chest • Cloth", req: 55,
      stats: ["+36 Shadow Spell Damage", "+11 Stamina", "+14 Spirit"],
      sourceType: "AH",
      source: "Tailoring (Skill 290) BoE Craft.",
      tip: "Great pre-raid Shadow chest before Robe of Winter Night / R8 PvP Robe."
    },
    "Felcloth Gloves": {
      rarity: "rare", slot: "Hands • Cloth", req: 53,
      stats: ["+33 Shadow Spell Damage", "+9 Stamina"],
      sourceType: "AH",
      source: "Tailoring (Skill 275) BoE Craft.",
      tip: "Pure Shadow burst gloves; swap with BRD Hands of Power for balanced stats."
    },
    "Felcloth Boots": {
      rarity: "rare", slot: "Feet • Cloth", req: 54,
      stats: ["+28 Shadow Spell Damage", "+8 Stamina", "+9 Spirit"],
      sourceType: "AH",
      source: "Tailoring (Skill 280) BoE Craft.",
      tip: "Strong pre-raid Shadow boots; alternative is BRD Omnicast Boots."
    },
    "Blessed Prayer Beads": {
      rarity: "rare", slot: "Trinket", req: 50,
      stats: ["Use: Increases healing/spell power for 20 sec (2 min CD)"],
      sourceType: "GUARANTEED",
      source: "Quest: The Blood of Morphaz (Lv 50 Priest Class Quest). Starts at Priest Trainer in Undercity/Orgrimmar -> Ogtinc (Azshara) -> Sunken Temple.",
      tip: "Guaranteed amazing on-use trinket at Level 50 — never skip your Sunken Temple class quest!"
    },
    "Ban'thok Sash": {
      rarity: "rare", slot: "Waist • Cloth", req: 53,
      stats: ["+11 Intellect", "+10 Stamina", "+12 Spell Damage & Healing", "+1% Spell Hit"],
      sourceType: "DROP",
      source: "Drop: Ok'thor the Breaker (Blackrock Depths — Ring of Law Arena). ~20% drop rate.",
      tip: "Pre-raid BiS belt! +1% Spell Hit helps you lock in the 3% EU PvP spell hit cap!"
    },
    "Hands of Power": {
      rarity: "rare", slot: "Hands • Cloth", req: 55,
      stats: ["+6 Intellect", "+6 Spirit", "+26 Spell Damage & Healing"],
      sourceType: "DROP",
      source: "Drop: Quartermaster Zigris (LBRS) / General Angerforge (BRD). ~15% drop rate.",
      tip: "Iconic caster gloves — great for both Shadow and Healer specs."
    },
    "Spellweaver's Turban": {
      rarity: "rare", slot: "Head • Cloth", req: 58,
      stats: ["+9 Intellect", "+36 Spell Damage & Healing", "+1% Spell Hit"],
      sourceType: "DROP",
      source: "Drop: General Drakkisath (Upper Blackrock Spire — UBRS). ~15% drop rate.",
      tip: "Monster pre-raid BiS helm (+36 SpDmg + 1% Hit)."
    },
    "Star of Mystaria": {
      rarity: "rare", slot: "Neck", req: 58,
      stats: ["+9 Intellect", "+9 Stamina", "+8 Spirit", "+1% Spell Hit"],
      sourceType: "DROP",
      source: "Drop: Balnazzar (Stratholme Live, Eastern Plaguelands 31.2, 16.5). ~20% drop rate.",
      tip: "Pre-raid BiS PvP/PvE neck for locking down your 3% PvP spell hit cap + Stamina."
    },
    "Robe of Winter Night": {
      rarity: "rare", slot: "Chest • Cloth", req: 57,
      stats: ["+12 Intellect", "+40 Shadow & Frost Spell Damage"],
      sourceType: "AH",
      source: "Tailoring (Skill 285) BoE Craft — Runecloth + Essence of Undeath/Water. Buy on AH or craft.",
      tip: "+40 Shadow Damage pre-raid! For heavy EU PvP, also keep a high-Stamina PvP R8 or Shaper's Terrace chest."
    },
    "Dryad's Wrist Bindings": {
      rarity: "epic", slot: "Wrist • Cloth", req: 60,
      stats: ["+8 Stamina", "+8 Intellect", "+7 Spirit", "+22 Spell Damage & Healing"],
      sourceType: "GUARANTEED",
      source: "Vendor: Warsong Gulch Exalted (Kelm Hargunth, Northern Barrens 46.8, 8.2).",
      tip: "Epic guaranteed PvP bracers — huge Stamina + 22 Spell Power."
    },
    "Skyshroud Leggings": {
      rarity: "rare", slot: "Legs • Cloth", req: 55,
      stats: ["+8 Stamina", "+8 Intellect", "+34 Spell Damage & Healing"],
      sourceType: "DROP",
      source: "Drop: Highlord Omokk (Lower Blackrock Spire — LBRS). ~15% drop rate.",
      tip: "Pre-raid BiS pants with Stamina + Int + 34 Spell Damage."
    },
    "Briarwood Reed": {
      rarity: "rare", slot: "Trinket", req: 55,
      stats: ["Equip: +29 Spell Damage & Healing"],
      sourceType: "DROP",
      source: "Drop: Jed Runewatcher (Rare Spawn in Upper Blackrock Spire — UBRS). ~33% drop when Jed spawns.",
      tip: "Classic caster BiS trinket — works for both Shadow DPS and Discipline Healing!"
    },
    "Eye of the Beast": {
      rarity: "rare", slot: "Trinket", req: 55,
      stats: ["Equip: +2% Spell Critical Strike"],
      sourceType: "GUARANTEED",
      source: "Quest: For The Horde! (UBRS — kill Rend Blackhand). Part of the Horde Onyxia attunement chain.",
      tip: "Guaranteed +2% Spell Crit — even stronger in Forever 1.60 because your DoTs can crit!"
    },
    "Freezing Band": {
      rarity: "epic", slot: "Finger", req: 47,
      stats: ["+21 Frost Spell Damage", "Equip: 1% chance when struck in melee to freeze attacker for 5 sec!"],
      sourceType: "AH",
      source: "World Drop BoE Epic (AH). Expensive, but legendary for EU PvP.",
      tip: "Stack with Deadman's Hand if you want melee classes to uninstall the game."
    },
    "Maiden's Circle": {
      rarity: "rare", slot: "Finger", req: 55,
      stats: ["+7 Intellect", "+6 Spirit", "+18 Spell Damage & Healing"],
      sourceType: "AH",
      source: "World Drop BoE Rare (Auction House). Usually 40–90g.",
      tip: "Zero-RNG pre-raid BiS caster ring for both specs."
    },
    "Burial Shawl": {
      rarity: "rare", slot: "Shoulder • Cloth", req: 56,
      stats: ["+16 Intellect", "+20 Spell Damage & Healing"],
      sourceType: "DROP",
      source: "Drop: Scholomance mini-bosses (Doctor Theolen Krastinov, Ras Frostwhisper, etc.).",
      tip: "Great balanced alternative to Felcloth Shoulders (+16 Int helps both specs)."
    }
  },

  // ==================== SPELLS & TALENTS ====================
  spells: {
    "Shadowform": {
      meta: "Talent (31 pts Shadow) • Lv 40 • Instant • Toggle",
      desc: "Assume a Shadowform, increasing Shadow damage dealt by 15%, reducing physical damage taken by 15%, and reducing the mana cost of Shadow spells by 50% (Forever 1.60). Cannot cast Holy spells while active.",
      tip: "Your Level 40 game-changer! The 50% mana cost reduction in Forever 1.60 lets you cast Mind Blast & Mind Flay freely without going OOM."
    },
    "Spirit Tap": {
      meta: "Talent (5/5 Shadow) • Lv 10–14 • Passive",
      desc: "Gives you a 100% chance to gain a 100% bonus to your Spirit after killing a target that yields experience or honor. For the duration, your mana regenerates at a 50% rate while casting. Lasts 15 sec.",
      tip: "ALWAYS your first 5 talent points (Lv 10–14). Combined with Wand Spec, you will almost never sit to drink from 10 to 60."
    },
    "Wand Specialization": {
      meta: "Talent (5/5 Discipline) • Lv 15–19 • Passive",
      desc: "Increases your damage with Wands by 25%.",
      tip: "Take immediately after Spirit Tap (Lv 15–19). Pairs with Greater Magic Wand & Gravestone Scepter for insane zero-mana DPS. Respec out at Lv 40 for Shadowform."
    },
    "Devouring Plague": {
      meta: "Baseline Spell (All Races in Forever 1.60!) • Lv 20 • ~24s CD",
      desc: "Afflicts the target with a disease that causes Shadow damage over 24 sec and heals you for 100% of the damage dealt. Can critically strike in Forever 1.60!",
      tip: "No longer Undead-only in Forever 1.60, and on a much shorter ~24s cooldown. Always use in PvP and on elites!"
    },
    "Shadow Word: Death": {
      meta: "Shadow Spell (Forever 1.60) • Lv 32+ • Instant • 12s CD",
      desc: "A word of dark binding that inflicts heavy instant Shadow damage. If the target is not killed by Shadow Word: Death, the caster takes backlash damage equal to 30% of maximum health (0 recoil if it misses).",
      tip: "Use as an EXECUTE to finish mobs/players cleanly! In PvP, can also break Polymorph/Blind if timed right as the CC lands."
    },
    "Vampiric Embrace": {
      meta: "Talent (Shadow) • 30s CD (Forever 1.60 Nov 2026 Hotfix)",
      desc: "Afflicts your target with Shadow energy (unresistable, cannot crit) that heals all party members for 10% of Shadow spell damage you deal, with a +100% self-healing bonus (20% total healing on you).",
      tip: "Pop on cooldown during elites, multi-pulls, and every PvP 1v1 — 20% self-leech on critting DoTs makes you unkillable."
    },
    "Shadow Weaving": {
      meta: "Talent (Shadow) • Forever 1.60 Rework • Passive",
      desc: "Your Shadow damage spells stack a personal damage amplification on the target, increasing Shadow damage dealt by YOU.",
      tip: "In Forever 1.60, Shadow Weaving is a personal amp rather than a clunky raid-wide slot tax."
    },
    "Dark Inspiration": {
      meta: "New Talent (Shadow — Forever 1.60) • Passive",
      desc: "Casting Mind Blast and Mind Flay lifts your party's Spirit and mana regeneration.",
      tip: "Gives Shadow Priests awesome group utility in dungeons and raids without sacrificing DPS."
    },
    "Penance": {
      meta: "Discipline Healer Keystone (Buffed in 1.60.1 / 1.60.2) • Channeled",
      desc: "Launches a volley of holy light at a friendly target (massive burst heal) or an enemy target (Holy damage). Heavily buffed in Patches 1.60.1 & 1.60.2.",
      tip: "Makes Discipline the #1 Dual Spec at Lv 40 for effortless dungeon/raid healing and BG survival."
    },
    "Will of the Forsaken": {
      meta: "Undead Racial • Instant • 2 min CD",
      desc: "Provides immunity to Charm, Fear, and Sleep effects while active, and breaks existing effects on activation.",
      tip: "The #1 reason Undead is still king on EU PvP servers — hard-counters Warlocks, Warriors, and mirror Priests."
    },
    "Silence": {
      meta: "Talent (Shadow) • Lv 30 • Instant • 45s CD",
      desc: "Silences the target, preventing them from casting spells for 5 sec.",
      tip: "Always macro with /stopcasting! Use on Mage Polymorph/Evocation, Paladin heals below 40%, or Warlock Fear."
    },
    "Psychic Scream": {
      meta: "Baseline Shadow Spell • Instant • 30s CD (26s talented)",
      desc: "Lets out a psychic scream, causing up to 5 nearby enemies to flee in fear for 8 sec.",
      tip: "In PvP, Psychic Scream -> First Aid Bandage heals you to full WITHOUT dropping Shadowform!"
    },
    "Power Word: Shield": {
      meta: "Baseline Discipline Spell • Instant • 15s Weakened Soul",
      desc: "Draws on the soul of the friendly target to shield them, absorbing damage and preventing spell pushback while active.",
      tip: "ALWAYS keep up when roaming contested EU PvP zones (Hillsbrad, STV, Tanaris, Un'Goro) so Rogues can't one-shot you in Cheap Shot."
    },
    "Inner Focus": {
      meta: "Talent (Discipline) • Instant • 3 min CD",
      desc: "Reduces the mana cost of your next spell by 100% and increases its critical strike chance by 25%.",
      tip: "Pair with Mind Blast or Devouring Plague (which can crit in Forever 1.60!) for free massive burst."
    },
    "Mind Flay": {
      meta: "Talent (Shadow) • Lv 25 • Channeled (3 sec)",
      desc: "Assault the target's mind with Shadow energy, causing Shadow damage over 3 sec and slowing their movement speed by 50%.",
      tip: "Your primary kiting tool vs Warriors/Rogues and main filler post-40 (50% cheaper in Shadowform!)."
    },
    "Blackout": {
      meta: "Talent (5/5 Shadow) • Passive",
      desc: "Gives your Shadow damage spells a 10% chance to stun the target for 3 sec.",
      tip: "Procs off Shadow Word: Pain, Mind Flay, Mind Blast, Devouring Plague, AND Undead Touch of Weakness!"
    }
  },

  // ==================== ZONES & DUNGEONS ====================
  dungeons: {
    "Ragefire Chasm": {
      meta: "Classic Dungeon • Lv 13–18 • Orgrimmar (Cleft of Shadow)",
      desc: "Fastest Horde starter dungeon. Grab all 5 quests in Orgrimmar, Undercity (Varimathras), and Thunder Bluff before entering.",
      loot: "Cursed Felblade Robe, Sash of the Burning Heart, Featherbead Pants (Quest), Gloves of the Moon (Quest)."
    },
    "Hall of Thanes": {
      meta: "NEW Forever 1.60 Dungeon • Lv 13–18",
      desc: "Brand-new WoW Forever early leveling dungeon. Remember Forever's rule: do 1 full quest-driven clear for huge quest XP rather than trash grinding.",
      loot: "Forever-tuned caster quest rewards & cloth upgrades."
    },
    "Ruins of Lordaeron": {
      meta: "NEW Forever 1.60 Dungeon • Lv 15–20 • Tirisfal / Undercity",
      desc: "Brand-new WoW Forever dungeon right outside Undercity! Super convenient for Undead Priests with rich lore and boosted dungeon quest XP.",
      loot: "Forever-tuned Lv 16–20 caster robes, necks, and quest blues."
    },
    "Wailing Caverns": {
      meta: "Classic Dungeon • Lv 17–24 • Northern Barrens (46.0, 36.4)",
      desc: "Essential single quest-clear for Crescent Staff (Leaders of the Fang) and Talbar Mantle (The Glowing Shard from Mutanus).",
      loot: "Crescent Staff (Quest), Talbar Mantle (Quest), Robe of the Moccasin, Crystalline Cuffs."
    },
    "Shadowfang Keep": {
      meta: "Classic Dungeon • Lv 22–28 • Silverpine Forest (44.8, 67.8)",
      desc: "Caster paradise right in Undead territory! Grab 'Arugal Must Die' in Sepulcher before entering.",
      loot: "Robes of Arugal, Belt of Arugal, Feline Mantle (+10 Spi), Seal of Sylvanas (Quest)."
    },
    "Blackfathom Deeps": {
      meta: "Classic Dungeon • Lv 22–28 • Ashenvale (14.5, 14.3)",
      desc: "MANDATORY run for Shadow Priests! Pick up 'Blackfathom Villainy' (Thunder Bluff) and 'Allegiance to the Old Gods' (Zoram'gar Outpost).",
      loot: "Gravestone Scepter (29 DPS Wand — Quest!), Rod of the Sleepwalker, Deep Fathom Ring (Quest)."
    },
    "Excavation Site": {
      meta: "NEW Forever 1.60 Dungeon • Lv 24–29",
      desc: "New WoW Forever mid-20s dungeon bridging BFD and Razorfen Kraul with boosted quest XP.",
      loot: "Forever-tuned Lv 25–29 caster gear & quest rewards."
    },
    "City of Dalaran": {
      meta: "NEW Forever 1.60 Dungeon • Lv 28–33 • Alterac / Hillsbrad",
      desc: "Brand-new WoW Forever dungeon in the classic Dalaran crater region! Amazing caster theme and quest XP.",
      loot: "Forever-tuned cloth hoods, bracers, and caster staffs."
    },
    "Scarlet Monastery": {
      meta: "Classic Dungeon (4 Wings) • Lv 30–40 • Tirisfal Glades (85.3, 32.1)",
      desc: "Right next to Undercity! Grab 'Into The Scarlet Monastery' from Varimathras (Undercity) for a guaranteed blue reward.",
      loot: "Hypnotic Blade, Illusionary Rod, Deadman's Hand (PvP Ring!), Mantle/Robe of Doan, Whitemane's Chapeau, Triune Amulet."
    },
    "The Drowned City": {
      meta: "NEW Forever 1.60 Dungeon • Lv 35–40",
      desc: "New WoW Forever dungeon right before your Level 40 Shadowform spike. Loaded with awesome Priest/caster cloth loot!",
      loot: "Robe of the Drowned, Bloodspine Staff, Priestess Cloak, Ritual-Binder's Gloves, Briny Sash, Knucklebone Ring."
    },
    "Krol'dok": {
      meta: "NEW Forever 1.60 Dungeon • Lv 40–45",
      desc: "New WoW Forever early-40s dungeon. Incredible Shadow Priest loot table right after you unlock Shadowform!",
      loot: "Shadowlight Athame (Dagger), Shadecaster's Leggings, Chain of the Corruptor, Band of Bossman."
    },
    "Zul'Farrak": {
      meta: "Classic Dungeon • Lv 44–48 • Tanaris (38.6, 20.0)",
      desc: "6 huge quests (Gadgetzan + Hinterlands + Shimmering Flats). Do 1 complete quest clear for almost a full level of XP + Carrot on a Stick!",
      loot: "Carrot on a Stick (Quest), Zum'rah's Vexing Cane, Bad Mojo Mask."
    },
    "Alcaz Prison": {
      meta: "NEW Forever 1.60 Dungeon • Lv 48–53 • Dustwallow Marsh (Alcaz Island)",
      desc: "Brand-new WoW Forever late-40s dungeon! Packed with caster upgrades right before BRD.",
      loot: "Tidesong Wand, Alcaz Willcrusher, Grips of Control, Girdle of Extracted Answers, Wrex's Pinky Ring."
    },
    "Blackrock Depths": {
      meta: "Classic Dungeon • Lv 52–60 • Blackrock Mountain",
      desc: "Swap to your Discipline (Penance) Dual Spec for instant Arena/Angerforge/Emperor groups! Communicate rolling on Shadow gear upfront.",
      loot: "Ban'thok Sash (+1% Hit!), Hands of Power, Spritecaster Cape, Omnicast Boots, Eye of Orgrimmar (Quest)."
    },
    "Blackmaw Hold": {
      meta: "NEW Forever 1.60 Dungeon • Lv 55–60 • Ursolan Quest Chain",
      desc: "New WoW Forever endgame leveling dungeon! Start the Blackmaw Counter-Offensive chain in Ursolan for 'Blackmaw Reclamation' rewards.",
      loot: "Forever 1.60 pre-raid caster armor & quest rewards."
    },
    "Shaper's Terrace": {
      meta: "NEW Forever 1.60 Dungeon • Lv 58–60",
      desc: "New WoW Forever Lv 60 dungeon with Horde quests directly in Undercity! Grab 'The Dark Crystal' (Master Apothecary Faranell, Undercity 47.4, 70.3) and 'Essence of Seeping Slimes' (Chemist Fuely, 47.2, 72.4).",
      loot: "Forever 1.60 pre-raid BiS caster & Shadow quest rewards."
    }
  }
};
