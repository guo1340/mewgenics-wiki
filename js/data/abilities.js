(function(root){
  root.WikiData = root.WikiData || {};
  root.WikiData["abilities"] = [
  {
    "id": "fireball",
    "name": "Fire Blast",
    "aliases": [
      "Fireball"
    ],
    "heading": "Fire Blast and Fire Blast+",
    "description": "Fire Blast costs 7 mana. It deals 3 base magic damage and applies 2 Burn. Compare the initial hit with the damage that arrives on later turns.",
    "base": "Mage | 7 mana | Range 5 | 3 base magic damage and 2 Burn",
    "sections": [
      [
        "Where does it land?",
        "Choose a tile up to five tiles away. Fire Blast hits an area of radius one around that tile. Check the targeting preview before you commit. The Mage spell is listed as Fire Blast in the ability list and Fireball in the game data."
      ],
      [
        "Can it finish a target immediately?",
        "Suppose an enemy has 4 HP and takes the listed damage without modifiers. The base hit leaves it at 1 HP. If you need it gone before the next unit acts, use Fire Blast+ if available. The upgrade deals 5 base damage up front and applies 3 Burn for the same 7 mana."
      ],
      [
        "How much does Burn add?",
        "Burn deals damage equal to its stacks at the start of the affected unit's turn, then loses one stack. For the following totals, assume a fresh target with enough HP to survive, no damage modifiers and no other effects changing Burn."
      ],
      [
        "Base spell",
        "The first hit deals 3. At the next two turn starts the target takes 2 and then 1. The total is 3 + 2 + 1 = 6 damage."
      ],
      [
        "Upgraded spell",
        "The hit deals 5. Three turn starts add 3, then 2, then 1. The total is 5 + 3 + 2 + 1 = 11 damage. If Burn is cleared early, drop the remaining ticks from your estimate."
      ]
    ],
    "sources": [
      {
        "url": "https://mewgenics.wiki.gg/wiki/Fire_Blast",
        "label": "Fire Blast and Fire Blast+ descriptions",
        "site": "Mewgenics Wiki"
      },
      {
        "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/abilities/mage_abilities",
        "label": "Fireball and Fireball2 records, targeting and damage",
        "site": "Mewgenics Wiki"
      },
      {
        "url": "https://mewgenics.wiki.gg/wiki/Burn",
        "label": "Burn timing and stack loss",
        "site": "Mewgenics Wiki"
      }
    ],
    "lastUpdated": "2026-12-17"
  },
  {
    "id": "singe",
    "name": "Singe",
    "description": "We could not confirm Singe as a player ability in the published ability list or game data. Its effects, cost and character links are unverified."
  },
  {
    "id": "heal-lick",
    "name": "Heal Lick",
    "description": "We could not confirm Heal Lick as a player ability in the published ability list or game data. Its effects, cost and character links are unverified."
  },
  {
    "id": "soak",
    "name": "Soak",
    "description": "We could not confirm Soak as a player ability in the published ability list or game data. Its effects, cost and character links are unverified."
  },
  {
    "id": "stone-skin",
    "name": "Stone Skin",
    "description": "We could not confirm Stone Skin as a player ability in the published ability list or game data. Its effects, cost and character links are unverified."
  },
  {
    "id": "thump",
    "name": "Thump",
    "description": "We could not confirm Thump as a player ability in the published ability list or game data. Its effects, cost and character links are unverified."
  },
  {
    "id": "shadow-step",
    "name": "Shadowstep",
    "aliases": [
      "Shadow Step",
      "ZIP!"
    ],
    "heading": "Shadowstep with ZIP! and ZIP!+",
    "description": "The Thief passive ZIP! replaces movement with Shadowstep. Use the teleport to cross an obstacle and plan when to spend a second move with ZIP!+.",
    "base": "Thief | ZIP! replaces movement with a teleport",
    "sections": [
      [
        "Which ability should you look for?",
        "Look for ZIP! among the Thief passives. Shadowstep is the movement action it provides. Select movement and check the highlighted destinations before planning a route."
      ],
      [
        "Crossing a blocked path",
        "Imagine a wall between your cat and an open tile beside an enemy. A teleport skips the intervening tiles. If the tile across the wall is a legal destination, you can land there without tracing a path around the wall. Check where you will end up as carefully as what you skip."
      ],
      [
        "Can you get back out?",
        "Suppose you normally have one movement use per turn, with no other effects. With ZIP!, spending it to cross the wall leaves zero moves. If the landing tile is dangerous, consider ending somewhere safer on this side."
      ],
      [
        "When does ZIP!+ help?",
        "ZIP!+ gives one additional movement use per turn. In the same example, 1 + 1 = 2 uses. Spend one to cross the wall and you have one left to leave. Check that the return tile is selectable from the new position before relying on that escape."
      ]
    ],
    "sources": [
      {
        "url": "https://mewgenics.wiki.gg/wiki/ZIP!",
        "label": "ZIP! and ZIP!+ movement effects",
        "site": "Mewgenics Wiki"
      },
      {
        "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/abilities/basic_movement",
        "label": "Shadowstep teleport record",
        "site": "Mewgenics Wiki"
      },
      {
        "url": "https://mewgenicswiki.org/wiki/abilities/shadowstep",
        "label": "Shadowstep movement description",
        "site": "MewgenicsWiki.org"
      }
    ],
    "lastUpdated": "2026-12-17"
  },
  {
    "id": "curse-claw",
    "name": "Curse Claw",
    "description": "We could not confirm Curse Claw as a player ability in the published ability list or game data. Its effects, cost and character links are unverified."
  },
  {
    "id": "lucky-strike",
    "name": "Lucky Strike",
    "description": "We could not confirm Lucky Strike as a player ability in the published ability list or game data. Its effects, cost and character links are unverified."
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
    "description": "Look at the status gained after the heal. Cherubim gives Holy Shield. A separate enemy ability also named Bless gives Damage Up. Both leave the caster out.",
    "base": "Enemy actions | Holy Shield or Damage Up",
    "heading": "Which Bless did you see?",
    "lastUpdated": "2026-12-18",
    "sections": [
      [
        "A shield after the heal",
        "In The Infinite, Cherubim uses Bless on allies and tries to keep enemies outside the area. Its attack record, CherubimHeal, lists 4 healing and one Holy Shield. The shield blocks a whole instance of incoming damage. Check for the shield before spending a powerful single hit."
      ],
      [
        "More damage after the heal",
        "The other record, BBBless, targets allies only. It lists 5 healing and one Damage Up instead of a shield. Check the recipient for other effects before assuming the next hit will land. Neither enemy record tells you what a playable cat can learn."
      ],
      [
        "Why the green number can mislead",
        "Suppose a target is missing only 2 health. If recovery stops at full health, either 4 or 5 healing would restore just 2. That leaves the same visible gain. Compare the status icons before and after the action, then check who cast it. If you missed the icons and the caster, leave the identification open."
      ],
      [
        "What happens if you attack Cherubim?",
        "An ability hit can send Cherubim off the board and prime Crash for the next turn. Watch the marked area and move vulnerable cats out if you can. The marker belongs to the incoming attack, not to the earlier heal."
      ]
    ],
    "sources": [
      {
        "label": "Cherubim behavior, Bless and Crash",
        "site": "Mewgenics Wiki",
        "url": "https://mewgenics.wiki.gg/wiki/Cherubim"
      },
      {
        "label": "Compare CherubimHeal and BBBless",
        "site": "Mewgenics Wiki",
        "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/abilities/special_enemy_abilities"
      }
    ]
  },
  {
    "id": "root-bind",
    "name": "Root Bind",
    "description": "We could not confirm Root Bind as a player ability in the published ability list or game data. Its effects, cost and character links are unverified."
  },
  {
    "id": "foresee",
    "name": "Foresee",
    "description": "We could not confirm Foresee as a player ability in the published ability list or game data. Its effects, cost and character links are unverified."
  },
  {
    "id": "death-mark",
    "name": "Death Mark",
    "description": "We could not confirm Death Mark as a player ability in the published ability list or game data. Its effects, cost and character links are unverified."
  },
  {
    "id": "tail-whip",
    "name": "Tail Whip",
    "heading": "Tail Whip and Tail Whip+",
    "description": "Tail Whip hits up to two tiles in front and two behind. Tail Whip+ doubles the reach on each side. See how to line up targets for one cast.",
    "base": "Fighter | 6 mana | 5 base physical damage per target | Two tiles on each side",
    "sections": [
      [
        "Where should the Fighter stand?",
        "Tail Whip costs 6 mana and strikes in a straight line through the Fighter. Check the rear tiles before you move. Standing between two enemies can put both in reach even when they are four tiles apart."
      ],
      [
        "Try a nine-tile row",
        "Label an open row A through I from left to right. Put your Fighter on E and aim along the row. Base Tail Whip covers C and D on the left and F and G on the right. The Fighter occupies E, outside the strike."
      ],
      [
        "What does Tail Whip+ change?",
        "The upgrade reaches four tiles in each direction. It adds A, B, H and I on this row. Both versions cost 6 mana and deal 5 base physical damage per target before melee ability bonuses and other modifiers."
      ],
      [
        "Is the extra reach useful?",
        "Suppose the only enemies are on C, G and H. The base version hits C and G for 2 × 5 = 10 damage across the two enemies. The upgrade also hits H for a total of 3 × 5 = 15. These estimates ignore bonuses and defenses. If H were empty, the two versions would hit the same targets for the same base damage."
      ]
    ],
    "sources": [
      {
        "url": "https://mewgenics.wiki.gg/wiki/Tail_Whip",
        "label": "Tail Whip and Tail Whip+ descriptions",
        "site": "Mewgenics Wiki"
      },
      {
        "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/abilities/fighter_abilities",
        "label": "Fighter records, base damage and tile offsets",
        "site": "Mewgenics Wiki"
      },
      {
        "url": "https://mewgenicswiki.org/wiki/abilities/tail-whip-1",
        "label": "Mana cost and melee damage",
        "site": "MewgenicsWiki.org"
      }
    ],
    "lastUpdated": "2026-12-17"
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
