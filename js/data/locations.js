(function(root){
  root.WikiData = root.WikiData || {};
  root.WikiData["locations"] = [
  {
    "id": "backyard",
    "name": "Backyard",
    "tier": "tutorial",
    "enemies": [
      "rat",
      "moss-pup"
    ],
    "drops": [
      "Tuna Treat",
      "Spiked Collar",
      "Feather Bow"
    ],
    "description": "The starting biome. Soft difficulty curve, intro encounters, low loot ceiling. Use it to learn AP economy and to grow new kittens before risking them deeper.",
    "tips": "Always finish a Backyard run before advancing — the trickle of common gear adds up across generations."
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
      "Iron Collar",
      "Catnip"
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
      "fire-imp",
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
      "Catnip",
      "Feather Bow"
    ],
    "description": "A peaceful event biome. No bosses, lighter enemies, slightly inflated treat drops. Good for warming up new generations.",
    "tips": "If a kitten survives the Garden it has a higher chance of inheriting Lucky."
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
