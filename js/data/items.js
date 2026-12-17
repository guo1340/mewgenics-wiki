(function(root){
  root.WikiData = root.WikiData || {};
  root.WikiData["items"] = [
  {
    "id": "spiked-collar",
    "name": "Spiked Collar",
    "slot": "neck",
    "rarity": "common",
    "effects": [
      "+3 attack"
    ],
    "description": "A practical collar with sharp metal studs. Adds bite to a swipe.",
    "drop": "Unverified"
  },
  {
    "id": "lucky-bell",
    "name": "Lucky Bell",
    "slot": "neck",
    "rarity": "uncommon",
    "effects": [
      "+10% crit chance",
      "+5 luck"
    ],
    "description": "A tiny bell that rings just before something good happens.",
    "drop": "Treat chests"
  },
  {
    "id": "tuna-treat",
    "name": "Tuna Treat",
    "slot": "consumable",
    "rarity": "common",
    "effects": [
      "+15 HP"
    ],
    "description": "A reliable, oily snack. Cats love it. Floors don't.",
    "drop": "Common loot"
  },
  {
    "id": "catnip",
    "name": "Small Catnip Baggy",
    "slot": "consumable",
    "rarity": "common",
    "effects": [
      "Gain 7 mana",
      "1 use"
    ],
    "example": {
      "topic": "Which Catnip covers a spell?",
      "summary": "Check the mana gap before spending a Catnip Baggy. Compare small and large bags, a Kilo of Catnip and pickups on the ground.",
      "lead": "Subtract the mana you have from the cost of the spell. For a gap of 1 to 7, a Small Catnip Baggy covers the difference if the cat has a use available and enough room under its mana cap.",
      "sections": [
        [
          "Read the name before you spend it",
          "On desktop 1.1, the Small Catnip Baggy gives the wearer 7 mana and the Large Catnip Baggy gives 12. Both are common consumables with one use. The rarer Kilo of Catnip fills the wearer’s mana to its maximum."
        ],
        [
          "What if the spell costs 10?",
          "Imagine a cat with 3 mana, a cap of 15 and an available 10-mana spell. The small bag brings it to exactly 10, leaving zero after the cast. The large bag brings it to 15 and leaves 5. If you can choose which bag to equip and only need that one cast, I’d use the small one."
        ],
        [
          "Check the limit first",
          "At 2 mana the small bag only gets you to 9. At a cap of 9 even a full refill cannot pay 10. Under ordinary rules 3 Charisma gives a cap of 9 and 5 gives 15. Check for effects that change costs or remove the cap. If you already have enough mana, save the item."
        ],
        [
          "Did you find it on a tile?",
          "A Catnip pickup gives 2 mana when eaten. Medium Catnip gives 4 and Big Catnip gives 6. In the 3-mana example even the biggest pickup leaves you 1 short. Check the item name before planning your cast."
        ]
      ],
      "next": [
        "Get a Small Catnip Baggy on The Path",
        "/locations/backyard/"
      ],
      "sources": [
        {
          "label": "Small bag use and acquisition",
          "url": "https://mewgenics.wiki.gg/wiki/Small_Catnip_Baggy"
        },
        {
          "label": "Large bag use",
          "url": "https://mewgenics.wiki.gg/wiki/Large_Catnip_Baggy"
        },
        {
          "label": "Kilo and full recovery",
          "url": "https://mewgenics.wiki.gg/wiki/Kilo_of_Catnip"
        },
        {
          "label": "Bag sizes and item charges",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/items/consumables"
        },
        {
          "label": "Mana gain and full refill effects",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/abilities/consumable_item_abilities"
        },
        {
          "label": "Maximum mana, Charisma and exceptions",
          "url": "https://mewgenics.wiki.gg/wiki/Mana"
        },
        {
          "label": "Catnip on the ground",
          "url": "https://mewgenics.wiki.gg/wiki/Pickups"
        },
        {
          "label": "Pickup values by size",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/characters/pickups"
        },
        {
          "label": "Desktop 1.1 version history",
          "url": "https://mewgenics.wiki.gg/wiki/Version_History"
        },
        {
          "label": "Steam notes for the separate Butch Jobs 1.2 beta",
          "url": "https://store.steampowered.com/news/app/686060/view/687524885344290634"
        }
      ],
      "reviewed": "2026-12-17"
    }
  },
  {
    "id": "cursed-idol",
    "name": "Cursed Idol",
    "slot": "held",
    "rarity": "rare",
    "effects": [
      "+5 magic",
      "-2 luck"
    ],
    "description": "Cold to the touch. Hums when no one is looking.",
    "drop": "Sunken Crypt"
  },
  {
    "id": "mossy-cloak",
    "name": "Mossy Cloak",
    "slot": "body",
    "rarity": "uncommon",
    "effects": [
      "+2 defense",
      "Heal 1 HP per turn"
    ],
    "description": "Smells like a damp basement. The smell is regrowth.",
    "drop": "Old Forest"
  },
  {
    "id": "silver-whisker",
    "name": "Silver Whisker",
    "slot": "held",
    "rarity": "epic",
    "effects": [
      "+15% magic damage",
      "+1 ability range"
    ],
    "description": "Plucked from a cat that no longer exists. Better not to ask.",
    "drop": "Boss reward"
  },
  {
    "id": "ember-charm",
    "name": "Ember Charm",
    "slot": "neck",
    "rarity": "rare",
    "effects": [
      "+20% fire damage",
      "Immune to Burn"
    ],
    "description": "A tiny charm shaped like a flame. Warm even in winter.",
    "drop": "Ember Wastes"
  },
  {
    "id": "tide-charm",
    "name": "Water Feeder",
    "slot": "neck",
    "rarity": "common",
    "effects": [
      "+1 Health Regen",
      "Wet at turn start"
    ],
    "alias": "Tide Charm",
    "example": {
      "topic": "Will it save a cat from Burn?",
      "summary": "Compare Burn damage at turn start with the Water Feeder’s later healing. Check when Wet helps and when it risks a freeze.",
      "lead": "Check the cat’s HP before you end the previous turn. Burn damage lands before the Water Feeder applies Wet. Its extra healing comes at the end of the wearer’s turn.",
      "sections": [
        [
          "Which neck item are you holding?",
          "This page used to describe a Tide Charm. We couldn’t verify that name or a water damage bonus in the desktop 1.1 item list or neck equipment records. Water Feeder is a separate common neck item that adds 1 Health Regen and makes the wearer Wet at the start of its turn."
        ],
        [
          "Can the cat reach the heal?",
          "Count 1 damage per Burn stack. Suppose the cat has 3 HP, Burn 2 and no other regeneration. With no other damage, healing or modifiers, it falls to 1 HP first. If it finishes its turn safely, the extra regeneration brings it to 2 HP."
        ],
        [
          "When one less HP matters",
          "With 2 HP and the same Burn 2, the cat reaches zero and goes down before that recovery. If an ally can act first, get the cat above 2 HP or clear the Burn. At 3 HP, another point of damage before recovery would still down it."
        ],
        [
          "Check the next threat",
          "Wet lets a unit conduct electricity. Ice can freeze a Wet unit. I would look at the next enemy’s attack and the weather before equipping this for the heal. If you also carry a Water Bottle, becoming Wet this way alone will not refill it."
        ]
      ],
      "next": [
        "Check what refills the Water Bottle",
        "/cats/sprinkles/"
      ],
      "sources": [
        {
          "label": "Item list and neck equipment",
          "url": "https://mewgenics.wiki.gg/wiki/Items"
        },
        {
          "label": "Water Feeder and neck item data",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/items/neck_items"
        },
        {
          "label": "Water Feeder timing, Burn and weather",
          "url": "https://mewgenics.wiki.gg/wiki/Water_Feeder"
        },
        {
          "label": "Burn stacks and damage",
          "url": "https://mewgenics.wiki.gg/wiki/Burn_(Status)"
        },
        {
          "label": "Health Regen at turn end",
          "url": "https://mewgenics.wiki.gg/wiki/Stats"
        },
        {
          "label": "What happens at zero HP",
          "url": "https://mewgenics.wiki.gg/wiki/Battle"
        },
        {
          "label": "Wet, electricity and Ice",
          "url": "https://mewgenics.wiki.gg/wiki/Wet_(Status)"
        },
        {
          "label": "Water Bottle refill conditions",
          "url": "https://mewgenics.wiki.gg/wiki/Water_Bottle"
        },
        {
          "label": "Desktop 1.1 version history",
          "url": "https://mewgenics.wiki.gg/wiki/Version_History"
        },
        {
          "label": "Steam notes for the separate Butch Jobs 1.2 beta",
          "url": "https://store.steampowered.com/news/app/686060/view/687524885344290634"
        }
      ],
      "reviewed": "2026-12-17"
    }
  },
  {
    "id": "gravekeeper-mask",
    "name": "Gravekeeper Mask",
    "slot": "head",
    "rarity": "epic",
    "effects": [
      "+3 magic",
      "Inflict Curse on melee hit"
    ],
    "description": "Found buried with someone who wasn't buried.",
    "drop": "Sunken Crypt"
  },
  {
    "id": "feather-bow",
    "name": "Feather Bow",
    "slot": "neck",
    "rarity": "common",
    "effects": [
      "+1 speed",
      "-1 attack"
    ],
    "description": "Pretty. Mostly cosmetic. The speed bonus isn't.",
    "drop": "Common loot"
  },
  {
    "id": "iron-collar",
    "name": "Iron Collar",
    "slot": "neck",
    "rarity": "uncommon",
    "effects": [
      "+5 defense",
      "-1 speed"
    ],
    "description": "Heavy. Makes a dull clinking sound when the cat moves.",
    "drop": "Old Forest, Mines"
  },
  {
    "id": "salmon-supreme",
    "name": "Salmon Supreme",
    "slot": "consumable",
    "rarity": "rare",
    "effects": [
      "Full HP heal",
      "Cleanse all"
    ],
    "description": "A whole salmon. Hand-prepared. Disappears in seconds.",
    "drop": "Rare drops, shops"
  },
  {
    "id": "phoenix-feather",
    "name": "Phoenix Feather",
    "slot": "held",
    "rarity": "legendary",
    "effects": [
      "Revive once at 50% HP"
    ],
    "description": "A feather that has already burned. Once.",
    "drop": "Ember Wastes — boss only"
  },
  {
    "id": "whisker-of-the-empress",
    "name": "Whisker of the Empress",
    "slot": "held",
    "rarity": "legendary",
    "effects": [
      "+25% all damage",
      "Death Mark on first hit"
    ],
    "description": "Plucked under a black moon. Now it watches you.",
    "drop": "Defeat Midnight Empress"
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
