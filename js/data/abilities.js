(function(root){
  root.WikiData = root.WikiData || {};
  root.WikiData["abilities"] = [
  {
    "id": "fireball",
    "name": "Fireball",
    "type": "fire",
    "cost": 3,
    "range": 3,
    "damage": 8,
    "effects": [
      "burn"
    ],
    "description": "Hurl a ball of flame at a target tile. Applies Burn for 3 turns.",
    "tip": "This is the core of most beginner fire builds. Soak applies before damage calculation, meaning Fireball can instantly delete enemies before Burn even matters. Still one of the best AP-to-damage ratios in the game.",
    "meta": "Essential for Old Forest clears. Early-game meta revolves around Soak + Fireball chains."
  },
  {
    "id": "singe",
    "name": "Singe",
    "type": "fire",
    "cost": 1,
    "range": 1,
    "damage": 4,
    "effects": [
      "burn"
    ],
    "description": "Cheap melee attack. 50% chance to apply Burn.",
    "tip": "Filler ability for 1 AP turns."
  },
  {
    "id": "heal-lick",
    "name": "Heal Lick",
    "type": "water",
    "cost": 2,
    "range": 1,
    "damage": 0,
    "effects": [
      "heal-10"
    ],
    "description": "Restore 10 HP to a friendly cat.",
    "tip": "Cleanses Burn as a side effect."
  },
  {
    "id": "soak",
    "name": "Soak",
    "type": "water",
    "cost": 2,
    "range": 4,
    "damage": 2,
    "effects": [
      "soak"
    ],
    "description": "Drench a target tile. Targets there take +50% fire damage.",
    "tip": "Throw it on a cluster, then Fireball through it."
  },
  {
    "id": "stone-skin",
    "name": "Stone Skin",
    "type": "earth",
    "cost": 2,
    "range": 0,
    "damage": 0,
    "effects": [
      "armor-5"
    ],
    "description": "+5 defense for 2 turns. Self-cast.",
    "tip": "Pop before drawing a boss's opening attack."
  },
  {
    "id": "thump",
    "name": "Thump",
    "type": "physical",
    "cost": 2,
    "range": 1,
    "damage": 9,
    "effects": [
      "knockback-1"
    ],
    "description": "Heavy melee strike. Pushes target 1 tile.",
    "tip": "Knock enemies into hazard tiles for bonus damage."
  },
  {
    "id": "shadow-step",
    "name": "Shadow Step",
    "type": "dark",
    "cost": 1,
    "range": 4,
    "damage": 0,
    "effects": [
      "stealth-1"
    ],
    "description": "Teleport to any tile within range. Stealthed for 1 turn.",
    "tip": "Many experienced players consider Shadow Step stronger than several legendary abilities because positioning wins fights more consistently than raw stats. Also lets fragile carries bypass frontline enemies entirely.",
    "meta": "Action economy changed in v0.7, making positioning control worth more than burst damage.",
    "community": "Debate exists whether Shadow Step is overtuned. Most agree it's the best 1-cost ability in the game."
  },
  {
    "id": "curse-claw",
    "name": "Curse Claw",
    "type": "dark",
    "cost": 2,
    "range": 1,
    "damage": 5,
    "effects": [
      "curse"
    ],
    "description": "Melee strike that applies Curse for 3 turns.",
    "tip": "Cursed enemies receive 25% less healing — devastating against bosses."
  },
  {
    "id": "lucky-strike",
    "name": "Lucky Strike",
    "type": "physical",
    "cost": 2,
    "range": 1,
    "damage": 6,
    "effects": [
      "crit-100"
    ],
    "description": "Always crits. Damage scales with the user's Luck stat.",
    "tip": "Stack Lucky Bell and Cursed Idol for absurd numbers."
  },
  {
    "id": "gust",
    "name": "Gust",
    "type": "wind",
    "class": "Mage",
    "cost": 3,
    "range": 5,
    "damage": 0,
    "effects": [
      "Knockback 1"
    ],
    "upgrade": {
      "name": "Gust+",
      "knockback": 3
    },
    "lastUpdated": "2026-12-17",
    "description": "Gust is a 3-mana Mage spell. It pushes each unit beside the chosen tile outward by one space. Gust+ pushes three spaces. Neither deals direct damage.",
    "sources": [
      {
        "label": "Gust and Gust+ targeting diagrams",
        "site": "The Mewgenics Wiki",
        "url": "https://mewgenics.wiki.gg/wiki/Gust"
      },
      {
        "label": "Mage ability data for Gust and Gust2",
        "site": "The Mewgenics Wiki",
        "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/abilities/mage_abilities"
      },
      {
        "label": "Gust cost, element and base range",
        "site": "MewgenicsWiki.org",
        "url": "https://mewgenicswiki.org/wiki/abilities/gust-1"
      },
      {
        "label": "Base and upgraded knockback",
        "site": "JustGameGuides",
        "url": "https://justgameguides.com/game/mewgenics/abilities/gust"
      }
    ]
  },
  {
    "id": "bless",
    "name": "Bless",
    "type": "light",
    "cost": 2,
    "range": 3,
    "damage": 0,
    "effects": [
      "cleanse",
      "heal-5"
    ],
    "description": "Removes one negative status from an ally and heals 5 HP.",
    "tip": "The only reliable Curse remover before Crypts."
  },
  {
    "id": "root-bind",
    "name": "Root Bind",
    "type": "earth",
    "cost": 3,
    "range": 2,
    "damage": 3,
    "effects": [
      "root-2"
    ],
    "description": "Roots the target for 2 turns. They cannot move.",
    "tip": "Lock down ranged enemies to safely close the distance."
  },
  {
    "id": "foresee",
    "name": "Foresee",
    "type": "dark",
    "cost": 4,
    "range": 0,
    "damage": 0,
    "effects": [
      "foresee"
    ],
    "description": "Once per fight, undo a missed attack from any ally.",
    "tip": "Save it for the boss's key turn."
  },
  {
    "id": "death-mark",
    "name": "Death Mark",
    "type": "dark",
    "cost": 4,
    "range": 4,
    "damage": 0,
    "effects": [
      "marked"
    ],
    "description": "Mark a target. The next attack on it deals double damage and ignores armor.",
    "tip": "This ability is responsible for most absurd damage screenshots in the community. Mark into crit scaling can outright skip boss phases if set up correctly.",
    "meta": "Critical hit interactions changed in v0.6, making Death Mark + Lucky Strike even more dominant.",
    "community": "Some argue this combo trivializes boss encounters and should receive a cooldown.",
    "synergies": [
      "goldie",
      "lucky-strike",
      "lucky-bell"
    ]
  },
  {
    "id": "tail-whip",
    "name": "Tail Whip",
    "type": "physical",
    "cost": 1,
    "range": 1,
    "damage": 3,
    "effects": [],
    "description": "Light melee strike. No effect, but cheap.",
    "tip": "Burn extra AP at the end of a turn so it isn't wasted."
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
