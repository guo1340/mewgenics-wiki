(function(root){
  root.WikiData = root.WikiData || {};
  root.WikiData["classes"] = [
  {
    "id": "fighter",
    "name": "Fighter",
    "role": "Frontline damage",
    "difficulty": "Beginner",
    "coreStats": [
      "Strength",
      "Health"
    ],
    "summary": "Reliable melee class for early runs. Fighters want survivability, knockback tools, and simple high-value attacks.",
    "tips": [
      "Use Fighters to learn positioning and enemy targeting.",
      "Pair with Tank or Druid support when pushing unfamiliar routes.",
      "Prioritize mutations that add damage without crippling health."
    ]
  },
  {
    "id": "tank",
    "name": "Tank",
    "role": "Frontline control",
    "difficulty": "Beginner",
    "coreStats": [
      "Health",
      "Defense"
    ],
    "summary": "Slow, durable class that protects fragile cats and forces enemies into bad positions.",
    "tips": [
      "Body-block chokepoints and use shove/taunt effects to control lanes.",
      "High HP matters because injuries can create long-term bloodline problems.",
      "Tank bloodlines benefit from defensive mutations and low-risk disorders."
    ]
  },
  {
    "id": "hunter",
    "name": "Hunter",
    "role": "Ranged physical damage",
    "difficulty": "Intermediate",
    "coreStats": [
      "Dexterity",
      "Speed"
    ],
    "summary": "Ranged class that rewards line-of-sight planning, high ground, and safe target priority.",
    "tips": [
      "Remove ranged enemies first before they stack status effects.",
      "Long-tail and range-oriented traits are valuable.",
      "Hunters are good carriers for utility passives because they can stay safe."
    ]
  },
  {
    "id": "mage",
    "name": "Mage",
    "role": "Elemental burst and utility",
    "difficulty": "Intermediate",
    "coreStats": [
      "Intelligence",
      "Mana"
    ],
    "summary": "Spell-focused class with huge upside when paired with inherited skills, mana support, and status combos.",
    "tips": [
      "Wet into lightning/ice-style interactions and fire into clustered enemies are common tactical patterns.",
      "Protect Mages from early injuries; they often snowball later.",
      "Forbidden or reroll-style spell mutations can define a bloodline."
    ]
  },
  {
    "id": "thief",
    "name": "Thief",
    "role": "Mobility and loot pressure",
    "difficulty": "Advanced",
    "coreStats": [
      "Speed",
      "Luck"
    ],
    "summary": "Fast utility class that benefits from first-turn tempo, crits, and item economy.",
    "tips": [
      "Speed lets Thieves finish fragile threats before they act.",
      "Do not overinvest in damage at the cost of survival.",
      "Great candidate for first-turn or extra-action mutations."
    ]
  },
  {
    "id": "druid",
    "name": "Druid",
    "role": "Summons, buffs, and sustain",
    "difficulty": "Advanced",
    "coreStats": [
      "Intelligence",
      "Health"
    ],
    "summary": "Support class that can stabilize dangerous fights through summons, healing-style effects, and long-form value.",
    "tips": [
      "Strong in longer maps where attrition matters.",
      "Self-buffs plus risky link-style mutations can backfire if copied onto enemies.",
      "Keep one Druid line as a utility breeder if you find rare support passives."
    ]
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
