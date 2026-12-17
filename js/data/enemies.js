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
    "name": "Fire Imp",
    "type": "fire",
    "hp": 20,
    "speed": 4,
    "threat": "medium",
    "attacks": [
      "Singe (5 dmg)",
      "Self-Detonate at <5 HP (12 AoE dmg)"
    ],
    "drops": [
      "Ember",
      "Ember Charm (rare)"
    ],
    "tactics": "This entry is unverified. Check the enemy tooltip before moving in close.",
    "locations": [
      "ember-wastes"
    ]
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
