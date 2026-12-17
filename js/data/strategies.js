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
    "title": "The Wall",
    "author": "community",
    "tags": [
      "earth",
      "sustain",
      "beginner-friendly"
    ],
    "summary": "Slow but unkillable tank comp for grinding loot.",
    "body": "Box (or Mossback) up front, healer behind. Stone Skin every fight, Root Bind ranged enemies, win through attrition. Mossy Cloak passive heal stacks with healer, making it virtually impossible to lose to non-boss content. Slow, but very forgiving for new players."
  },
  {
    "id": "mark-and-execute",
    "title": "Mark & Execute",
    "author": "community",
    "tags": [
      "dark",
      "burst",
      "endgame"
    ],
    "summary": "One-shot any boss in the game.",
    "body": "Requires Midnight Empress (or Oracle) + a high-Luck cat with Lucky Strike. Cast Death Mark, follow up with Lucky Strike. Damage doubles, ignores armor, scales with Luck. With Whisker of the Empress equipped, the math goes off a cliff. Crypt King falls in 2 turns."
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
