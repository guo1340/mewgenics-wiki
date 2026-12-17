(function(root){
  root.WikiData = root.WikiData || {};
  root.WikiData["strategies"] = [
  {
    "id": "burn-stack",
    "title": "Burn Stack · Fire Blast and Gust",
    "tags": [
      "Mage",
      "timing"
    ],
    "summary": "Decide whether Gust is worth 3 mana by checking how much HP will remain when Burn next triggers.",
    "example": {
      "summary": "Decide whether Gust is worth 3 mana by checking how much HP will remain when Burn next triggers.",
      "lead": "On a dry target with 6 HP, a normal Fire Blast leaves 3 HP. Its first Burn hit deals only 2. If a second Mage can land Gust before that turn, the extra stack can make the difference.",
      "sections": [
        [
          "Check the target first",
          "Use the standard desktop 1.1 rules for this example. Start with no Burn, no immunity, no modifiers and a safe landing tile. Ignore extra effects from gear, collisions and terrain. Check your version and the turn order first."
        ],
        [
          "Base spell alone",
          "Spend 7 mana on Fire Blast. The 3 damage leaves 3 HP and applies Burn 2. At the start of the target’s turn it takes 2 damage, leaving 1 HP and Burn 1. The last point of damage arrives at its following turn start. It can still act in between."
        ],
        [
          "Move the damage forward",
          "Target a tile next to the burning unit with base Gust. It costs 3 mana and pushes each adjacent unit one tile. Wind adds one stack to existing Burn. If both spells land before the target’s turn, Burn 3 takes its remaining 3 HP at turn start. The two casts spend 10 mana across the team. Check where allies will be pushed, too."
        ],
        [
          "When to save the mana",
          "With the same setup against 5 HP, the initial 3 and the next 2 are already enough. Against 7 HP the enemy still has 1 HP after the first boosted tick. If you need that enemy gone before it acts, find another hit."
        ],
        [
          "Order can erase your setup",
          "Wind only adds this stack if the unit is already burning. Water clears Burn and applies Wet. On a friendly cat about to take a lethal tick, that removal can be useful. Check that the Water effect itself is safe for your cat."
        ]
      ],
      "next": [
        "Compare Burn with Poison and Bleed",
        "/status/"
      ],
      "sources": [
        {
          "label": "Fire Blast cost, damage and stacks",
          "url": "https://mewgenics.wiki.gg/wiki/Fire_Blast"
        },
        {
          "label": "Gust cost and targeting",
          "url": "https://mewgenics.wiki.gg/wiki/Gust"
        },
        {
          "label": "Mage data for Fireball and Gust",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/abilities/mage_abilities"
        },
        {
          "label": "Burn timing and stack loss",
          "url": "https://mewgenics.wiki.gg/wiki/Burn_(Status)"
        },
        {
          "label": "Wind and Water interactions",
          "url": "https://mewgenics.wiki.gg/wiki/Elements"
        },
        {
          "label": "Turns and rounds",
          "url": "https://mewgenics.wiki.gg/wiki/Battle"
        },
        {
          "label": "Desktop version history and beta branches",
          "url": "https://mewgenics.wiki.gg/wiki/Version_History"
        }
      ],
      "reviewed": "2026-12-17"
    }
  },
  {
    "id": "shadow-flank",
    "title": "Shadow Flank",
    "tags": [
      "Thief",
      "positioning"
    ],
    "summary": "Use the Thief’s Shadow spell to set up a hit without spending its upgraded effect on the approach.",
    "example": {
      "topic": "Shadow Flank",
      "summary": "Use the Thief’s Shadow spell to set up a hit without spending its upgraded effect on the approach.",
      "lead": "Check the landing tile first. Shadow needs a free destination behind a unit and costs 4 mana. The names Phantom and Tornado are random possibilities, so choose your flanker by the ability it has.",
      "sections": [
        [
          "Check your angle",
          "Look directly behind the target. Try a different target if that tile is occupied or the spell does not offer it. With no range modifiers, Shadow reaches up to four tiles and Shadow+ reaches up to six. Check the highlighted destination before casting."
        ],
        [
          "Count mana before moving",
          "Suppose you have 6 mana and want to cast another spell that costs 3. Shadow uses 4, leaving only 2. With costs unchanged and no extra mana gain, you are one short. Consider an unused basic attack instead."
        ],
        [
          "Make the next action count",
          "Shadow+ increases critical chance for the next action. Moving or using a non-damaging ability can consume the bonus. If the intended attack is ready and the landing tile lets you use it, attack immediately after the teleport."
        ],
        [
          "If you have ZIP! instead",
          "ZIP! changes the movement action to Shadowstep. Look for a selectable tile that puts you in reach. Do not count on the critical chance effect from Shadow+ when using a different ability."
        ]
      ],
      "next": [
        "Compare the two teleports with Phantom",
        "/cats/phantom/"
      ],
      "sources": [
        {
          "label": "Random names and the list of possible names",
          "url": "https://mewgenics.wiki.gg/wiki/Cats/Name_List"
        },
        {
          "label": "Shadow spell, targeting and upgrade",
          "url": "https://mewgenics.wiki.gg/wiki/Shadow"
        },
        {
          "label": "Shadow and Shadow2 targeting records",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/abilities/thief_abilities"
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
          "label": "Round order, tied initiative and default actions",
          "url": "https://mewgenics.wiki.gg/wiki/Battle"
        }
      ],
      "reviewed": "2026-12-17"
    }
  },
  {
    "id": "rooted-tank",
    "title": "Should the Cleric heal before Push Attack?",
    "tags": [
      "Tank",
      "Cleric",
      "positioning"
    ],
    "summary": "Plan a Tank’s Push Attack around the Cleric’s reach. One step forward can put the Tank out of healing range.",
    "example": {
      "summary": "Plan a Tank’s Push Attack around the Cleric’s reach. One step forward can put the Tank out of healing range.",
      "lead": "If your Cleric is standing immediately behind the Tank, heal first when you can. Push Attack moves the Tank forward. That can leave an empty tile between them.",
      "sections": [
        [
          "Lay out five squares",
          "On an open row, number five consecutive tiles from left to right. Put the Cleric on tile 1, the Tank on 2 and an enemy on 4 facing the Tank. Leave 3 and 5 clear. Use desktop 1.1 basic actions with normal reach. Assume no traps, extra effects or other movement."
        ],
        [
          "Heal before the push",
          "Say the Tank has 6 HP and is missing at least 5. A Cleric with 5 Strength can use its basic Melee Attack / Heal on the friendly Tank one tile away. The base heal adds 5 HP, bringing the Tank to 11. The Cleric can do this from tile 1."
        ],
        [
          "Follow the Tank and the enemy",
          "A Tank using Push Attack to the right advances onto tile 3 and hits the enemy on 4. With 5 Strength, a normal hit deals 5 physical damage. Give the enemy 9 HP and no defenses or knockback immunity. It has 4 HP left and moves one tile to 5. Leave that destination open to avoid a collision."
        ],
        [
          "If the Tank acts first",
          "The Tank is now on 3 with 6 HP. From tile 1 the Cleric is two tiles away. The ordinary heal reaches one tile straight up, down, left or right. If the Cleric can move onto the vacated tile 2, it can heal from there and bring the Tank to 11 HP."
        ],
        [
          "When the Cleric cannot follow",
          "If the Cleric must stay on 1, check the Tank’s HP before pushing. You can keep the Tank on 2 until the Cleric acts. A shift to a diagonal tile beside the Tank still leaves the normal heal out of reach."
        ]
      ],
      "next": [
        "Compare healing before and after Poison",
        "/cats/biscuit/"
      ],
      "reviewed": "2026-12-18",
      "sources": [
        {
          "label": "Push Attack and the Tank’s movement",
          "url": "https://mewgenics.wiki.gg/wiki/Tank"
        },
        {
          "label": "Push Attack, physical damage and Knockback",
          "url": "https://mewgenics.wiki.gg/wiki/Push_Attack"
        },
        {
          "label": "Straight pushes and collision damage",
          "url": "https://mewgenics.wiki.gg/wiki/Knockback"
        },
        {
          "label": "Cleric healing, range and Strength",
          "url": "https://mewgenics.wiki.gg/wiki/Melee_Attack_-_Heal"
        },
        {
          "label": "Basic attack data, reach and scaling",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/abilities/basic_attacks"
        },
        {
          "label": "Strength, movement and turn order",
          "url": "https://mewgenics.wiki.gg/wiki/Stats"
        },
        {
          "label": "Turns, movement and basic actions",
          "url": "https://mewgenics.wiki.gg/wiki/Battle"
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
  },
  {
    "id": "mark-and-execute",
    "title": "Can two cats use one stack of Marked?",
    "tags": [
      "Hunter",
      "Fighter",
      "turn order"
    ],
    "summary": "See when a Hunter and Fighter can share one stack of Marked. Compare the same attacks if the enemy acts between them.",
    "example": {
      "summary": "See when a Hunter and Fighter can share one stack of Marked. Compare the same attacks if the enemy acts between them.",
      "lead": "One stack of Marked can help two cats finish the same enemy. Check whether both can hit before the enemy ends its turn. That is when it loses a stack.",
      "sections": [
        [
          "Check the order before spending mana",
          "Look for a Hunter with the base Marked spell and an ally who can deal physical damage. In desktop 1.1, the spell costs 5 mana and reaches three to five tiles. The target gets one stack. The order you want is Hunter, Fighter, then enemy. Check again if an effect changes the order."
        ],
        [
          "Set up a 20 HP target",
          "Put the Hunter four tiles west of an ordinary enemy and the Fighter one tile south of it. Give both cats their usual basic attacks and a clear line to the target. Assume no backstabs, reflection, shields, special defenses or extra damage effects. Use the stats on your cats, regardless of their names."
        ],
        [
          "Fire while the mark is active",
          "Cast Marked, then use Lobbed Shot. At 5 Dexterity the shot normally deals 4 physical damage. Physical attacks against a marked enemy cannot miss. They bypass Shield and Holy Shield and have a 100% critical chance. The usual critical hit doubles 4 to 8. That leaves 12 HP. The shot costs no additional mana."
        ],
        [
          "Can the Fighter finish it?",
          "Check that the mark is still there and the Fighter is still next to the enemy. With 6 Strength, its basic Melee Attack deals 6 physical damage before the critical hit. Doubling that gives 12, exactly enough for the remaining HP. A target that started at 21 HP would survive with 1."
        ],
        [
          "If the enemy goes second",
          "Suppose it ends its turn without moving or changing anyone’s HP. The single stack expires. On the same unshielded target at 12 HP, a normal Fighter hit that lands without a critical leaves 6 HP. Save the mana if you need a sure finish and have no other way to cover that gap."
        ]
      ],
      "next": [
        "Check the Hunter’s shot against Shield",
        "/cats/oracle/"
      ],
      "reviewed": "2026-12-18",
      "sources": [
        {
          "label": "Hunter ability data for mana, range and one stack of Marked",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/abilities/hunter_abilities"
        },
        {
          "label": "Hunter targeting, cost and Reflect",
          "url": "https://mewgenics.wiki.gg/wiki/Marked_(Ability)"
        },
        {
          "label": "Marked effects and expiry",
          "url": "https://mewgenics.wiki.gg/wiki/Marked_(Status)"
        },
        {
          "label": "Turns, movement and basic actions",
          "url": "https://mewgenics.wiki.gg/wiki/Battle"
        },
        {
          "label": "Lobbed Shot at ordinary Dexterity",
          "url": "https://mewgenics.wiki.gg/wiki/Hunter"
        },
        {
          "label": "Lobbed Shot range and damage",
          "url": "https://mewgenics.wiki.gg/wiki/Lobbed_Shot_(Hunter)"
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
          "label": "Basic attack data, reach and scaling",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/abilities/basic_attacks"
        },
        {
          "label": "Basic attack costs and abilities by class",
          "url": "https://mewgenics.wiki.gg/wiki/Abilities"
        },
        {
          "label": "Physical critical hits and backstabs",
          "url": "https://mewgenics.wiki.gg/wiki/Damage_Mechanics"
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
