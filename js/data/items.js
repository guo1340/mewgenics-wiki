(function(root){
  root.WikiData = root.WikiData || {};
  root.WikiData["items"] = [
  {
    "id": "spiked-collar",
    "name": "Spiked Collar",
    "slot": "neck",
    "rarity": "uncommon",
    "effects": [
      "+2 Thorns"
    ],
    "example": {
      "topic": "How contact damage works",
      "summary": "Spiked Collar is an uncommon neck item. The wearer starts battle with two Thorns. The earlier attack bonus listed here was incorrect.",
      "lead": "Spiked Collar is an uncommon neck item. The wearer starts battle with two Thorns. The earlier attack bonus listed here was incorrect.",
      "sections": [
        [
          "Count contacts instead of attacks",
          "Thorns deals one point of damage per stack to a unit that makes contact with the wearer. With only the collar’s two stacks and no modifiers, one qualifying contact deals two damage to the other unit. Two separate contacts with the stacks unchanged deal four in total."
        ],
        [
          "Who should wear it?",
          "Compare a cat you intend to keep behind cover with a frontliner likely to take contact hits. If the first cat avoids contact throughout the fight, the collar contributes zero contact damage there. On the frontliner, check how much health the cat can spare. Retaliation alone does not establish that the trade is safe."
        ],
        [
          "Check the tooltip",
          "Look for the neck slot, uncommon rarity and two Thorns. Do not add two to the damage preview of every attack. We have no verified farming location to recommend."
        ]
      ],
      "next": [
        "Compare neck equipment",
        "/items/"
      ],
      "kind": "Equipment",
      "reviewed": "2026-12-18",
      "sources": [
        {
          "label": "Spiked Collar",
          "url": "https://mewgenics.wiki.gg/wiki/Spiked_Collar"
        },
        {
          "label": "Thorns (Status)",
          "url": "https://mewgenics.wiki.gg/wiki/Thorns_(Status)"
        },
        {
          "label": "Mewgenics Wiki:Gon/items/neck items",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/items/neck_items"
        }
      ]
    }
  },
  {
    "id": "lucky-bell",
    "name": "Lucky Bell",
    "correction": {
      "heading": "Check the source of a critical hit",
      "body": "We could not substantiate the old claims about critical chance or luck. If a number changed, compare the same cat before and after equipping the item and include the neck slot tooltip.",
      "slug": "neck_items",
      "label": "Compare neck items"
    }
  },
  {
    "id": "tuna-treat",
    "name": "Tuna Treat",
    "correction": {
      "heading": "Do not budget a heal from this listing",
      "body": "The old fixed heal was unsupported. To report a healing consumable, include its remaining uses and the target’s health before and after use. A nearly full health bar can hide part of a heal.",
      "slug": "consumables",
      "label": "Compare consumables"
    }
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
    "slot": "unverified",
    "rarity": "unverified",
    "effects": [
      "Check identification"
    ],
    "correction": {
      "heading": "Compare the Golden Idol tooltip",
      "body": "The published cursed item data lists Golden Idol as a trinket that turns into coins on returning home. If that matches your tooltip, look for Golden Idol in the item data. The shared word “idol” alone cannot identify a drop.",
      "slug": "cursed_items",
      "label": "Golden Idol in the cursed item data"
    }
  },
  {
    "id": "mossy-cloak",
    "name": "Mossy Cloak",
    "slot": "unverified",
    "rarity": "unverified",
    "effects": [
      "Check identification"
    ],
    "correction": {
      "heading": "Check the slot and the two bonuses",
      "body": "If your cloak goes in the neck slot, look for the exact name. Thief's Cloak is a rare neck item with +10% dodge chance and +10% critical chance. A healing effect would not match that entry.",
      "slug": "armor_sets",
      "label": "Thief's Cloak in the equipment data"
    }
  },
  {
    "id": "silver-whisker",
    "name": "Silver Whisker",
    "correction": {
      "heading": "Check range and damage separately",
      "body": "The previous spell damage and range bonuses are unsupported. Include the exact spell, its targeting preview and the equipped tooltip if you see this name.",
      "slug": "trinkets",
      "label": "Compare trinkets"
    }
  },
  {
    "id": "ember-charm",
    "name": "Ember Charm",
    "slot": "unverified",
    "rarity": "unverified",
    "effects": [
      "Check identification"
    ],
    "correction": {
      "heading": "Does Ember protect the wearer?",
      "body": "Look for Ember in the trinket slot. This uncommon item adds 1 damage and 1 Burn to Fire Element attacks. If you want protection, check your active set bonus before stepping into danger. Fire immunity appears under the Molten set bonus. The Ember tooltip alone gives you no reason to expect it.",
      "slug": "trinkets",
      "label": "Ember in the trinket data",
      "more": "Ember",
      "link": "Ember and the Molten bonus"
    }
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
    "slot": "unverified",
    "rarity": "unverified",
    "effects": [
      "Check identification"
    ],
    "correction": {
      "heading": "Check the mask name and effect together",
      "body": "The face equipment data lists Bandit Mask with a coin effect on basic attack damage. Infamous Mask blocks attacks from the front. Check the exact name and effect before using either entry. A mask icon alone cannot tell you which item you found.",
      "slug": "face_items",
      "label": "Bandit Mask and Infamous Mask records"
    }
  },
  {
    "id": "feather-bow",
    "name": "Feather Bow",
    "correction": {
      "heading": "Check the slot before comparing speed",
      "body": "The previous speed and attack tradeoff is unsupported. A screenshot showing the slot and effect together would help distinguish an accessory from a weapon with a similar translated name.",
      "slug": "neck_items",
      "label": "Compare neck items"
    }
  },
  {
    "id": "iron-collar",
    "name": "Iron Collar",
    "slot": "unverified",
    "rarity": "unverified",
    "effects": [
      "Check identification"
    ],
    "correction": {
      "heading": "Identify a collar by its basic attack",
      "body": "If the tooltip mentions Spin Attack, check Chub's Collar. That rare neck item grants one Strength and sets the basic attack to Spin Attack. A matching word in the name does not establish the same item.",
      "slug": "neck_items",
      "label": "Chub's Collar in the neck item data"
    }
  },
  {
    "id": "salmon-supreme",
    "name": "Salmon Supreme",
    "correction": {
      "heading": "Check healing and status removal separately",
      "body": "We withdrew the full-heal and cleanse claims. If reporting a possible match, record which status was present, its duration and whether it disappeared immediately or at the next turn.",
      "slug": "consumables",
      "label": "Compare consumables"
    }
  },
  {
    "id": "phoenix-feather",
    "name": "Phoenix Feather",
    "slot": "unverified",
    "rarity": "unverified",
    "effects": [
      "Check identification"
    ],
    "correction": {
      "heading": "Which tooltip mentions revival?",
      "body": "Read the slot before you equip anything. Phoenix Necklace goes on the neck and gives Speed and Charge when movement ends. The half-health revival text appears on Brain Maggot, a cursed head item that costs 3 Intelligence. Once equipped, it cannot be removed normally. If you want to keep that slot free, check the curse before committing.",
      "slug": "parasites",
      "label": "Brain Maggot in the parasite data",
      "more": "Phoenix_Necklace",
      "link": "Phoenix Necklace effects",
      "second": "Brain_Maggot",
      "secondLabel": "Brain Maggot and its curse"
    }
  },
  {
    "id": "whisker-of-the-empress",
    "name": "Radar Dish",
    "alias": "Whisker of the Empress",
    "slot": "neck",
    "rarity": "uncommon",
    "effects": [
      "Marks one random enemy at turn start"
    ],
    "example": {
      "topic": "Whisker of the Empress correction",
      "kind": "Item correction",
      "summary": "We could not verify the Whisker of the Empress drop. Radar Dish marks a random enemy, while Ordinary Whiskers raises stats.",
      "lead": "We could not verify Whisker of the Empress or a Midnight Empress drop in the desktop 1.1 item and boss records. We removed the damage and first-hit bonuses from this guide. If you want to apply Marked, look for Radar Dish.",
      "sections": [
        [
          "What does Radar Dish actually do?",
          "Radar Dish is uncommon neck armor. At the start of the wearer’s turn, one random enemy gains one stack of Marked. Check which enemy received it before choosing an attack."
        ],
        [
          "Where can you find one?",
          "On the Moon, the Crashed Object event offers a Loot option that tests Dexterity. One successful outcome gives an item from the Tech pool. Radar Dish is in that pool alongside other gear, so even a successful search can turn up something else."
        ],
        [
          "What if the wrong enemy gets the mark?",
          "Suppose your Fighter wears Radar Dish. One enemy is beside it and another is across the board. If the distant enemy gets the mark, it gives no bonus against the nearby one. If you need to mark a particular enemy instead, a Hunter with the base Marked spell can choose a target three to five tiles away for 5 mana."
        ],
        [
          "When can an ally use it?",
          "Check the marked enemy’s next turn. Physical attacks against it have a 100% critical chance. They cannot miss and bypass Shield and Holy Shield. Watch for Reflect, which can still send a projectile back. A single stack expires at the end of that enemy’s turn. If your ally goes later, check the status again."
        ],
        [
          "Did you mean Ordinary Whiskers?",
          "Ordinary Whiskers is rare face armor. It unlocks by completing the Rift with a Collarless cat. It adds one to each of the seven stats. For example, a cat with 5 Strength and 6 Dexterity would have 6 and 7 with those bonuses alone. Choose this item for the stats and Radar Dish for the random mark."
        ]
      ],
      "next": [
        "Plan two physical attacks on one marked enemy",
        "/strategies/mark-and-execute/"
      ],
      "reviewed": "2026-12-18",
      "sources": [
        {
          "label": "Item names, slots and effects",
          "url": "https://mewgenics.wiki.gg/wiki/Items"
        },
        {
          "label": "Equipment records by category",
          "url": "https://mewgenics.wiki.gg/wiki/Category:Gon_items"
        },
        {
          "label": "Boss drop list",
          "url": "https://mewgenics.wiki.gg/wiki/Boss_items"
        },
        {
          "label": "Boss roster",
          "url": "https://mewgenics.wiki.gg/wiki/Bosses"
        },
        {
          "label": "Radar Dish timing and possible sources",
          "url": "https://mewgenics.wiki.gg/wiki/Radar_Dish"
        },
        {
          "label": "Radar Dish equipment data",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/items/neck_items"
        },
        {
          "label": "Marked effects and expiry",
          "url": "https://mewgenics.wiki.gg/wiki/Marked_(Status)"
        },
        {
          "label": "Hunter targeting, cost and Reflect",
          "url": "https://mewgenics.wiki.gg/wiki/Marked_(Ability)"
        },
        {
          "label": "Fighter basic attack and Strength",
          "url": "https://mewgenics.wiki.gg/wiki/Fighter"
        },
        {
          "label": "Melee Attack targeting and physical damage",
          "url": "https://mewgenics.wiki.gg/wiki/Melee_Attack"
        },
        {
          "label": "Ordinary Whiskers and the unlock condition",
          "url": "https://mewgenics.wiki.gg/wiki/Ordinary_Whiskers"
        },
        {
          "label": "CatWhiskers equipment data",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/items/armor_sets"
        },
        {
          "label": "Crashed Object on the Moon and its Loot outcomes",
          "url": "https://mewgenics.wiki.gg/wiki/Crashed_Object_(Event)"
        },
        {
          "label": "Tech pool contents for events",
          "url": "https://mewgenics.wiki.gg/wiki/Item_Pools/Events"
        },
        {
          "label": "Hunter ability data for mana, range and one stack of Marked",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/abilities/hunter_abilities"
        },
        {
          "label": "Desktop 1.1 release history",
          "url": "https://mewgenics.wiki.gg/wiki/Version_History"
        },
        {
          "label": "Separate Butch Jobs beta announcement",
          "url": "https://store.steampowered.com/news/app/686060/view/687524885344290634"
        }
      ]
    }
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
