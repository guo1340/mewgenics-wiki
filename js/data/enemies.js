(function(root){
  root.WikiData = root.WikiData || {};
  root.WikiData["enemies"] = [
  {
    "id": "rat",
    "name": "Rat",
    "type": "physical",
    "hp": 8,
    "speed": 5,
    "threat": "low",
    "attacks": [
      "Bite (3 dmg)"
    ],
    "drops": [
      "Rat Tail",
      "Common Treat"
    ],
    "tactics": "Swarms in 3+. Pick them off with cleave attacks. Dangerous in groups due to action economy.",
    "locations": [
      "backyard",
      "sunken-crypt"
    ]
  },
  {
    "id": "cursed-crow",
    "name": "Cursed Crow",
    "type": "dark",
    "hp": 14,
    "speed": 6,
    "threat": "medium",
    "attacks": [
      "Peck (4 dmg, applies Curse)"
    ],
    "drops": [
      "Black Feather",
      "Cursed Idol (rare)"
    ],
    "tactics": "Flying — ignores rough terrain. Kill it before it Curses your healer.",
    "locations": [
      "old-forest",
      "sunken-crypt"
    ]
  },
  {
    "id": "fire-imp",
    "name": "Boomer",
    "example": {
      "topic": "Where is it safe to land the last hit?",
      "summary": "Check the eight tiles around a Boomer before a finishing blow. Learn which allies can take damage from its death explosion.",
      "lead": "A Boomer explodes when it dies. Move vulnerable cats clear of the eight surrounding tiles before landing the last hit, including the four corners.",
      "sections": [
        [
          "Why this link mentions Fire Imp",
          "The old link used the name Fire Imp. We couldn’t verify that name in the published enemy list or enemy data. This desktop 1.1 example covers a separately documented enemy, the Boomer. Check the name in your battle before using this plan."
        ],
        [
          "Check the death trigger",
          "You can meet a Boomer in the Sewers. A regular one has 15 maximum HP. Its death explosion deals 5 base damage and applies 1 knockback to nearby units, including other enemies. The trigger is death, so a wounded Boomer that survives your attack has not triggered this effect."
        ],
        [
          "Count the corners too",
          "Picture a clear three-by-three square with the Boomer in the middle. Every other tile in that square is in the blast. A cat one tile up and one tile right is inside. A cat two tiles straight to the right is outside this initial blast."
        ],
        [
          "Who needs to move?",
          "Suppose a cat on the diagonal has 6 HP and another beside the Boomer has 5 HP. With no protection, modifiers or secondary damage, the first would have 1 HP left. The second would reach 0. Move the 5 HP cat out first. If a finishing hit pushes the Boomer, count the tiles again around its new position."
        ]
      ],
      "next": [
        "Check which cat acts next",
        "/cats/tornado/"
      ],
      "sources": [
        {
          "label": "Enemy roster by chapter",
          "url": "https://mewgenics.wiki.gg/wiki/Enemies"
        },
        {
          "label": "Boomer stats, death explosion and positioning",
          "url": "https://mewgenics.wiki.gg/wiki/Boomer"
        },
        {
          "label": "BoomerCat and its death trigger",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/characters/cat_enemies"
        },
        {
          "label": "BoomerCatExplode targeting, damage and knockback",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/abilities/special_enemy_abilities"
        },
        {
          "label": "Other published enemy records",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/characters/enemies"
        },
        {
          "label": "Small enemy records",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/characters/small_enemies"
        },
        {
          "label": "Health and the zero HP threshold",
          "url": "https://mewgenics.wiki.gg/wiki/Battle"
        },
        {
          "label": "Desktop version history and the 1.1 release branch",
          "url": "https://mewgenics.wiki.gg/wiki/Version_History"
        },
        {
          "label": "Steam announcement for the separate Butch Jobs 1.2 beta",
          "url": "https://store.steampowered.com/news/app/686060/view/687524885344290634"
        }
      ],
      "reviewed": "2026-12-17"
    }
  },
  {
    "id": "tree-husk",
    "name": "Tree Husk",
    "type": "earth",
    "hp": 45,
    "speed": 2,
    "threat": "high",
    "attacks": [
      "Slam (8 dmg)",
      "Root (applies Root)"
    ],
    "drops": [
      "Bark Plate",
      "Mossy Cloak (rare)"
    ],
    "tactics": "This enemy kills more new runs than most bosses. The danger is not burst damage — it is getting locked into long fights where Root prevents repositioning. Fire comps destroy it quickly before the sustain becomes overwhelming.",
    "community": "Community considers this the \"tutorial's final exam.\" Players underestimate it because it looks slow.",
    "commonMistakes": "Bringing defensive builds makes fights drag out. Offense wins against Tree Husk.",
    "locations": [
      "old-forest"
    ]
  },
  {
    "id": "ghost-cat",
    "name": "Ghost Cat",
    "type": "dark",
    "hp": 18,
    "speed": 6,
    "threat": "medium",
    "attacks": [
      "Phase Strike (6 dmg, ignores armor)"
    ],
    "drops": [
      "Spectral Whisker",
      "Gravekeeper Mask (rare)"
    ],
    "tactics": "Phases through walls. Light damage breaks its phase shift.",
    "locations": [
      "sunken-crypt"
    ]
  },
  {
    "id": "sand-wyrm",
    "name": "Sand Wyrm",
    "type": "earth",
    "hp": 60,
    "speed": 4,
    "threat": "high",
    "attacks": [
      "Burrow",
      "Eruption (10 AoE dmg)"
    ],
    "drops": [
      "Wyrm Scale",
      "Silver Whisker (rare)"
    ],
    "tactics": "Burrows then re-emerges. Track its tile telegraph and move before it surfaces.",
    "locations": [
      "ember-wastes"
    ]
  },
  {
    "id": "moss-pup",
    "name": "Moss Pup",
    "type": "earth",
    "hp": 12,
    "speed": 4,
    "threat": "low",
    "attacks": [
      "Tackle (3 dmg)"
    ],
    "drops": [
      "Moss Tuft"
    ],
    "tactics": "Mostly harmless solo. Tutorial-tier.",
    "locations": [
      "old-forest",
      "backyard"
    ]
  },
  {
    "id": "crypt-king",
    "name": "Crypt King",
    "type": "dark",
    "hp": 120,
    "speed": 4,
    "threat": "boss",
    "attacks": [
      "Mass Curse",
      "Skeleton Summon (x2)",
      "Soul Drain (8 dmg, heals self)"
    ],
    "drops": [
      "Whisker of the Empress (rare)",
      "Phoenix Feather"
    ],
    "tactics": "The fight that teaches players why action economy matters. Most failed attempts spiral because the summons overwhelm positioning. Veteran players usually prioritize stability and cleanse effects over greedy burst setups here.",
    "meta": "Summon mechanics changed in v0.6, making action economy management critical.",
    "community": "Players debate whether Crypt King's healing is overtuned. Most agree phase prioritization matters more than the boss itself.",
    "commonMistakes": "Ignoring summons to focus the boss. The action overflow kills you before healing does.",
    "locations": [
      "sunken-crypt"
    ]
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
