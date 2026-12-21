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
    "role": "Area healing and crow control",
    "summary": "Sing can heal an enemy next to your ally. Learn where to aim, when to include both units and how to line up your crow’s next move.",
    "guide": {
      "title": "Druid collar, Sing targeting and crow spells",
      "lead": "Before you use Sing, check which enemies are inside the preview. The Druid’s default basic action heals every unit in the area for 1 and gives each one +1 basic attack damage until the end of that unit’s turn.",
      "sections": [
        {
          "heading": "How to heal only your ally with Sing",
          "paragraphs": [
            "You can aim up to 5 tiles away. Sing reaches another 2 tiles around that center. To keep an enemy out, try aiming past your injured ally on the side away from the enemy.",
            "Picture five consecutive tiles in one row. Your ally stands on tile 3 and an enemy stands on tile 4. Center Sing on tile 3 and both benefit. If tile 1 is a legal target, center it there instead. Your ally is exactly 2 tiles from the center and the enemy is 3 away. Check the other rows for anyone else caught in the song.",
            "With Versatile Vocalist, aim at tile 3 to catch both. Your ally still gets the heal and buff. The enemy takes 1 magic damage and gets a temporary 1-point penalty to basic attack damage. Check the preview again with Versatile Vocalist+ because it expands the area."
          ],
          "sources": [["Sing", "Sing"], ["Versatile Vocalist", "Versatile_Vocalist"], ["Basic attack data", "Mewgenics_Wiki:Gon/abilities/basic_attacks"]]
        },
        {
          "heading": "Choose the crow’s move with 5 mana",
          "paragraphs": [
            "The Druid starts each battle with a crow you control. If the crow has 5 mana and no way to gain more this turn, choose one of its two spells. Each costs 5.",
            "Need a new position? Base Flutter lands on an empty tile exactly 3 spaces away. A tile 2 spaces away stays out of reach even with Flutter+, which allows 3 or 4. Flutter++ opens up distances from 2 to 5. The Super Crow! passive upgrades both spells, and Super Crow!+ upgrades them twice.",
            "Already lined up? Base Aeroblast hits the next 3 tiles in one cardinal direction for 1 magic damage and 1 knockback. Trace the whole line before you cast. An ally on tile 1 is in the path of a shot at an enemy on tile 3. Check the longer preview if the spell is upgraded."
          ],
          "sources": [["Druid’s Crow", "Crow"], ["Flutter", "Flutter"], ["Aeroblast", "Aeroblast"], ["Crow spell data", "Mewgenics_Wiki:Gon/abilities/druid_abilities"], ["Passive data", "Mewgenics_Wiki:Gon/passives/druid_passives"]]
        },
        {
          "heading": "How to unlock the Druid collar",
          "paragraphs": [
            "Beat The Crater for the first time, then talk to Butch. The collar adds 3 Charisma and 1 Luck and subtracts 2 Constitution. If you are comparing two cats for this role, check the Constitution each would have left. For example, 5 drops to 3 with the collar alone."
          ],
          "sources": [["Butch’s collars", "Butch"], ["Druid", "Druid"], ["Class data", "Mewgenics_Wiki:Gon/classes/advanced_classes"]]
        }
      ]
    }
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
