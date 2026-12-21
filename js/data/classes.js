(function(root){
  root.WikiData = root.WikiData || {};
  root.WikiData["classes"] = [
  {
    "id": "fighter",
    "name": "Fighter",
    "role": "Close-range physical damage",
    "summary": "Compare the Fighter collar’s attack bonus with its slower mana regeneration, plan a second Big Punch and land Leap without bruising a teammate.",
    "guide": {
      "title": "Fighter collar, Big Punch costs and Leap positioning",
      "lead": "Check the target’s health before spending mana. If your Fighter already stands beside it and a basic hit will finish the fight, save Big Punch. Each use makes the next cast from that slot more expensive for the rest of the encounter.",
      "sections": [
        {
          "heading": "Which cat should wear the collar?",
          "paragraphs": [
            "Fighter is available at the start. The collar adds 2 Strength and 1 Speed and takes away 1 Intelligence. The default Melee Attack deals physical damage equal to Strength to a unit one tile above, below, left or right.",
            "Take a cat with 5 Strength, 4 Speed and 4 Intelligence. The collar gives it 7 Strength, 5 Speed and 3 Intelligence. Against an unprotected adjacent target, a normal basic hit deals 7 damage. If it has 7 HP left, that hit is enough. At 8 HP, it survives with 1.",
            "Each point of Intelligence contributes 1 mana to end-of-turn regeneration. If two cats reach the same Strength with the collar, consider the one with higher Intelligence for repeated spells. Check your actual abilities first. Big Punch and Leap are options in the Fighter pool."
          ],
          "sources": [
            [
              "Fighter",
              "Fighter"
            ],
            [
              "Class data",
              "Mewgenics_Wiki:Gon/classes/classes"
            ],
            [
              "Melee Attack",
              "Melee_Attack"
            ],
            [
              "Mana",
              "Mana"
            ]
          ]
        },
        {
          "heading": "Can you afford another Big Punch?",
          "paragraphs": [
            "Follow one copy of the spell through a single fight. Big Punch starts at 3 mana and adds 2 to its cost each time you cast it. The first three casts cost 3, 5 and 7 mana, for 15 in total. Big Punch+ adds only 1 per cast. Those same three casts cost 3, 4 and 5, for 12 in total.",
            "Suppose you used Big Punch once earlier in the fight. You now have 10 mana and want to keep 6 for Leap. A second regular punch costs 5, leaving you 1 short of the jump. The upgraded punch costs 4 on its second use, leaving exactly 6. Look at the slot again if you have two copies. Each tracks its own cost."
          ],
          "sources": [
            [
              "Big Punch",
              "Big_Punch"
            ],
            [
              "Fighter spell data",
              "Mewgenics_Wiki:Gon/abilities/fighter_abilities"
            ]
          ]
        },
        {
          "heading": "Where should Leap land?",
          "paragraphs": [
            "Leap costs 6 mana. Choose an open tile within 4 spaces. The landing applies 1 Bruise to every unit in the four squares touching its sides. Each stack raises incoming physical damage by 1. Leap+ also deals damage, so check the whole cross for allies.",
            "Picture one row with an ally on tile 1 and an enemy on tile 3. Tiles 2 and 4 are both legal landing spots. Landing on 2 bruises both units. Landing on 4 still catches the enemy but leaves your ally outside the cross. Look above and below tile 4 before you commit."
          ],
          "sources": [
            [
              "Leap",
              "Leap"
            ],
            [
              "Bruise status",
              "Bruise_(Status)"
            ],
            [
              "Leap spell data",
              "Mewgenics_Wiki:Gon/abilities/fighter_abilities"
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "tank",
    "name": "Tank",
    "role": "Frontline control",
    "summary": "Plan the Tank’s dash and the target’s landing tile. See how Constitution changes HP and when to avoid pushing an enemy into a teammate.",
    "guide": {
      "title": "Tank collar and Push Attack positioning",
      "lead": "Look one tile behind the enemy before you commit to Push Attack. An empty space lets you separate the target from a teammate. A teammate standing in that space could take collision damage.",
      "sections": [
        {
          "heading": "Who should wear the collar?",
          "paragraphs": [
            "Tank is available from the start. The collar adds 4 Constitution and subtracts 1 Dexterity and 1 Intelligence. It leaves Speed unchanged. Check the cat’s own Speed when you need it to move early.",
            "For a cat with 3 Constitution, maximum HP starts at 3 × 4 = 12. Tank raises Constitution to 7, giving 7 × 4 = 28 max HP. Check Intelligence before taking that deal. A cat starting at 1 Intelligence falls to 0 and loses its normal end-of-turn mana regeneration."
          ],
          "sources": [["Tank", "Tank"], ["Collar data", "Mewgenics_Wiki:Gon/classes/classes"], ["HP, Speed and mana", "Stats"]]
        },
        {
          "heading": "Count the dash and the shove separately",
          "paragraphs": [
            "Picture four tiles in a straight line. Put the Tank on tile 1 and a movable enemy on tile 3. Leave tiles 2 and 4 empty.",
            "Aim down the line. The Tank dashes to tile 2, strikes the enemy on tile 3 for physical damage based on Strength and applies 1 Knockback. If the enemy survives, it slides to tile 4. The Tank stays on tile 2.",
            "If your goal was to stand on tile 3, this attack leaves you one tile short. Check your attack preview again after changing equipment. Extra Range extends the dash, while extra Reach changes how far you can hit after the dash."
          ],
          "sources": [["Push Attack", "Push_Attack"], ["Basic attack data", "Mewgenics_Wiki:Gon/abilities/basic_attacks"]]
        },
        {
          "heading": "What changes if tile 4 is occupied?",
          "paragraphs": [
            "Put an ally on tile 4 instead. When the enemy collides with that ally, both take knockback damage. The default collision damage is 1 each, separate from the melee hit.",
            "If the ally only has 1 HP left, approach from another side or wait until the landing tile clears. If a second enemy occupies that tile, the same collision can help you damage both enemies."
          ],
          "sources": [["Knockback and collisions", "Knockback"], ["Tank basic action", "Tank"]]
        }
      ]
    }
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
