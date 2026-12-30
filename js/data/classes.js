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
    "summary": "Check the Hunter’s blind spot before moving an ally. Compare Lobbed Shot and Twin Shot, then pick a firing tile that keeps both enemies in range.",
    "guide": {
      "title": "Hunter range, Lobbed Shot and Twin Shot",
      "lead": "If the Hunter cannot shoot over a teammate, count the tiles to the target first. Lobbed Shot can clear allies and obstacles. An enemy just two tiles away is too close, even on an empty board.",
      "sections": [
        {
          "heading": "Where can you hit both enemies?",
          "paragraphs": [
            "The default Lobbed Shot reaches from 3 to 5 tiles. Count from the square beside your Hunter. Check the nearest enemy as well as the farthest before choosing where to stand.",
            "Picture a single row with your Hunter on tile 2, a teammate on tile 3 and enemies on tiles 4 and 6. The enemies are 2 and 4 tiles away. Only the farther enemy is in range.",
            "If tile 1 is open and you can move there, take one step back. The distances become 3 and 5. Now you can choose either target and your teammate can stay put. A third enemy on tile 7 would be too far from this new position."
          ],
          "sources": [
            [
              "Lobbed Shot",
              "Lobbed_Shot"
            ],
            [
              "Basic attack data",
              "Mewgenics_Wiki:Gon/abilities/basic_attacks"
            ]
          ]
        },
        {
          "heading": "Is Twin Shot worth 9 mana here?",
          "paragraphs": [
            "Twin Shot has the same blind spot. Spending mana on it will not solve a spacing problem. If you have the spell, compare the target’s remaining health with the damage of one projectile.",
            "Suppose each hit deals 4 damage after all adjustments, with no misses, criticals or extra effects. At 4 HP a single Lobbed Shot is enough. At 8 HP, Twin Shot’s two hits can finish the target. At 9 HP, those hits leave 1 HP. Twin Shot+ fires three times for the same 9 mana, giving 12 damage in this example."
          ],
          "sources": [
            [
              "Hunter",
              "Hunter"
            ],
            [
              "Twin Shot",
              "Twin_Shot"
            ],
            [
              "Spell data",
              "Mewgenics_Wiki:Gon/abilities/hunter_abilities"
            ]
          ]
        },
        {
          "heading": "Which cat can keep its distance?",
          "paragraphs": [
            "Hunter is a starting collar. It adds 3 Dexterity and 2 Luck, but costs 1 Constitution and 2 Speed. Dexterity affects both of the shots above. Check Speed before choosing between two cats with similar Dexterity.",
            "A cat starting at 5 Speed drops to 3. Another starting at 3 drops to 1. I would take the first for a fight where I expect to reposition often."
          ],
          "sources": [
            [
              "Hunter stats",
              "Hunter"
            ],
            [
              "Collar data",
              "Mewgenics_Wiki:Gon/classes/classes"
            ],
            [
              "Speed and movement",
              "Stats"
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "mage",
    "name": "Mage",
    "role": "Ranged magic and spellcasting",
    "summary": "Choose a Mage for a first-turn spell or a stronger mana refill. See when Magic Dart uses Dexterity and how Paw Missile changes your basic attack.",
    "guide": {
      "title": "Mage mana, Magic Dart and Paw Missile",
      "lead": "If your Mage is one mana short on the opening turn, compare Charisma first. Intelligence helps refill mana at the end of the turn. That refill arrives too late to pay for an opening spell.",
      "sections": [
        {
          "heading": "Which cat can cast immediately?",
          "paragraphs": [
            "Mage is a starting collar. It adds 2 Charisma and 2 Intelligence while taking 1 Strength and 1 Constitution. Each point of Charisma gives 1 starting mana and 3 maximum mana. Each point of Intelligence restores 1 mana at the end of the cat’s turn, up to the cap.",
            "Suppose you have the active spell Magic Missile, which costs 5 mana. Compare two cats before equipping the collar.",
            "Cat A has 3 Charisma and 2 Intelligence. As a Mage it starts with 5 mana, can hold 15 and regenerates 4. Casting immediately spends all 5. After the refill it has 4, one short of another cast.",
            "Cat B has 2 Charisma and 4 Intelligence. It starts with 4 mana, can hold 12 and regenerates 6. It cannot open with the spell. If it spends no mana, it reaches 10 by the end of its turn. Pick A for the opening shot or B if you can wait."
          ],
          "sources": [
            [
              "Mage",
              "Mage"
            ],
            [
              "Collar data",
              "Mewgenics_Wiki:Gon/classes/classes"
            ],
            [
              "Mana",
              "Mana"
            ],
            [
              "Magic Missile",
              "Magic_Missile"
            ],
            [
              "Spell data",
              "Mewgenics_Wiki:Gon/abilities/mage_abilities"
            ]
          ]
        },
        {
          "heading": "Why is Magic Dart unavailable?",
          "paragraphs": [
            "Check the basic attack slot. The default Magic Dart needs line of sight and a target 1 to 5 tiles away. A clear shot at distance 5 is in range. At distance 6, moving one tile closer in the same row can bring it into range if the line stays clear.",
            "Magic Dart scales with Dexterity and counts as both physical and magical. A target’s Bruise can help this attack, as can Magic Damage Up on your Mage."
          ],
          "sources": [
            [
              "Magic Dart",
              "Magic_Dart"
            ],
            [
              "Mage basic action",
              "Mage"
            ],
            [
              "Basic attack data",
              "Mewgenics_Wiki:Gon/abilities/basic_attacks"
            ]
          ]
        },
        {
          "heading": "When Intelligence changes your basic attack",
          "paragraphs": [
            "The Paw Missile passive replaces Magic Dart with a basic version of Magic Missile. It scales with Intelligence, ignores obstacles and cannot miss. Before spending mana on the active spell, check whether this basic attack can already reach the enemy.",
            "The upgraded passive also sends out four Sparkles when you use the basic attack. They target random enemies, so avoid counting on all four to finish the same opponent."
          ],
          "sources": [
            [
              "Paw Missile",
              "Paw_Missile"
            ],
            [
              "Magic Missile variants",
              "Magic_Missile"
            ],
            [
              "Mage attacks",
              "Mage"
            ],
            [
              "Passive data",
              "Mewgenics_Wiki:Gon/passives/mage_passives"
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "thief",
    "name": "Thief",
    "role": "Positioning and rear attacks",
    "summary": "Unlock Thief after the Sewers, line up Nail Throw and use Shadow to set up a Shank attack without wasting the upgraded critical bonus.",
    "guide": {
      "title": "Thief unlock, Nail Throw and Shank positioning",
      "lead": "Beat the Sewers for the first time, then speak to Butch for the Thief collar. Once you have it, check your passives before running behind an enemy. The two-hit melee attack comes from Shank.",
      "sections": [
        {
          "heading": "Find a line for Nail Throw",
          "paragraphs": [
            "Nail Throw is the default basic attack. It fires in a straight line with a range of 1 to 3 tiles. Look for a clear row or column before you spend movement.",
            "Put your Thief on tile 1 and the enemy on tile 5 of an empty row. The gap is 4 tiles. Moving to tile 2 brings it down to 3, just inside range. If the square behind the enemy is dangerous, consider taking that shot from tile 2."
          ],
          "sources": [
            [
              "Nail Throw",
              "Nail_Throw"
            ],
            [
              "Basic attack data",
              "Mewgenics_Wiki:Gon/abilities/basic_attacks"
            ]
          ]
        },
        {
          "heading": "When is it worth getting behind the target?",
          "paragraphs": [
            "With Shank, standing directly behind an adjacent enemy changes your basic attack into two melee hits. Shank+ gives three hits. Check which way the enemy faces and whether you have room to stand there.",
            "Suppose the enemy is on tile 4 facing right. Tile 3 is behind it. Tile 5 is adjacent but in front, and tile 2 is behind but too far away. Only tile 3 meets both requirements for this enemy with normal reach.",
            "If you have Shadow and 4 mana, preview the teleport to that rear square. Shadow+ gives your next action an extra 100 percentage points of critical chance. Moving or using a non-damaging ability after the teleport consumes that bonus. Line up the landing first so you can attack immediately."
          ],
          "sources": [
            [
              "Shank passive",
              "Shank_(Passive)"
            ],
            [
              "Passive data",
              "Mewgenics_Wiki:Gon/passives/thief_passives"
            ],
            [
              "Shadow",
              "Shadow"
            ],
            [
              "Spell data",
              "Mewgenics_Wiki:Gon/abilities/thief_abilities"
            ]
          ]
        },
        {
          "heading": "Compare cats before equipping the collar",
          "paragraphs": [
            "Thief adds 4 Speed and 1 Luck but subtracts 1 Strength and 1 Constitution. For a cat with 3 Speed and 2 Constitution, that leaves 7 Speed and just 1 Constitution. Check what will be able to hit you after the attack before choosing a rear square over a ranged shot."
          ],
          "sources": [
            [
              "Butch and the Sewers",
              "Butch"
            ],
            [
              "Thief",
              "Thief"
            ],
            [
              "Collar data",
              "Mewgenics_Wiki:Gon/classes/classes"
            ]
          ]
        }
      ]
    }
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
