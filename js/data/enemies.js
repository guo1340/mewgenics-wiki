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
      "old-forest"
    ]
  },
  {
    "id": "crypt-king",
    "name": "Dybbuk",
    "example": {
      "topic": "Where will the next hit land?",
      "summary": "We couldn’t verify Crypt King or its loot. Learn how to hit Dybbuk after a backflip and check the Boneyard boss rewards.",
      "lead": "We couldn’t verify a Crypt King fight or a Whisker of the Empress drop in the desktop 1.1 boss and item records. Don’t plan a run around that reward. If you’re fighting Dybbuk in the Boneyard, check the open tiles around the boss before you attack.",
      "sections": [
        [
          "Leave room in the attack area",
          "Dybbuk can backflip to a free adjacent tile when you target it. A weak opening hit won’t exhaust its dodges. It can flip again on your next attack. An area attack can still connect if it covers the landing tile."
        ],
        [
          "Try a fight with one opening",
          "Label three tiles A, B and C from left to right. Dybbuk stands on B and the only legal landing tile is C. Assume it can backflip and your attack resolves on the tiles you picked. A hit covering just B misses after the flip. An attack covering A and B also misses. Choose one covering B and C to catch the landing."
        ],
        [
          "What if a second tile opens?",
          "If A becomes a second possible landing spot, B and C leave one exit uncovered. Look for an attack that includes all three tiles. If Dybbuk is Immobile, it can’t backflip, so you can aim at B without covering either exit."
        ],
        [
          "Check the reward list",
          "Coffin Armor and Dybbuk’s Rib are possible rewards for defeating Dybbuk. We’ve withdrawn the old Crypt King loot list, including Phoenix Feather."
        ]
      ],
      "next": [
        "Read the Whisker of the Empress correction",
        "/items/whisker-of-the-empress/"
      ],
      "sources": [
        {
          "label": "Boss roster",
          "url": "https://mewgenics.wiki.gg/wiki/Bosses"
        },
        {
          "label": "Item catalogue",
          "url": "https://mewgenics.wiki.gg/wiki/Items"
        },
        {
          "label": "Boneyard unlock, events and boss",
          "url": "https://mewgenics.wiki.gg/wiki/Boneyard"
        },
        {
          "label": "Dybbuk’s backflip and area attacks",
          "url": "https://mewgenics.wiki.gg/wiki/Dybbuk"
        },
        {
          "label": "Backflip timing and Immobile",
          "url": "https://mewgenics.wiki.gg/wiki/Backflip_(Status)"
        },
        {
          "label": "Dybbuk behavior and reward data",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/characters/bosses"
        },
        {
          "label": "DybbukBackflipDodge movement data",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/abilities/special_enemy_abilities"
        },
        {
          "label": "Boss reward table",
          "url": "https://mewgenics.wiki.gg/wiki/Boss_items"
        },
        {
          "label": "Desktop version history and the 1.1 release",
          "url": "https://mewgenics.wiki.gg/wiki/Version_History"
        },
        {
          "label": "Steam notes for the separate Butch Jobs 1.2 beta",
          "url": "https://store.steampowered.com/news/app/686060/view/687524885344290634"
        }
      ],
      "reviewed": "2026-12-18"
    }
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
