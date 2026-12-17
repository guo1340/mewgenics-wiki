(function(root){
  root.WikiData = root.WikiData || {};
  root.WikiData["cats"] = [
  {
    "id": "sir-whiskers",
    "name": "Sir Whiskers",
    "abilities": [],
    "example": {
      "topic": "Can this Mage afford Fire Blast?",
      "summary": "Compare the mana cost of Fire Blast with current mana, mana capacity and end-of-turn recovery.",
      "lead": "Sir Whiskers is a nickname for this example. We could not verify a fixed starter with that name in the tutorial records. Use the cat and spell values in your own run.",
      "sections": [
        [
          "Check the spell before choosing a target",
          "A Mage collar affects the abilities offered after battles. If your cat has Fire Blast, check its displayed cost. The base spell costs 7 mana and applies Burn in an area. A name alone does not tell you which spells a cat knows."
        ],
        [
          "Separate a low balance from a low limit",
          "Charisma affects maximum mana. The standard cap is three times Charisma. Intelligence affects mana recovery at the end of a turn. Check both the cap and the recovery amount before deciding to wait."
        ],
        [
          "Two cats with the same current mana",
          "Suppose each cat holds 5 mana and recovers 2 at the end of its turn. The first has 2 Charisma, so its cap is 6. It can only keep 6 mana, one short of the spell. The second has 3 Charisma and a cap of 9. With no spending or other effects, it reaches 7 and can cover the base cost."
        ],
        [
          "Choose your next action",
          "Waiting for one recovery works for the second cat. For the first, look for an affordable action or a way to raise the cap. Recheck the displayed numbers if an effect changes the cost or your stats."
        ]
      ],
      "next": [
        "Compare Fire Blast and Fire Blast+ damage",
        "/abilities/fireball/"
      ],
      "sources": [
        {
          "label": "Tutorial cats and starting abilities",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/tutorial_cats"
        },
        {
          "label": "Named special stray records",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/special_strays"
        },
        {
          "label": "Random names and the list of possible names",
          "url": "https://mewgenics.wiki.gg/wiki/Cats/Name_List"
        },
        {
          "label": "Collars and class ability rewards",
          "url": "https://mewgenics.wiki.gg/wiki/Classes"
        },
        {
          "label": "Speed, initiative and mana stats",
          "url": "https://mewgenics.wiki.gg/wiki/Stats"
        },
        {
          "label": "Round order, tied initiative and default actions",
          "url": "https://mewgenics.wiki.gg/wiki/Battle"
        },
        {
          "label": "Fire Blast cost and Burn",
          "url": "https://mewgenics.wiki.gg/wiki/Fire_Blast"
        },
        {
          "label": "Mage ability data for Fireball",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/abilities/mage_abilities"
        }
      ],
      "reviewed": "2026-12-17"
    }
  },
  {
    "id": "mittens",
    "name": "Mittens",
    "abilities": [],
    "example": {
      "topic": "How much HP returns after a fight?",
      "summary": "Compare post-battle healing at 5, 7 and 9 Constitution. See why Health Regen can help this turn and why Heat Wave changes the result.",
      "lead": "At 5 Constitution, expect 5 HP back after an ordinary win if the cat has room to heal. If your cat needs help before the fight ends, check its Health Regen instead.",
      "sections": [
        [
          "Why the name does not tell you the role",
          "Mittens appears on the list of random birth names. We could not verify a fixed healer with that name. Use the Constitution and effects on your own cat. These examples use desktop 1.1 rules, separate from the Butch Jobs 1.2 beta."
        ],
        [
          "End of turn or end of battle?",
          "Health Regen works at the end of the cat’s own turn. Post-combat recovery happens at the end of battle. If the cat has 4 HP, 1 Health Regen and room to heal, a turn without other effects brings it to 5 HP. Do not count the post-battle heal while enemies are still attacking."
        ],
        [
          "Compare the same starting HP",
          "Suppose three cats each finish a fight at 4 HP, have room to heal and have no effects changing recovery. At 5 Constitution the first gains 5 HP and reaches 9. At 7 the second gains 6 and reaches 10. At 9 the third gains 7 and reaches 11."
        ],
        [
          "Count complete pairs above 5",
          "Below 5 Constitution, ordinary post-battle recovery equals Constitution. At 5 it starts at 5 HP, then each additional pair of Constitution points adds 1 HP. For example, 3 Constitution restores 3 HP."
        ],
        [
          "When the numbers change",
          "Check the weather and equipment before relying on that extra health. Under an unmitigated Heat Wave a standing cat gets no post-battle healing. With Bone Marrow equipped in an ordinary fight, the cat heals to full at battle end."
        ]
      ],
      "next": [
        "Compare Water Feeder healing with Burn damage",
        "/items/tide-charm/"
      ],
      "sources": [
        {
          "label": "Random names including Mittens",
          "url": "https://mewgenics.wiki.gg/wiki/Cats/Name_List"
        },
        {
          "label": "Constitution and post-battle healing",
          "url": "https://mewgenics.wiki.gg/wiki/Stats"
        },
        {
          "label": "Health Regen, post-combat recovery, Heat Wave and Bone Marrow",
          "url": "https://mewgenics.wiki.gg/wiki/Health"
        },
        {
          "label": "Desktop 1.1 and beta version history",
          "url": "https://mewgenics.wiki.gg/wiki/Version_History"
        },
        {
          "label": "Steam announcement for the separate Butch Jobs beta",
          "url": "https://store.steampowered.com/news/app/686060/view/687524885344290634"
        }
      ],
      "reviewed": "2026-12-17"
    }
  },
  {
    "id": "box",
    "name": "Box",
    "emoji": "🐈‍⬛",
    "type": "earth",
    "rarity": "common",
    "sex": "M",
    "hp": 40,
    "speed": 3,
    "stats": {
      "attack": 60,
      "defense": 90,
      "magic": 25,
      "speed": 30,
      "luck": 35
    },
    "traits": [
      "Tank",
      "Stubborn"
    ],
    "genes": [
      "ff",
      "EE",
      "LL"
    ],
    "abilities": [
      "stone-skin",
      "thump"
    ],
    "lore": "Refuses to leave a cardboard box ever, anywhere. Surprisingly hard to kill while inside.",
    "role": "Treat Box as an example. Check the abilities on your own cat before planning around damage reduction.",
    "community": "Many players drop Box too early. He scales surprisingly well with sustain items and can frontline Ember Wastes if paired with cleanse support.",
    "synergies": [],
    "counters": [
      "Curse",
      "High-speed physical burst"
    ]
  },
  {
    "id": "phantom",
    "name": "Phantom",
    "abilities": [],
    "example": {
      "topic": "Shadow or Shadowstep?",
      "summary": "Check which teleport your cat has, what it costs and whether you can get back out.",
      "lead": "Phantom appears in the random name list. Before trying a flank, check your cat’s own abilities. Two similar Thief effects use different resources.",
      "sections": [
        [
          "Look at the movement action",
          "If your cat has the ZIP! passive, its move becomes Shadowstep. You can teleport past intervening obstacles to a valid destination. ZIP!+ gives one extra movement use each turn. A Thief collar can affect the abilities you are offered, so look for the passive itself before committing."
        ],
        [
          "Look at the spell list",
          "Shadow is an active spell. It costs 4 mana and puts the caster behind a unit. Try the target before you spend anything on the approach. The spell needs an available landing tile directly behind the unit."
        ],
        [
          "Plan the return trip",
          "Imagine Phantom has base ZIP!, one available move and no other way to reposition. Teleporting in uses the only move. With ZIP!+ under the same conditions, two uses minus one leaves one. Check that a safe destination is within reach before counting on that exit."
        ],
        [
          "When to stay put",
          "If Shadow cannot place you behind the target and your only move would leave you exposed, wait for a better approach. A familiar name tells you nothing about the escape options in this fight."
        ]
      ],
      "next": [
        "Check the landing tile and follow-up attack",
        "/strategies/shadow-flank/"
      ],
      "sources": [
        {
          "label": "Random names and the list of possible names",
          "url": "https://mewgenics.wiki.gg/wiki/Cats/Name_List"
        },
        {
          "label": "Collars and class ability rewards",
          "url": "https://mewgenics.wiki.gg/wiki/Classes"
        },
        {
          "label": "ZIP! and the extra movement on ZIP!+",
          "url": "https://mewgenics.wiki.gg/wiki/ZIP!"
        },
        {
          "label": "Thief passive data for Zip",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/passives/thief_passives"
        },
        {
          "label": "Shadow spell, targeting and upgrade",
          "url": "https://mewgenics.wiki.gg/wiki/Shadow"
        },
        {
          "label": "Shadow and Shadow2 targeting records",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/abilities/thief_abilities"
        }
      ],
      "reviewed": "2026-12-17"
    }
  },
  {
    "id": "goldie",
    "name": "Goldie",
    "emoji": "🐱",
    "type": "fire",
    "rarity": "rare",
    "sex": "F",
    "hp": 30,
    "speed": 5,
    "stats": {
      "attack": 70,
      "defense": 45,
      "magic": 90,
      "speed": 65,
      "luck": 90
    },
    "traits": [
      "Lucky",
      "Pyromancer"
    ],
    "genes": [
      "FF",
      "LL",
      "TT"
    ],
    "abilities": [
      "lucky-strike"
    ],
    "lore": "Born with one gold whisker. The whisker drops loot when she crits.",
    "role": "Loot-focused glass cannon. Crit chains snowball runs."
  },
  {
    "id": "biscuit",
    "name": "Biscuit",
    "emoji": "🐈",
    "type": "light",
    "rarity": "uncommon",
    "sex": "F",
    "hp": 26,
    "speed": 5,
    "stats": {
      "attack": 30,
      "defense": 55,
      "magic": 80,
      "speed": 70,
      "luck": 60
    },
    "traits": [
      "Healer",
      "Blessed"
    ],
    "genes": [
      "gg",
      "BB",
      "tt"
    ],
    "abilities": [
      "heal-lick",
      "bless"
    ],
    "lore": "Glows faintly in the dark. Old cats say she's touched by the Hearth Spirit.",
    "role": "Support healer with cleanse. Best in cursed biomes."
  },
  {
    "id": "tornado",
    "name": "Tornado",
    "abilities": [],
    "example": {
      "topic": "Who acts first?",
      "summary": "Work out how Speed changes initiative and when the turn order can surprise you.",
      "lead": "Tornado appears in the random name list. Read the turn order before relying on a fast cat to act twice. Speed helps determine who acts first. A second turn requires a separate reason.",
      "sections": [
        [
          "Compare two cats",
          "For an ordinary initiative calculation, add twice the unit’s Speed to its base initiative. Suppose both cats have a base of zero. If Tornado has Speed 7 and an ally has Speed 5, their initiatives are 14 and 10. Tornado goes first among the pair."
        ],
        [
          "Check the tie",
          "Give the ally 2 more Speed before the round starts. Both now have Speed 7 and initiative 14. Ties are resolved randomly. If the ally must act first to set up a hit, wait to see the order before committing to that plan."
        ],
        [
          "Read the enemy turns too",
          "Some enemies have fixed initiative and some get bonus turns. Speed changes can also alter the order during the round. Check the next enemy portrait after a change, especially if you were counting on two allies acting together."
        ],
        [
          "Movement versus another turn",
          "A normal turn gives one movement action and one basic attack by default. ZIP!+ grants an extra movement use. That extra move alone gives you no additional basic attack."
        ]
      ],
      "next": [
        "Compare ZIP! and ZIP!+ movement",
        "/abilities/shadow-step/"
      ],
      "sources": [
        {
          "label": "Random names and the list of possible names",
          "url": "https://mewgenics.wiki.gg/wiki/Cats/Name_List"
        },
        {
          "label": "Speed, initiative and mana stats",
          "url": "https://mewgenics.wiki.gg/wiki/Stats"
        },
        {
          "label": "Round order, tied initiative and default actions",
          "url": "https://mewgenics.wiki.gg/wiki/Battle"
        },
        {
          "label": "ZIP! and the extra movement on ZIP!+",
          "url": "https://mewgenics.wiki.gg/wiki/ZIP!"
        },
        {
          "label": "Thief passive data for Zip",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/passives/thief_passives"
        }
      ],
      "reviewed": "2026-12-17"
    }
  },
  {
    "id": "mossback",
    "name": "Mossback",
    "emoji": "🐈‍⬛",
    "type": "earth",
    "rarity": "uncommon",
    "sex": "M",
    "hp": 38,
    "speed": 3,
    "stats": {
      "attack": 55,
      "defense": 80,
      "magic": 50,
      "speed": 35,
      "luck": 30
    },
    "traits": [
      "Regrowth",
      "Patient"
    ],
    "genes": [
      "Ee",
      "GG",
      "LL"
    ],
    "abilities": [
      "stone-skin",
      "root-bind"
    ],
    "lore": "Moss really does grow on him. He doesn't mind. He doesn't move enough to mind.",
    "role": "Sustain tank. Heals over time while rooted."
  },
  {
    "id": "sprinkles",
    "name": "Sprinkles",
    "abilities": [],
    "example": {
      "topic": "Why is my Water Bottle still empty?",
      "summary": "Check the difference between becoming Wet and applying Water. See when Hose Off can refill a Water Bottle.",
      "lead": "Sprinkles is a random cat name. For this desktop 1.1 example, imagine a cat wearing a Water Feeder and carrying a Water Bottle. The feeder can make the cat Wet without refilling the bottle.",
      "sections": [
        [
          "Check the equipment first",
          "Look for Water Feeder in the neck slot and Water Bottle in the trinket slot. The feeder applies Wet at the start of the cat’s turn. It also adds 1 Health Regen. The bottle holds up to 2 drinks, and a drink normally heals 5 HP before modifiers."
        ],
        [
          "What refills the bottle?",
          "The bottle checks whether its wearer receives a Water element effect. Water Feeder applies a status directly. Seeing the Wet icon after the turn starts is therefore a poor way to tell whether a refill happened. Check the uses on the trinket."
        ],
        [
          "One drink left and a debuff to clear",
          "Suppose the bottle has 1 use left. If a teammate knows Hose Off and can target Sprinkles, the spell clears debuffs and applies Water. The counter rises to 2. An empty bottle would also refill to 2. A full one gains no extra uses."
        ],
        [
          "Spend the cast or save it?",
          "Base Hose Off costs 5 mana. Hose Off+ costs 0. Under ordinary rules either version can be cast once per battle. With a full bottle, I’d save the spell unless someone needs a debuff removed. Check your cat’s actual spells before counting on the cast."
        ]
      ],
      "next": [
        "Check Wet and Health Regen timing",
        "/status/"
      ],
      "sources": [
        {
          "label": "Random names including Sprinkles",
          "url": "https://mewgenics.wiki.gg/wiki/Cats/Name_List"
        },
        {
          "label": "Tutorial cat templates",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/tutorial_cats"
        },
        {
          "label": "Named special stray records",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/special_strays"
        },
        {
          "label": "Water Bottle uses, refills and exceptions",
          "url": "https://mewgenics.wiki.gg/wiki/Water_Bottle"
        },
        {
          "label": "Water Bottle item data",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/items/trinkets"
        },
        {
          "label": "Water Feeder timing and slot",
          "url": "https://mewgenics.wiki.gg/wiki/Water_Feeder"
        },
        {
          "label": "Water Feeder item data",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/items/neck_items"
        },
        {
          "label": "Hose Off and the upgraded spell",
          "url": "https://mewgenics.wiki.gg/wiki/Hose_Off"
        },
        {
          "label": "Hose Off mana, cast limit and Water element",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/abilities/colorless_abilities"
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
    "id": "oracle",
    "name": "Oracle",
    "emoji": "🐈",
    "type": "dark",
    "rarity": "epic",
    "sex": "F",
    "hp": 28,
    "speed": 4,
    "stats": {
      "attack": 50,
      "defense": 40,
      "magic": 95,
      "speed": 60,
      "luck": 75
    },
    "traits": [
      "Foresight",
      "Cursed-Touch"
    ],
    "genes": [
      "DD",
      "MM",
      "Ll"
    ],
    "abilities": [
      "curse-claw",
      "foresee"
    ],
    "lore": "Stares at things that aren't there. Sometimes the things stare back.",
    "role": "Debuff caster. Foresee lets the team retry one missed action per fight."
  },
  {
    "id": "rustback",
    "name": "Rustback",
    "emoji": "🐈‍⬛",
    "type": "fire",
    "rarity": "epic",
    "sex": "M",
    "hp": 35,
    "speed": 4,
    "stats": {
      "attack": 90,
      "defense": 65,
      "magic": 70,
      "speed": 50,
      "luck": 35
    },
    "traits": [
      "Pyromancer",
      "Battle-Scarred"
    ],
    "genes": [
      "FF",
      "BB",
      "Hh"
    ],
    "abilities": [
      "singe",
      "thump"
    ],
    "lore": "Old. Mean. Lost an ear to a Tree Husk and the Husk still talks about it.",
    "role": "Bruiser. Hybrid magic + melee threat."
  },
  {
    "id": "midnight",
    "name": "Midnight Empress",
    "emoji": "🐈‍⬛",
    "type": "dark",
    "rarity": "legendary",
    "sex": "F",
    "hp": 42,
    "speed": 6,
    "stats": {
      "attack": 85,
      "defense": 60,
      "magic": 100,
      "speed": 85,
      "luck": 70
    },
    "traits": [
      "Nine-Lives",
      "Foresight",
      "Cursed-Touch"
    ],
    "genes": [
      "DD",
      "MM",
      "NN"
    ],
    "abilities": [
      "curse-claw",
      "foresee",
      "death-mark"
    ],
    "lore": "Whispered about in colony lore. No one alive has bred her. Some say she breeds you.",
    "role": "Basically the community \"run winner\" cat. Most successful endgame builds revolve around enabling Midnight rather than protecting the rest of the team. Death Mark into Lucky Strike can erase bosses before mechanics matter.",
    "community": "Some players think Midnight is overtuned because she compresses mobility, scaling, utility, and survivability into one unit.",
    "meta": "Defines the current meta. Nearly mandatory in speedrun optimization.",
    "synergies": [
      "goldie",
      "oracle",
      "lucky-bell",
      "whisker-of-the-empress"
    ],
    "commonMistakes": "Players often spread damage instead of tunneling Midnight into solo carries. She works best as the exclusive damage dealer."
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
