(function(root){
  root.WikiData = root.WikiData || {};
  root.WikiData["cats"] = [
  {
    "id": "sir-whiskers",
    "name": "Sir Whiskers",
    "emoji": "🐱",
    "type": "fire",
    "rarity": "common",
    "sex": "M",
    "hp": 32,
    "speed": 4,
    "stats": {
      "attack": 75,
      "defense": 40,
      "magic": 85,
      "speed": 55,
      "luck": 30
    },
    "traits": [
      "Pyromancer",
      "Hot-Tempered"
    ],
    "genes": [
      "FF",
      "Hh",
      "Tt"
    ],
    "abilities": [
      "fireball",
      "singe"
    ],
    "lore": "A starter cat most players accidentally turn into a carry. Fire builds snowball hard early, and Sir Whiskers abuses that better than almost anything else before midgame scaling kicks in.",
    "role": "One of the strongest early-game carries because Fireball completely deletes Backyard encounters. Falls off in Crypt unless paired with Soak support or Burn stacking gear. Most players underestimate how much damage Pyromancer adds once Burn starts chaining.",
    "meta": "Dominates pre-Crypt with Soak setups. Falls off hard once curse debuffs become common.",
    "community": "Many players drop him too early. He remains viable if built around sustained burn damage rather than burst.",
    "synergies": [
      "mittens",
      "sprinkles",
      "goldie"
    ],
    "counters": [
      "Tree Husk (without Soak)",
      "Curse stacking"
    ]
  },
  {
    "id": "mittens",
    "name": "Mittens",
    "emoji": "🐈",
    "type": "water",
    "rarity": "common",
    "sex": "F",
    "hp": 28,
    "speed": 5,
    "stats": {
      "attack": 35,
      "defense": 50,
      "magic": 70,
      "speed": 70,
      "luck": 45
    },
    "traits": [
      "Healer",
      "Calm"
    ],
    "genes": [
      "ff",
      "WW",
      "tt"
    ],
    "abilities": [
      "heal-lick",
      "soak"
    ],
    "lore": "Calm and methodical. Mittens always knows which teammate is one hit from death.",
    "role": "Frontline healer; keeps high-HP cats stable through long fights."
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
    "role": "Absolute monster in Backyard and Old Forest because Stone Skin trivializes weak physical enemies. Starts struggling once Curse-heavy enemies appear since defensive stacking becomes less valuable. Still one of the safest cats for newer players learning positioning.",
    "community": "Many players drop Box too early. He scales surprisingly well with sustain items and can frontline Ember Wastes if paired with cleanse support.",
    "synergies": [
      "mittens",
      "biscuit"
    ],
    "counters": [
      "Curse",
      "High-speed physical burst"
    ]
  },
  {
    "id": "phantom",
    "name": "Phantom",
    "emoji": "🐈‍⬛",
    "type": "dark",
    "rarity": "uncommon",
    "sex": "F",
    "hp": 22,
    "speed": 6,
    "stats": {
      "attack": 80,
      "defense": 25,
      "magic": 60,
      "speed": 95,
      "luck": 50
    },
    "traits": [
      "Stealth",
      "Nine-Lives"
    ],
    "genes": [
      "DD",
      "mm",
      "Ll"
    ],
    "abilities": [
      "shadow-step",
      "curse-claw"
    ],
    "lore": "You will not see Phantom coming. You will see a shape leave.",
    "role": "One of the strongest tempo cats in the game. Shadow Step completely changes how fights are approached because acting first matters more than raw stats in most difficult biomes. Extremely fragile if caught out of stealth.",
    "meta": "Speed stacking became significantly stronger after AP changes in v0.7, making Phantom a staple in aggressive comps.",
    "synergies": [
      "tornado",
      "oracle"
    ],
    "counters": [
      "Root",
      "Armor stacking",
      "Slow biomes"
    ]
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
      "fireball",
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
    "emoji": "🐈",
    "type": "air",
    "rarity": "rare",
    "sex": "M",
    "hp": 24,
    "speed": 7,
    "stats": {
      "attack": 65,
      "defense": 30,
      "magic": 75,
      "speed": 100,
      "luck": 40
    },
    "traits": [
      "Swift",
      "Restless"
    ],
    "genes": [
      "Aa",
      "SS",
      "tt"
    ],
    "abilities": [
      "gust",
      "shadow-step"
    ],
    "lore": "Cannot sit still. Has fallen off three different bookshelves in one combat round.",
    "role": "Fast skirmisher. Acts twice before slow enemies move."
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
    "emoji": "🐱",
    "type": "water",
    "rarity": "common",
    "sex": "F",
    "hp": 25,
    "speed": 5,
    "stats": {
      "attack": 45,
      "defense": 40,
      "magic": 65,
      "speed": 75,
      "luck": 55
    },
    "traits": [
      "Splash"
    ],
    "genes": [
      "ff",
      "Ww",
      "tt"
    ],
    "abilities": [
      "soak",
      "heal-lick"
    ],
    "lore": "Tracks tiny wet pawprints everywhere. Surprisingly stealthy despite this.",
    "role": "Utility caster. Sets up Soak for fire-type allies."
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
      "fireball",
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
      "shadow-step",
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
