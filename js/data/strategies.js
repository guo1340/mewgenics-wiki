(function(root){
  root.WikiData = root.WikiData || {};
  root.WikiData["strategies"] = [
  {
    "id": "burn-stack",
    "title": "The Burn Stack",
    "author": "community",
    "tags": [
      "fire",
      "damage",
      "beginner-friendly"
    ],
    "summary": "Lean fire team that snowballs through low-mid biomes.",
    "body": "Lead with a Fire cat. Pair with a Water cat that can apply Soak before each Fireball. Equip Ember Charm + Spiked Collar. Open every fight with Soak → Fireball through the cluster. Targets stay Burned for 3 turns; you only need to throw 1-2 Fireballs to delete most encounters in Backyard / Old Forest."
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
