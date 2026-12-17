(function(root){
  root.WikiData = root.WikiData || {};
  root.WikiData["locations"] = [
  {
    "id": "backyard",
    "name": "The Path",
    "example": {
      "kind": "Tutorial guide",
      "topic": "Which option should I pick at Butch?",
      "summary": "Choose between Strength and Intelligence on The Path. Learn which cat takes the test, how to get Catnip and when the Alley opens.",
      "lead": "Choose Intelligence to get a Small Catnip Baggy from Butch. Choosing Strength leaves your cat with a Broken Paw. This is a scripted choice in the desktop 1.1 tutorial.",
      "sections": [
        [
          "Where is the Backyard?",
          "The old guide called this area the Backyard. The tutorial is The Path. The chapter list and tutorial map do not establish a separate Backyard route. After completing The Path you unlock the Alley, the first chapter of Act 1."
        ],
        [
          "Why the strong cat sits this one out",
          "You pick two of three cats. The first gets the melee role and the second gets the ranged role. Butch’s tutorial event uses the cat with higher Intelligence. The ranged cat has 7 Intelligence against the melee cat’s 5, so it faces Butch despite having only 3 Strength."
        ],
        [
          "Weigh the two outcomes",
          "Attack Butch and the Broken Paw injury costs 1 Strength. On the unmodified ranged cat that takes 3 down to 2. Outsmart him instead to keep the 3 Strength and receive a bag that gives its user 7 mana. This comparison applies to this event only."
        ],
        [
          "Did you pass the event already?",
          "The route starts with a battle, then the Butch event, a treasure with a Stick and the boss Pebbles. There is no second Butch choice on that route. After beating Pebbles, move on to the Alley. You cannot return to farm the tutorial for another bag."
        ]
      ],
      "next": [
        "Compare the bag with Catnip pickups",
        "/items/catnip/"
      ],
      "sources": [
        {
          "label": "The Path route and scripted selection",
          "url": "https://mewgenics.wiki.gg/wiki/The_Path"
        },
        {
          "label": "Tutorial map, Butch event and boss data",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/maps/tutorial"
        },
        {
          "label": "Starting roles and base stats",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/tutorial_cats"
        },
        {
          "label": "Both outcomes at Butch",
          "url": "https://mewgenics.wiki.gg/wiki/Butch_Tutorial_(Event)"
        },
        {
          "label": "Small Catnip Baggy and mana",
          "url": "https://mewgenics.wiki.gg/wiki/Small_Catnip_Baggy"
        },
        {
          "label": "Chapter list",
          "url": "https://mewgenics.wiki.gg/wiki/Chapters"
        },
        {
          "label": "Alley unlock and Act 1",
          "url": "https://mewgenics.wiki.gg/wiki/Alley"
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
    "id": "old-forest",
    "name": "Old Forest",
    "tier": "low",
    "enemies": [
      "moss-pup",
      "cursed-crow",
      "tree-husk"
    ],
    "drops": [
      "Mossy Cloak",
      "Iron Collar"
    ],
    "description": "Earth-typed biome. Damp, narrow corridors. Druid encounters can spawn rare seed items.",
    "tips": "This biome is where many early runs collapse. Players often underestimate how tanky Tree Husks become if fights drag out. Fire damage massively speeds up clears and prevents attrition deaths.",
    "meta": "Fire builds remain the dominant strategy here post-patch.",
    "commonMistakes": "Players bring tanks instead of damage. Long fights here drain resources faster than they regenerate."
  },
  {
    "id": "sunken-crypt",
    "name": "Sunken Crypt",
    "tier": "mid",
    "enemies": [
      "rat",
      "cursed-crow",
      "ghost-cat",
      "crypt-king"
    ],
    "drops": [
      "Cursed Idol",
      "Gravekeeper Mask",
      "Whisker of the Empress"
    ],
    "description": "Undead and curse-heavy. Bring cleansers (Bless) or you'll lose runs to stacked Curse debuffs.",
    "tips": "Probably the first real difficulty wall for most players. Curse stacking spirals out of control extremely fast if you do not bring cleanse support. Many successful runs die here simply because players greed for damage over stability.",
    "meta": "Cleanse became mandatory after curse stacking buff in v0.5.",
    "commonMistakes": "Players skip Bless. Then Curse accumulates and runs spiral into failure."
  },
  {
    "id": "ember-wastes",
    "name": "Ember Wastes",
    "tier": "high",
    "enemies": [
      "sand-wyrm"
    ],
    "drops": [
      "Ember Charm",
      "Phoenix Feather",
      "Salmon Supreme"
    ],
    "description": "Endgame biome. High reward, brutal punishment for slow teams. Hazard tiles tick fire damage every turn.",
    "tips": "The biome where the game stops forgiving slow teams. Action economy becomes everything here. Most successful runs entering Ember Wastes already have a fully online build before the first encounter even starts.",
    "meta": "Speed stacking essential post-v0.7. Slow builds no longer viable.",
    "commonMistakes": "Players greed for raw damage. Speed wins more reliably than stats here."
  },
  {
    "id": "garden",
    "name": "Sunlit Garden",
    "tier": "low",
    "enemies": [
      "moss-pup",
      "rat"
    ],
    "drops": [
      "Feather Bow"
    ],
    "description": "A peaceful event biome. No bosses, lighter enemies, slightly inflated treat drops. Good for warming up new generations.",
    "tips": "If a kitten survives the Garden it has a higher chance of inheriting Lucky."
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
