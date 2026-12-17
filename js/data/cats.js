(function(root){
  root.WikiData = root.WikiData || {};
  root.WikiData["cats"] = [
  {
    "id": "sir-whiskers",
    "name": "Sir Whiskers",
    "abilities": [],
    "example": {
      "topic": "Can this Mage afford Fire Blast?",
      "summary": "Compare the mana cost of Fire Blast with current mana, mana capacity and end-of-turn recovery.",
      "lead": "Sir Whiskers is a nickname for this example. We could not verify a fixed starter with that name in the tutorial records. Use the cat and spell values in your own run.",
      "sections": [
        [
          "Check the spell before choosing a target",
          "A Mage collar affects the abilities offered after battles. If your cat has Fire Blast, check its displayed cost. The base spell costs 7 mana and applies Burn in an area. A name alone does not tell you which spells a cat knows."
        ],
        [
          "Separate a low balance from a low limit",
          "Charisma affects maximum mana. The standard cap is three times Charisma. Intelligence affects mana recovery at the end of a turn. Check both the cap and the recovery amount before deciding to wait."
        ],
        [
          "Two cats with the same current mana",
          "Suppose each cat holds 5 mana and recovers 2 at the end of its turn. The first has 2 Charisma, so its cap is 6. It can only keep 6 mana, one short of the spell. The second has 3 Charisma and a cap of 9. With no spending or other effects, it reaches 7 and can cover the base cost."
        ],
        [
          "Choose your next action",
          "Waiting for one recovery works for the second cat. For the first, look for an affordable action or a way to raise the cap. Recheck the displayed numbers if an effect changes the cost or your stats."
        ]
      ],
      "next": [
        "Compare Fire Blast and Fire Blast+ damage",
        "/abilities/fireball/"
      ],
      "sources": [
        {
          "label": "Tutorial cats and starting abilities",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/tutorial_cats"
        },
        {
          "label": "Named special stray records",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/special_strays"
        },
        {
          "label": "Random names and the list of possible names",
          "url": "https://mewgenics.wiki.gg/wiki/Cats/Name_List"
        },
        {
          "label": "Collars and class ability rewards",
          "url": "https://mewgenics.wiki.gg/wiki/Classes"
        },
        {
          "label": "Speed, initiative and mana stats",
          "url": "https://mewgenics.wiki.gg/wiki/Stats"
        },
        {
          "label": "Round order, tied initiative and default actions",
          "url": "https://mewgenics.wiki.gg/wiki/Battle"
        },
        {
          "label": "Fire Blast cost and Burn",
          "url": "https://mewgenics.wiki.gg/wiki/Fire_Blast"
        },
        {
          "label": "Mage ability data for Fireball",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/abilities/mage_abilities"
        }
      ],
      "reviewed": "2026-12-17"
    }
  },
  {
    "id": "mittens",
    "name": "Mittens",
    "abilities": [],
    "example": {
      "topic": "How much HP returns after a fight?",
      "summary": "Compare post-battle healing at 5, 7 and 9 Constitution. See why Health Regen can help this turn and why Heat Wave changes the result.",
      "lead": "At 5 Constitution, expect 5 HP back after an ordinary win if the cat has room to heal. If your cat needs help before the fight ends, check its Health Regen instead.",
      "sections": [
        [
          "Why the name does not tell you the role",
          "Mittens appears on the list of random birth names. We could not verify a fixed healer with that name. Use the Constitution and effects on your own cat. These examples use desktop 1.1 rules, separate from the Butch Jobs 1.2 beta."
        ],
        [
          "End of turn or end of battle?",
          "Health Regen works at the end of the cat’s own turn. Post-combat recovery happens at the end of battle. If the cat has 4 HP, 1 Health Regen and room to heal, a turn without other effects brings it to 5 HP. Do not count the post-battle heal while enemies are still attacking."
        ],
        [
          "Compare the same starting HP",
          "Suppose three cats each finish a fight at 4 HP, have room to heal and have no effects changing recovery. At 5 Constitution the first gains 5 HP and reaches 9. At 7 the second gains 6 and reaches 10. At 9 the third gains 7 and reaches 11."
        ],
        [
          "Count complete pairs above 5",
          "Below 5 Constitution, ordinary post-battle recovery equals Constitution. At 5 it starts at 5 HP, then each additional pair of Constitution points adds 1 HP. For example, 3 Constitution restores 3 HP."
        ],
        [
          "When the numbers change",
          "Check the weather and equipment before relying on that extra health. Under an unmitigated Heat Wave a standing cat gets no post-battle healing. With Bone Marrow equipped in an ordinary fight, the cat heals to full at battle end."
        ]
      ],
      "next": [
        "Compare Water Feeder healing with Burn damage",
        "/items/tide-charm/"
      ],
      "sources": [
        {
          "label": "Random names including Mittens",
          "url": "https://mewgenics.wiki.gg/wiki/Cats/Name_List"
        },
        {
          "label": "Constitution and post-battle healing",
          "url": "https://mewgenics.wiki.gg/wiki/Stats"
        },
        {
          "label": "Health Regen, post-combat recovery, Heat Wave and Bone Marrow",
          "url": "https://mewgenics.wiki.gg/wiki/Health"
        },
        {
          "label": "Desktop 1.1 and beta version history",
          "url": "https://mewgenics.wiki.gg/wiki/Version_History"
        },
        {
          "label": "Steam announcement for the separate Butch Jobs beta",
          "url": "https://store.steampowered.com/news/app/686060/view/687524885344290634"
        }
      ],
      "reviewed": "2026-12-17"
    }
  },
  {
    "id": "box",
    "name": "Box",
    "abilities": [],
    "example": {
      "topic": "Which hit gets through Holy Shield?",
      "summary": "Change the order of two hits to see what reaches your HP. Compare Holy Shield, ordinary Shield and Poison.",
      "lead": "One Holy Shield blocks the first ordinary hit, whether it deals 2 damage or 7. With two hits coming, check the smaller one first. It can use up your best protection.",
      "sections": [
        [
          "Read the shield icons",
          "Box is a nickname for this example. We could not confirm a fixed tank named Box in the tutorial or special stray records. Check the actual shields on your cat. These examples use desktop 1.1 mechanics."
        ],
        [
          "One hit for 7 damage",
          "Start with 8 HP, 3 Shield and 1 Holy Shield. The Holy Shield takes the entire hit and loses one stack. The cat still has 8 HP and all 3 ordinary Shield. Assume direct, blockable hits with no other effects."
        ],
        [
          "Two hits for the same total",
          "Start over with the same defenses. A 2-damage hit spends the Holy Shield. A second hit for 5 uses all 3 Shield, so 2 damage reaches the cat. That leaves 6 HP."
        ],
        [
          "What if the bigger hit lands first?",
          "A first hit for 5 spends the Holy Shield. The following 2 damage comes entirely out of ordinary Shield. This time the cat ends with 8 HP and 1 Shield. When choosing which enemy to stop, check how much damage will land after that first block."
        ],
        [
          "When both shields fail",
          "Poison bypasses both shield types. A cat starting its turn at 8 HP with 2 Poison takes 2 damage and drops to 6 HP even with both shields in place. Check the next Poison tick before counting on a shield to save a low-health cat."
        ]
      ],
      "next": [
        "Work out when to heal a poisoned cat",
        "/cats/biscuit/"
      ],
      "sources": [
        {
          "label": "Tutorial cat data",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/tutorial_cats"
        },
        {
          "label": "Named special stray data",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/special_strays"
        },
        {
          "label": "Shield and damage beyond its remaining points",
          "url": "https://mewgenics.wiki.gg/wiki/Shield"
        },
        {
          "label": "Holy Shield and damage instances",
          "url": "https://mewgenics.wiki.gg/wiki/Holy_Shield"
        },
        {
          "label": "Health and shield order",
          "url": "https://mewgenics.wiki.gg/wiki/Health"
        },
        {
          "label": "Poison timing, shield bypass and healing",
          "url": "https://mewgenics.wiki.gg/wiki/Poison_(Status)"
        },
        {
          "label": "Desktop 1.1 version history",
          "url": "https://mewgenics.wiki.gg/wiki/Version_History"
        },
        {
          "label": "Steam announcement for the separate Butch Jobs beta",
          "url": "https://store.steampowered.com/news/app/686060/view/687524885344290634"
        }
      ],
      "reviewed": "2026-12-17"
    }
  },
  {
    "id": "phantom",
    "name": "Phantom",
    "abilities": [],
    "example": {
      "topic": "Shadow or Shadowstep?",
      "summary": "Check which teleport your cat has, what it costs and whether you can get back out.",
      "lead": "Phantom appears in the random name list. Before trying a flank, check your cat’s own abilities. Two similar Thief effects use different resources.",
      "sections": [
        [
          "Look at the movement action",
          "If your cat has the ZIP! passive, its move becomes Shadowstep. You can teleport past intervening obstacles to a valid destination. ZIP!+ gives one extra movement use each turn. A Thief collar can affect the abilities you are offered, so look for the passive itself before committing."
        ],
        [
          "Look at the spell list",
          "Shadow is an active spell. It costs 4 mana and puts the caster behind a unit. Try the target before you spend anything on the approach. The spell needs an available landing tile directly behind the unit."
        ],
        [
          "Plan the return trip",
          "Imagine Phantom has base ZIP!, one available move and no other way to reposition. Teleporting in uses the only move. With ZIP!+ under the same conditions, two uses minus one leaves one. Check that a safe destination is within reach before counting on that exit."
        ],
        [
          "When to stay put",
          "If Shadow cannot place you behind the target and your only move would leave you exposed, wait for a better approach. A familiar name tells you nothing about the escape options in this fight."
        ]
      ],
      "next": [
        "Check the landing tile and follow-up attack",
        "/strategies/shadow-flank/"
      ],
      "sources": [
        {
          "label": "Random names and the list of possible names",
          "url": "https://mewgenics.wiki.gg/wiki/Cats/Name_List"
        },
        {
          "label": "Collars and class ability rewards",
          "url": "https://mewgenics.wiki.gg/wiki/Classes"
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
          "label": "Shadow spell, targeting and upgrade",
          "url": "https://mewgenics.wiki.gg/wiki/Shadow"
        },
        {
          "label": "Shadow and Shadow2 targeting records",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/abilities/thief_abilities"
        }
      ],
      "reviewed": "2026-12-17"
    }
  },
  {
    "id": "goldie",
    "name": "Goldie",
    "abilities": [],
    "example": {
      "topic": "Can you count on a critical hit?",
      "summary": "Estimate physical crit chance from Luck, add Crit Chance Up and check whether a normal hit can finish the target.",
      "lead": "If your attack deals 4 damage and the enemy has 6 HP, plan for 2 HP left. A critical hit can finish the target, but even 8 Luck and 4 stacks of Crit Chance Up only give a 20% chance in this example.",
      "sections": [
        [
          "Start with the attack type",
          "Goldie appears on the list of random birth names. We could not verify a special loot bonus tied to that name. Use the Luck and attack details on your own cat. These desktop 1.1 examples use an ordinary player cat, a physical hit and no built-in crit bonus."
        ],
        [
          "Turn Luck into a percentage",
          "Each point of Luck adds 2 percentage points to the base chance of a critical hit. With no other modifiers, 5 Luck gives 10% and 8 Luck gives 16%. The three extra points of Luck add 6 percentage points."
        ],
        [
          "Add a visible bonus once",
          "Each stack of Crit Chance Up adds one percentage point. Four stacks bring the 8 Luck example from 16% to 20%. That leaves an 80% chance of an ordinary hit, assuming the attack connects. The bonus changes the same roll."
        ],
        [
          "Decide whether to save a second attack",
          "Suppose the target has 6 HP and no shields or damage modifiers. A normal hit for 4 leaves 2 HP. With the default critical multiplier, a crit deals 8 damage. Keep a follow-up ready if leaving that enemy alive would cost you the battle."
        ],
        [
          "Check again for magic",
          "Luck does not give magic damage the same random crit roll. If you switch to a spell, check its damage type and whether any effect explicitly forces a critical hit."
        ]
      ],
      "next": [
        "See how Shadow and Shadowstep differ",
        "/cats/phantom/"
      ],
      "sources": [
        {
          "label": "Names assigned at birth",
          "url": "https://mewgenics.wiki.gg/wiki/Cats/Name_List"
        },
        {
          "label": "Stats, critical chance and downed units",
          "url": "https://mewgenics.wiki.gg/wiki/Stats"
        },
        {
          "label": "Luck and random critical hits",
          "url": "https://mewgenics.wiki.gg/wiki/Luck"
        },
        {
          "label": "Crit Chance Up stacks",
          "url": "https://mewgenics.wiki.gg/wiki/Crit_Chance_Up_(Status)"
        },
        {
          "label": "Physical and magical hits and the critical multiplier",
          "url": "https://mewgenics.wiki.gg/wiki/Damage_Mechanics"
        },
        {
          "label": "Desktop 1.1 version history",
          "url": "https://mewgenics.wiki.gg/wiki/Version_History"
        },
        {
          "label": "Steam announcement for the separate Butch Jobs beta",
          "url": "https://store.steampowered.com/news/app/686060/view/687524885344290634"
        }
      ],
      "reviewed": "2026-12-17"
    }
  },
  {
    "id": "biscuit",
    "name": "Biscuit",
    "abilities": [],
    "example": {
      "topic": "When should a Cleric heal Poison?",
      "summary": "Compare one Cleric heal before and after a Poison tick. Check how many stacks remain and whether the patient can wait.",
      "lead": "If a standing ally has 3 HP and 2 Poison, using a 5 HP heal before its turn can leave it at 6 HP after the tick. Waiting until after the tick leaves it at 5 HP after that same heal.",
      "sections": [
        [
          "Check who can act first",
          "Biscuit is a possible random birth name. In this example it labels a Cleric with Melee Attack / Heal. Check the turn order and the action on your actual cat. These examples use desktop 1.1 rules."
        ],
        [
          "Stand beside the patient",
          "The Cleric’s default basic action heals an ally one tile away in a cardinal direction. Its base heal is 5 and scales with Strength. It damages enemies instead. This example uses a standing ally, an ordinary 5 HP heal before Poison, room for the whole heal and no other effects."
        ],
        [
          "Heal before the ally acts",
          "Poison reduces the heal by 1 and the heal removes one stack. The patient gains 4 HP, going from 3 to 7. One Poison remains. It deals 1 damage at the start of the patient’s turn, leaving 6 HP."
        ],
        [
          "Let the tick happen first",
          "At the start of its turn the ally takes 2 damage and falls from 3 HP to 1. Both stacks remain until the heal. The same heal then restores 4 HP and removes one stack, leaving 5 HP and 1 Poison."
        ],
        [
          "When waiting costs a turn",
          "At just 2 HP with 2 Poison, the ally would reach zero before the late heal. A downed cat needs revival before ordinary healing works. If the Cleric can reach the patient now, heal before the tick."
        ]
      ],
      "next": [
        "Compare Poison with Burn and Bleed timing",
        "/status/"
      ],
      "sources": [
        {
          "label": "Names assigned at birth",
          "url": "https://mewgenics.wiki.gg/wiki/Cats/Name_List"
        },
        {
          "label": "Cleric basic action",
          "url": "https://mewgenics.wiki.gg/wiki/Cleric"
        },
        {
          "label": "Melee Attack / Heal range, damage and healing",
          "url": "https://mewgenics.wiki.gg/wiki/Melee_Attack_-_Heal"
        },
        {
          "label": "Poison timing, shield bypass and healing",
          "url": "https://mewgenics.wiki.gg/wiki/Poison_(Status)"
        },
        {
          "label": "Stats, critical chance and downed units",
          "url": "https://mewgenics.wiki.gg/wiki/Stats"
        },
        {
          "label": "Desktop 1.1 version history",
          "url": "https://mewgenics.wiki.gg/wiki/Version_History"
        },
        {
          "label": "Steam announcement for the separate Butch Jobs beta",
          "url": "https://store.steampowered.com/news/app/686060/view/687524885344290634"
        }
      ],
      "reviewed": "2026-12-17"
    }
  },
  {
    "id": "tornado",
    "name": "Tornado",
    "abilities": [],
    "example": {
      "topic": "Who acts first?",
      "summary": "Work out how Speed changes initiative and when the turn order can surprise you.",
      "lead": "Tornado appears in the random name list. Read the turn order before relying on a fast cat to act twice. Speed helps determine who acts first. A second turn requires a separate reason.",
      "sections": [
        [
          "Compare two cats",
          "For an ordinary initiative calculation, add twice the unit’s Speed to its base initiative. Suppose both cats have a base of zero. If Tornado has Speed 7 and an ally has Speed 5, their initiatives are 14 and 10. Tornado goes first among the pair."
        ],
        [
          "Check the tie",
          "Give the ally 2 more Speed before the round starts. Both now have Speed 7 and initiative 14. Ties are resolved randomly. If the ally must act first to set up a hit, wait to see the order before committing to that plan."
        ],
        [
          "Read the enemy turns too",
          "Some enemies have fixed initiative and some get bonus turns. Speed changes can also alter the order during the round. Check the next enemy portrait after a change, especially if you were counting on two allies acting together."
        ],
        [
          "Movement versus another turn",
          "A normal turn gives one movement action and one basic attack by default. ZIP!+ grants an extra movement use. That extra move alone gives you no additional basic attack."
        ]
      ],
      "next": [
        "Compare ZIP! and ZIP!+ movement",
        "/abilities/shadow-step/"
      ],
      "sources": [
        {
          "label": "Random names and the list of possible names",
          "url": "https://mewgenics.wiki.gg/wiki/Cats/Name_List"
        },
        {
          "label": "Speed, initiative and mana stats",
          "url": "https://mewgenics.wiki.gg/wiki/Stats"
        },
        {
          "label": "Round order, tied initiative and default actions",
          "url": "https://mewgenics.wiki.gg/wiki/Battle"
        },
        {
          "label": "ZIP! and the extra movement on ZIP!+",
          "url": "https://mewgenics.wiki.gg/wiki/ZIP!"
        },
        {
          "label": "Thief passive data for Zip",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/passives/thief_passives"
        }
      ],
      "reviewed": "2026-12-17"
    }
  },
  {
    "id": "mossback",
    "name": "Mossback",
    "abilities": [],
    "example": {
      "topic": "When does Thorns hit back?",
      "summary": "Compare an adjacent melee hit with a longer reach attack. Count how much damage the attacker takes from a Tank with the base Thorns passive.",
      "lead": "A Tank with the base Thorns passive returns 2 damage on contact. A melee attacker standing farther away can use reach to avoid that damage. Count contacts before deciding where to stand.",
      "sections": [
        [
          "Check the passive on your Tank",
          "Mossback is a nickname for a hypothetical Tank. We could not confirm a fixed Mossback build in the tutorial or special stray data. In desktop 1.1, the base Thorns passive grants 2 stacks. Each deals 1 typeless damage to a unit making contact."
        ],
        [
          "Does the attacker need to be adjacent?",
          "A physical melee attack from a neighboring tile makes contact. A diagonal neighbor also counts if the attack can reach that tile. If the attacker uses reach from two tiles away on an open row, the same kind of hit no longer makes contact."
        ],
        [
          "Two hits on the same Tank",
          "Suppose the attacker has 5 HP and the Tank stays standing throughout. Ignore shields, healing and other effects. Two adjacent physical melee hits make two contacts. The attacker falls from 5 HP to 3 on the first, then to 1 on the second."
        ],
        [
          "Move the attacker back",
          "Start again at 5 HP. Make one adjacent hit, then use reach for the next hit from two tiles away. Only the first costs the attacker 2 HP, leaving 3. If both attacks use reach from that distance, the attacker keeps all 5 HP in this example."
        ],
        [
          "When to recalculate",
          "Thorns+ starts at 4 stacks and gains a stack each time the bearer takes damage. Check the current count before the next contact. Also check whether the Tank is downed. Thorns stays on a downed unit but becomes inactive."
        ]
      ],
      "next": [
        "Compare a single hit with two hits against Holy Shield",
        "/cats/box/"
      ],
      "sources": [
        {
          "label": "Names assigned at birth",
          "url": "https://mewgenics.wiki.gg/wiki/Cats/Name_List"
        },
        {
          "label": "Tutorial cat data",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/tutorial_cats"
        },
        {
          "label": "Named special stray data",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/special_strays"
        },
        {
          "label": "Tank passive and upgraded Thorns",
          "url": "https://mewgenics.wiki.gg/wiki/Thorns_(Ability)"
        },
        {
          "label": "Contact damage per stack and downed units",
          "url": "https://mewgenics.wiki.gg/wiki/Thorns_(Status)"
        },
        {
          "label": "Contact, reach and critical damage",
          "url": "https://mewgenics.wiki.gg/wiki/Damage_Mechanics"
        },
        {
          "label": "Desktop 1.1 version history",
          "url": "https://mewgenics.wiki.gg/wiki/Version_History"
        },
        {
          "label": "Steam announcement for the separate Butch Jobs beta",
          "url": "https://store.steampowered.com/news/app/686060/view/687524885344290634"
        }
      ],
      "reviewed": "2026-12-17"
    }
  },
  {
    "id": "sprinkles",
    "name": "Sprinkles",
    "abilities": [],
    "example": {
      "topic": "Why is my Water Bottle still empty?",
      "summary": "Check the difference between becoming Wet and applying Water. See when Hose Off can refill a Water Bottle.",
      "lead": "Sprinkles is a random cat name. For this desktop 1.1 example, imagine a cat wearing a Water Feeder and carrying a Water Bottle. The feeder can make the cat Wet without refilling the bottle.",
      "sections": [
        [
          "Check the equipment first",
          "Look for Water Feeder in the neck slot and Water Bottle in the trinket slot. The feeder applies Wet at the start of the cat’s turn. It also adds 1 Health Regen. The bottle holds up to 2 drinks, and a drink normally heals 5 HP before modifiers."
        ],
        [
          "What refills the bottle?",
          "The bottle checks whether its wearer receives a Water element effect. Water Feeder applies a status directly. Seeing the Wet icon after the turn starts is therefore a poor way to tell whether a refill happened. Check the uses on the trinket."
        ],
        [
          "One drink left and a debuff to clear",
          "Suppose the bottle has 1 use left. If a teammate knows Hose Off and can target Sprinkles, the spell clears debuffs and applies Water. The counter rises to 2. An empty bottle would also refill to 2. A full one gains no extra uses."
        ],
        [
          "Spend the cast or save it?",
          "Base Hose Off costs 5 mana. Hose Off+ costs 0. Under ordinary rules either version can be cast once per battle. With a full bottle, I’d save the spell unless someone needs a debuff removed. Check your cat’s actual spells before counting on the cast."
        ]
      ],
      "next": [
        "Check Wet and Health Regen timing",
        "/status/"
      ],
      "sources": [
        {
          "label": "Random names including Sprinkles",
          "url": "https://mewgenics.wiki.gg/wiki/Cats/Name_List"
        },
        {
          "label": "Tutorial cat templates",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/tutorial_cats"
        },
        {
          "label": "Named special stray records",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/special_strays"
        },
        {
          "label": "Water Bottle uses, refills and exceptions",
          "url": "https://mewgenics.wiki.gg/wiki/Water_Bottle"
        },
        {
          "label": "Water Bottle item data",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/items/trinkets"
        },
        {
          "label": "Water Feeder timing and slot",
          "url": "https://mewgenics.wiki.gg/wiki/Water_Feeder"
        },
        {
          "label": "Water Feeder item data",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/items/neck_items"
        },
        {
          "label": "Hose Off and the upgraded spell",
          "url": "https://mewgenics.wiki.gg/wiki/Hose_Off"
        },
        {
          "label": "Hose Off mana, cast limit and Water element",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/abilities/colorless_abilities"
        },
        {
          "label": "Desktop version history and the 1.1 release branch",
          "url": "https://mewgenics.wiki.gg/wiki/Version_History"
        },
        {
          "label": "Steam announcement for the separate Butch Jobs 1.2 beta",
          "url": "https://store.steampowered.com/news/app/686060/view/687524885344290634"
        }
      ],
      "reviewed": "2026-12-17"
    }
  },
  {
    "id": "oracle",
    "name": "Oracle",
    "abilities": [],
    "example": {
      "topic": "When should a Hunter cast Marked?",
      "summary": "Check the shared range of Marked and Lobbed Shot. Compare the same physical hit against a shielded target before and after spending 5 mana.",
      "lead": "If your Hunter has Marked and a basic attack ready, check the distance first. A target four tiles away on a clear row is in range of both actions. Cast Marked before firing to take advantage of the guaranteed critical hit.",
      "sections": [
        [
          "Check the actual Hunter",
          "Oracle labels a worked example. The tutorial and special stray records do not establish a fixed Oracle character. This desktop 1.1 example uses a Hunter who has learned the base Marked spell and still has the default Lobbed Shot."
        ],
        [
          "Check range and mana together",
          "Both actions reach three to five tiles on an open row. Assume the usual mana costs. A target two tiles away is too close. Marked costs 5 mana, while the basic shot costs none. With 5 mana and an unused basic attack, you can cast the spell and fire this turn. With 4 mana, you are one short of the spell cost."
        ],
        [
          "Shoot without the mark",
          "Take a Hunter with 5 Dexterity and an ordinary target with 9 HP and 3 Shield. Assume no other damage modifiers, reflection or special defenses. A normal Lobbed Shot that connects without a critical hit deals 4 physical damage. Shield absorbs 3. The target loses 1 HP and has 8 left."
        ],
        [
          "Mark the target first",
          "Reset to 9 HP and 3 Shield. While Marked is active, incoming physical damage cannot miss, bypasses Shield and Holy Shield and has a 100% critical chance. With the usual double damage, the shot deals 8 directly to HP. The target survives with 1 HP. Plan a follow-up if you need to finish it."
        ],
        [
          "Can another cat use the mark?",
          "An ally can benefit from the same effect with physical damage. One stack expires at the end of the marked unit’s turn. Check the order of turns before relying on a later attacker. Also check for Reflect, which can still send the projectile back."
        ]
      ],
      "next": [
        "Estimate critical chance without Marked",
        "/cats/goldie/"
      ],
      "sources": [
        {
          "label": "Names assigned at birth",
          "url": "https://mewgenics.wiki.gg/wiki/Cats/Name_List"
        },
        {
          "label": "Tutorial cat data",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/tutorial_cats"
        },
        {
          "label": "Named special stray data",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/special_strays"
        },
        {
          "label": "Hunter basic action and Dexterity",
          "url": "https://mewgenics.wiki.gg/wiki/Hunter"
        },
        {
          "label": "Marked spell cost, range and Reflect",
          "url": "https://mewgenics.wiki.gg/wiki/Marked_(Ability)"
        },
        {
          "label": "Marked status and duration",
          "url": "https://mewgenics.wiki.gg/wiki/Marked_(Status)"
        },
        {
          "label": "Lobbed Shot range and physical damage",
          "url": "https://mewgenics.wiki.gg/wiki/Lobbed_Shot_(Hunter)"
        },
        {
          "label": "Basic attack and spell costs",
          "url": "https://mewgenics.wiki.gg/wiki/Abilities"
        },
        {
          "label": "Contact, reach and critical damage",
          "url": "https://mewgenics.wiki.gg/wiki/Damage_Mechanics"
        },
        {
          "label": "Shield and damage beyond its remaining points",
          "url": "https://mewgenics.wiki.gg/wiki/Shield"
        },
        {
          "label": "Desktop 1.1 version history",
          "url": "https://mewgenics.wiki.gg/wiki/Version_History"
        },
        {
          "label": "Steam announcement for the separate Butch Jobs beta",
          "url": "https://store.steampowered.com/news/app/686060/view/687524885344290634"
        }
      ],
      "reviewed": "2026-12-17"
    }
  },
  {
    "id": "rustback",
    "name": "Rustback",
    "abilities": [],
    "example": {
      "topic": "Will Burning Paws stop the next attack?",
      "summary": "Compare Burning Paws and Burning Paws+ on a Mage. Check the enemy’s HP after the hit to see whether Burn can finish it before it acts.",
      "lead": "If an ordinary enemy has 3 HP left after your basic attack, base Burning Paws gives it time to act. Burning Paws+ can finish it at the start of its next turn. That difference matters if the enemy goes next.",
      "sections": [
        [
          "Check your Mage’s passive",
          "Rustback is a nickname for this example. We couldn’t verify a fixed Rustback build in the tutorial or special stray records. On desktop 1.1, a Mage with Burning Paws inflicts 2 Burn with a basic attack. The upgraded passive inflicts 5 instead."
        ],
        [
          "Start counting after the hit",
          "Use the HP left after the attack itself. Assume a single hit, no previous Burn, no other damage or healing and no resistances or extra triggers. Each stack deals 1 damage at the start of the target’s turn. Then Burn falls by one stack."
        ],
        [
          "Can another cat switch targets?",
          "At 3 HP with 2 Burn, the enemy takes 2 and has 1 HP left to act. The remaining stack deals 1 at the start of its following turn. If another cat acts before the enemy, use it to deal that last point of damage now. At 2 HP, the first tick alone is enough."
        ],
        [
          "Check the upgraded limit",
          "With 5 Burn, an enemy at 5 HP reaches zero on the first tick. At 6 HP it survives that tick with 1 HP and 4 Burn. Count only the first tick when deciding whether to let the enemy take its turn."
        ]
      ],
      "next": [
        "Check who acts before the target",
        "/cats/tornado/"
      ],
      "sources": [
        {
          "label": "Tutorial cat records",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/tutorial_cats"
        },
        {
          "label": "Special stray records",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/special_strays"
        },
        {
          "label": "Burning Paws and the upgrade",
          "url": "https://mewgenics.wiki.gg/wiki/Burning_Paws"
        },
        {
          "label": "Mage passive data for BurningPaws",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/passives/mage_passives"
        },
        {
          "label": "Burn damage and stack loss",
          "url": "https://mewgenics.wiki.gg/wiki/Burn_(Status)"
        },
        {
          "label": "Turn order and the zero HP threshold",
          "url": "https://mewgenics.wiki.gg/wiki/Battle"
        },
        {
          "label": "Downed units and turns",
          "url": "https://mewgenics.wiki.gg/wiki/Health"
        },
        {
          "label": "Desktop version history and the 1.1 release",
          "url": "https://mewgenics.wiki.gg/wiki/Version_History"
        },
        {
          "label": "Steam notes for the separate Butch Jobs 1.2 beta",
          "url": "https://store.steampowered.com/news/app/686060/view/687524885344290634"
        }
      ],
      "reviewed": "2026-12-18"
    }
  },
  {
    "id": "midnight",
    "name": "Midnight Empress",
    "abilities": [],
    "example": {
      "topic": "Can Bleed wait another round?",
      "summary": "Count Bleed damage across two rounds. Decide when a Cleric needs to spend 3 mana on Cleanse, even if the injured cat has both shields.",
      "lead": "At 5 HP with 2 Bleed, a cat can survive one normal round end. The next Bleed hit will down it if nothing changes. Look for a turn where a Cleric can reach the cat before that second hit.",
      "sections": [
        [
          "Check your Bleed count",
          "Midnight Empress is a nickname for this example. Midnight appears on the random name list, but the tutorial and special stray records do not establish a fixed Midnight Empress build. Use your cat’s current HP and Bleed count under desktop 1.1 rules."
        ],
        [
          "Count the remaining round ends",
          "Bleed normally deals damage at the end of the round. Each time it deals damage, it adds one stack. Several cats can act in the same round. Advancing from one cat to the next does not by itself trigger Bleed. Some abilities can trigger it early, so check the stack again if that happens."
        ],
        [
          "Will Shield buy another round?",
          "Start with 5 HP and 2 Bleed. Assume no other damage, recovery or extra triggers. The first round ends with a hit for 2, leaving 3 HP and 3 Bleed. The next hit deals 3, reaching zero HP. Both ordinary Shield and Holy Shield let Bleed through."
        ],
        [
          "Choose the last safe turn",
          "A Cleric with the base Cleanse spell can spend 3 mana to remove all debuffs from one target up to five tiles away, including the caster. If the Cleric acts between those hits and can reach the patient, Cleanse removes all 3 Bleed. The cat keeps its remaining 3 HP. Clearing Bleed does not restore the 2 HP already lost."
        ],
        [
          "What changes at 2 HP?",
          "With 2 HP and 2 Bleed, the first hit already reaches zero. Look for a way to clear the stacks before this round ends. If the cat goes down, ordinary healing cannot restore its HP until it is revived."
        ]
      ],
      "next": [
        "Check when a Cleric should heal Poison",
        "/cats/biscuit/"
      ],
      "sources": [
        {
          "label": "Names assigned at birth",
          "url": "https://mewgenics.wiki.gg/wiki/Cats/Name_List"
        },
        {
          "label": "Tutorial cat data",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/tutorial_cats"
        },
        {
          "label": "Named special stray data",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/special_strays"
        },
        {
          "label": "Bleed ticks, extra triggers and shield bypass",
          "url": "https://mewgenics.wiki.gg/wiki/Bleed_(Status)"
        },
        {
          "label": "How rounds and turns work",
          "url": "https://mewgenics.wiki.gg/wiki/Battle"
        },
        {
          "label": "Cleanse cost, range and targets",
          "url": "https://mewgenics.wiki.gg/wiki/Cleanse"
        },
        {
          "label": "Zero HP, downed cats and revival",
          "url": "https://mewgenics.wiki.gg/wiki/Stats"
        },
        {
          "label": "Desktop 1.1 version history",
          "url": "https://mewgenics.wiki.gg/wiki/Version_History"
        },
        {
          "label": "Steam announcement for the separate Butch Jobs beta",
          "url": "https://store.steampowered.com/news/app/686060/view/687524885344290634"
        }
      ],
      "reviewed": "2026-12-17"
    }
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
