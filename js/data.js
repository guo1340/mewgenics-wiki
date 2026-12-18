(function(root){
  root.WikiData = root.WikiData || {};
  if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    root.__GW_PRERENDER__ = true;
    require('./data/core.js');
    require('./data/cats.js');
    require('./data/abilities.js');
    require('./data/items.js');
    require('./data/enemies.js');
    require('./data/locations.js');
    require('./data/guides.js');
    require('./data/strategies.js');
    require('./data/classes.js');
    require('./data/mutations.js');
    require('./data/biomes.js');
    require('./data/search-index.js');
  } else {
    Object.assign(root.WikiData, {
  "pages": {
    "getting-started": {
      "title": "Getting Started",
      "body": "\n        <p>Mewgenics is a tactical roguelike life-sim built around two connected halves: turn-based grid combat and long-term cat breeding. A single run matters, but the bloodline matters more.</p>\n        <h3>The core loop</h3>\n        <ol>\n          <li>Choose a team of cats with classes, stats, skills, equipment, quirks, and mutations.</li>\n          <li>Fight through procedurally generated tactical encounters.</li>\n          <li>Bring survivors home with experience, scars, items, and new breeding value.</li>\n          <li>Breed stronger kittens by passing down stats, skills, mutations, and useful traits.</li>\n          <li>Use furniture and room planning to influence breeding outcomes.</li>\n        </ol>\n        <div class=\"callout\">The important mindset: do not only protect the current run. Protect the future breeding pool.</div>\n        <h3>Early priorities</h3>\n        <ul>\n          <li>Keep at least one strong breeder safe at home instead of risking every good cat.</li>\n          <li>Do not ignore disorders, injuries, or bad inherited traits. They can poison later generations.</li>\n          <li>Learn status effects early; many losses come from chain reactions rather than raw enemy damage.</li>\n          <li>Use simple classes first: Fighter, Tank, Hunter, and Mage are easier to understand than advanced synergy builds.</li>\n          <li>Document good parents. A cat with strong stats and useful inherited skills can be more valuable than a single strong fighter.</li>\n        </ul>\n      "
    },
    "genetics": {
      "title": "Genetics",
      "body": "\n        <p>Genetics in Mewgenics is about inheritance across generations. Public breeding notes and community testing suggest that kittens inherit stats, spells/skills, passives, disorders, voices, and mutations through multiple layered rolls rather than one simple “copy parent” rule.</p>\n        <h3>What can pass down?</h3>\n        <ul>\n          <li><strong>Stats:</strong> each stat can favor one parent, with stimulation improving the chance of inheriting the better value.</li>\n          <li><strong>Skills/spells:</strong> skill inheritance is one of the biggest reasons to breed deliberately.</li>\n          <li><strong>Mutations:</strong> many mutations are inheritable and can define a bloodline.</li>\n          <li><strong>Disorders and defects:</strong> bad traits can also persist, especially with inbreeding or poor bloodline control.</li>\n          <li><strong>Cosmetic/body traits:</strong> body-part mutations and voices can persist across generations.</li>\n        </ul>\n        <div class=\"callout tip\">Stimulation is useful, but community formula notes suggest it is not magic by itself. Good parents, good rooms, and clean bloodline management still matter.</div>\n        <h3>Practical rule</h3>\n        <p>Breed for a purpose. Decide whether the cat is a combat carry, a breeder, a mutation project, or disposable exploration stock. Keeping every mediocre cat makes the house worse over time.</p>\n      "
    },
    "breeding": {
      "title": "Breeding",
      "body": "\n        <p>Breeding is the long-term progression system. Surviving cats eventually feed the next generation, and good breeding decisions can matter more than one lucky combat run.</p>\n        <h3>Breeding goals</h3>\n        <ul>\n          <li><strong>Stat lines:</strong> preserve high values in the stats that matter for the class.</li>\n          <li><strong>Skill inheritance:</strong> pass down rare or build-defining skills and passives.</li>\n          <li><strong>Mutation curation:</strong> keep positive mutations and remove or isolate harmful ones.</li>\n          <li><strong>Disorder control:</strong> do not let severe disorders become normal in the bloodline.</li>\n          <li><strong>Room planning:</strong> furniture and home stats influence outcomes, especially mutation-heavy breeding.</li>\n        </ul>\n        <h3>Community breeding pattern</h3>\n        <ol>\n          <li>Use safe runs to identify cats with strong stats or rare skills.</li>\n          <li>Keep the best parents at home instead of risking them immediately.</li>\n          <li>Create a main breeding room for clean, high-quality lines.</li>\n          <li>Create a mutation/testing room for risky red mutations, disorders, or experimental cats.</li>\n          <li>Only merge a cat back into the main line if it improves the bloodline.</li>\n        </ol>\n        <div class=\"callout warn\">Inbreeding can concentrate good traits, but it also increases the chance of birth defects and inherited problems. Use it deliberately, not randomly.</div>\n      "
    },
    "combat": {
      "title": "Combat",
      "body": "\n        <p>Combat is turn-based and grid-based. Cats and enemies use movement, active skills, passive effects, terrain, objects, weather, and status effects to create tactical chain reactions.</p>\n        <h3>Combat priorities</h3>\n        <ul>\n          <li><strong>Action economy:</strong> extra turns, first-turn effects, summons, and disables are extremely valuable.</li>\n          <li><strong>Positioning:</strong> chokepoints, line of sight, knockback, and hazards often matter more than raw damage.</li>\n          <li><strong>Status control:</strong> Burn, Wet, Frozen, Bleed, Curse, Charm, Madness, Root, and Stun can swing fights.</li>\n          <li><strong>Protect carries:</strong> injuries can damage the long-term breeding plan, not just the current run.</li>\n        </ul>\n        <h3>Beginner combat plan</h3>\n        <ol>\n          <li>Kill enemy status casters and ranged units first.</li>\n          <li>Do not spend all movement walking into unknown threats.</li>\n          <li>Use tanks to block lanes, not to chase enemies across the map.</li>\n          <li>Save burst skills for enemies that are about to act.</li>\n          <li>Retreat mentally before disaster: losing one run can be fine; losing your best bloodline is not.</li>\n        </ol>\n      "
    }
  },
  "sources": [
    {
      "name": "Official Steam page",
      "url": "https://store.steampowered.com/app/686060/Mewgenics/",
      "note": "Official feature overview and release information."
    },
    {
      "name": "Mewgenics Wiki.gg",
      "url": "https://mewgenics.wiki.gg/",
      "note": "Community wiki reference for mutations, classes, abilities, disorders, and status effects."
    },
    {
      "name": "Steam Community Guides",
      "url": "https://steamcommunity.com/app/686060/guides/",
      "note": "Community strategy, breeding, and getting-started guides."
    }
  ],
  "statuses": [
    {
      "id": "burn",
      "name": "Burn",
      "timing": "Start of the affected unit’s turn",
      "effect": "Take 1 damage per stack, then lose one stack. Water clears the whole stack. Wind adds one if the unit is already burning.",
      "url": "https://mewgenics.wiki.gg/wiki/Burn_(Status)"
    },
    {
      "id": "poison",
      "name": "Poison",
      "timing": "Start of the affected unit’s turn",
      "effect": "Take 1 damage per stack. The count stays put. A heal restores 1 less HP and removes one Poison stack.",
      "url": "https://mewgenics.wiki.gg/wiki/Poison_(Status)"
    },
    {
      "id": "bleed",
      "name": "Bleed",
      "timing": "End of the round",
      "effect": "Take damage equal to the stack count. Each time Bleed triggers, its count goes up by one. Watch for abilities that trigger it early.",
      "url": "https://mewgenics.wiki.gg/wiki/Bleed_(Status)"
    },
    {
      "id": "health-regen",
      "name": "Health Regen",
      "timing": "End of the affected unit’s turn",
      "effect": "Restore 1 HP per point of ordinary Health Regen. If Burn would down your cat at turn start, plan to help it before this heal.",
      "url": "https://mewgenics.wiki.gg/wiki/Health_Regen_(Status)"
    },
    {
      "id": "wet",
      "name": "Wet",
      "timing": "Until Fire or the next turn start",
      "effect": "A Wet unit conducts electricity. Ice can freeze it. Water applies Wet and removes Burn, so check the order of your spells.",
      "url": "https://mewgenics.wiki.gg/wiki/Wet_(Status)"
    },
    {
      "id": "stun",
      "name": "Stun",
      "timing": "Next turn",
      "effect": "One Stun makes a unit skip its next turn. Applying Stun 1 twice leaves Stun 1. Reapplying a higher count replaces the lower count.",
      "url": "https://mewgenics.wiki.gg/wiki/Stun_(Status)"
    },
    {
      "id": "immobile",
      "name": "Immobile",
      "timing": "Movement actions",
      "effect": "The unit loses its movement action and most movement spells. Ordinary stacks fall by one at each turn end after the application turn. A permanent version also exists.",
      "url": "https://mewgenics.wiki.gg/wiki/Immobile_(Status)"
    },
    {
      "id": "marked",
      "name": "Marked",
      "timing": "Incoming physical damage",
      "effect": "Physical damage cannot miss, has 100% critical chance and bypasses Shield and Holy Shield. One stack expires at the end of the marked unit’s turn. Check the damage type before spending a spell.",
      "url": "https://mewgenics.wiki.gg/wiki/Marked_(Status)"
    },
    {
      "id": "stealth",
      "name": "Stealth",
      "timing": "When hit",
      "effect": "Ordinary Stealth gives 50% dodge chance and loses a stack when hit. Check for the variant that also loses Stealth on a basic attack.",
      "url": "https://mewgenics.wiki.gg/wiki/Stealth_(Status)"
    }
  ],
  "genes": [
    {
      "id": "F",
      "name": "Fire affinity (F)",
      "dominant": "Fire affinity",
      "recessive": "No affinity",
      "effect": "+10% fire damage when FF (homozygous dominant). +5% when Ff."
    },
    {
      "id": "W",
      "name": "Water affinity (W)",
      "dominant": "Water affinity",
      "recessive": "No affinity",
      "effect": "+10% water damage when WW."
    },
    {
      "id": "E",
      "name": "Earth affinity (E)",
      "dominant": "Earth affinity",
      "recessive": "No affinity",
      "effect": "+5 HP when EE."
    },
    {
      "id": "D",
      "name": "Dark affinity (D)",
      "dominant": "Dark affinity",
      "recessive": "No affinity",
      "effect": "Unlocks Curse abilities when DD. Reduced healing received."
    },
    {
      "id": "L",
      "name": "Long-haired (L)",
      "dominant": "Long-haired",
      "recessive": "Short-haired",
      "effect": "+1 defense when LL. Cosmetic when Ll."
    },
    {
      "id": "T",
      "name": "Tabby pattern (T)",
      "dominant": "Tabby",
      "recessive": "Solid coat",
      "effect": "Cosmetic. Used as breeding flag for some questlines."
    },
    {
      "id": "M",
      "name": "Mutant (M)",
      "dominant": "Mutant",
      "recessive": "Normal",
      "effect": "Random extra trait when MM. Effects vary wildly."
    },
    {
      "id": "B",
      "name": "Battle-Scarred (B)",
      "dominant": "Battle-Scarred",
      "recessive": "Pristine",
      "effect": "+1 attack per scar when BB. Stacks with combat history."
    },
    {
      "id": "S",
      "name": "Swift (S)",
      "dominant": "Swift",
      "recessive": "Steady",
      "effect": "+1 speed when SS."
    },
    {
      "id": "N",
      "name": "Nine-Lives (N)",
      "dominant": "Nine-Lives",
      "recessive": "Normal",
      "effect": "Survive a lethal blow once per fight when NN. Extremely rare."
    }
  ],
  "patches": [
    {
      "version": "Butch Jobs beta 1.2.21726",
      "date": "2026-12-14",
      "changes": [
        "If you stack area bonuses on Paw Missile, plan around separate shots landing across the target tiles. An older guide showing one enlarged impact describes the previous behaviour.",
        "Check the guaranteed rare slot before committing your coins. In Butch Jobs the slot now has an even chance of showing a rare or very rare item.",
        "The cactus set bonus works again. If you dropped the set because it failed to activate, check your beta version before selling it."
      ],
      "source": "https://steamcommunity.com/games/686060/announcements/detail/687524885344290635"
    },
    {
      "version": "Butch Jobs beta 1.2",
      "date": "2026-12-02",
      "changes": [
        "Keep a separate copy of your save before trying the beta. Once version 1.2 has saved a bloodline, switching branches will not make that file playable in the older version.",
        "Trying a new strategy on a long-running family? Keep the original backup untouched until you decide whether to stay on the beta."
      ],
      "source": "https://steamcommunity.com/games/686060/announcements/detail/694278903563291186"
    },
    {
      "version": "Beta Update 1.1",
      "date": "2026-04-29",
      "changes": [
        "Breeding update: the Mutation home stat no longer rerolls existing mutations or birth defects.",
        "Mutation stat behavior changed: simple +2/-1 mutations roll first; higher Mutation increases the chance for effect-based mutations.",
        "One-eye, one-ear, and one-eyebrow heads no longer incorrectly count as missing-part birth defects for the matching slot.",
        "Voice inheritance chance reduced from 98% to 75%.",
        "Class and breeding balance changes should be reviewed before following older meta guides."
      ]
    },
    {
      "version": "Launch / Early Access baseline",
      "date": "2026-02-10",
      "changes": [
        "Mewgenics released on Steam for Windows as a tactical roguelike life-sim about breeding and adventuring with cats.",
        "Core loop: send cats into tactical grid battles, bring survivors home, pass down skills/mutations/quirks, and build stronger bloodlines.",
        "Official feature count advertises 1000+ abilities, 900+ items, many mutations, and extensive environmental interactions."
      ]
    }
  ],
  "cats": [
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
  ],
  "abilities": [
    {
      "id": "fireball",
      "name": "Fire Blast",
      "aliases": [
        "Fireball"
      ],
      "heading": "Fire Blast and Fire Blast+",
      "description": "Fire Blast costs 7 mana. It deals 3 base magic damage and applies 2 Burn. Compare the initial hit with the damage that arrives on later turns.",
      "base": "Mage | 7 mana | Range 5 | 3 base magic damage and 2 Burn",
      "sections": [
        [
          "Where does it land?",
          "Choose a tile up to five tiles away. Fire Blast hits an area of radius one around that tile. Check the targeting preview before you commit. The Mage spell is listed as Fire Blast in the ability list and Fireball in the game data."
        ],
        [
          "Can it finish a target immediately?",
          "Suppose an enemy has 4 HP and takes the listed damage without modifiers. The base hit leaves it at 1 HP. If you need it gone before the next unit acts, use Fire Blast+ if available. The upgrade deals 5 base damage up front and applies 3 Burn for the same 7 mana."
        ],
        [
          "How much does Burn add?",
          "Burn deals damage equal to its stacks at the start of the affected unit's turn, then loses one stack. For the following totals, assume a fresh target with enough HP to survive, no damage modifiers and no other effects changing Burn."
        ],
        [
          "Base spell",
          "The first hit deals 3. At the next two turn starts the target takes 2 and then 1. The total is 3 + 2 + 1 = 6 damage."
        ],
        [
          "Upgraded spell",
          "The hit deals 5. Three turn starts add 3, then 2, then 1. The total is 5 + 3 + 2 + 1 = 11 damage. If Burn is cleared early, drop the remaining ticks from your estimate."
        ]
      ],
      "sources": [
        {
          "url": "https://mewgenics.wiki.gg/wiki/Fire_Blast",
          "label": "Fire Blast and Fire Blast+ descriptions",
          "site": "Mewgenics Wiki"
        },
        {
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/abilities/mage_abilities",
          "label": "Fireball and Fireball2 records, targeting and damage",
          "site": "Mewgenics Wiki"
        },
        {
          "url": "https://mewgenics.wiki.gg/wiki/Burn",
          "label": "Burn timing and stack loss",
          "site": "Mewgenics Wiki"
        }
      ],
      "lastUpdated": "2026-12-17"
    },
    {
      "id": "singe",
      "name": "Singe",
      "description": "We could not confirm Singe as a player ability in the published ability list or game data. Its effects, cost and character links are unverified."
    },
    {
      "id": "heal-lick",
      "name": "Heal Lick",
      "description": "We could not confirm Heal Lick as a player ability in the published ability list or game data. Its effects, cost and character links are unverified."
    },
    {
      "id": "soak",
      "name": "Soak",
      "description": "We could not confirm Soak as a player ability in the published ability list or game data. Its effects, cost and character links are unverified."
    },
    {
      "id": "stone-skin",
      "name": "Stone Skin",
      "description": "We could not confirm Stone Skin as a player ability in the published ability list or game data. Its effects, cost and character links are unverified."
    },
    {
      "id": "thump",
      "name": "Thump",
      "description": "We could not confirm Thump as a player ability in the published ability list or game data. Its effects, cost and character links are unverified."
    },
    {
      "id": "shadow-step",
      "name": "Shadowstep",
      "aliases": [
        "Shadow Step",
        "ZIP!"
      ],
      "heading": "Shadowstep with ZIP! and ZIP!+",
      "description": "The Thief passive ZIP! replaces movement with Shadowstep. Use the teleport to cross an obstacle and plan when to spend a second move with ZIP!+.",
      "base": "Thief | ZIP! replaces movement with a teleport",
      "sections": [
        [
          "Which ability should you look for?",
          "Look for ZIP! among the Thief passives. Shadowstep is the movement action it provides. Select movement and check the highlighted destinations before planning a route."
        ],
        [
          "Crossing a blocked path",
          "Imagine a wall between your cat and an open tile beside an enemy. A teleport skips the intervening tiles. If the tile across the wall is a legal destination, you can land there without tracing a path around the wall. Check where you will end up as carefully as what you skip."
        ],
        [
          "Can you get back out?",
          "Suppose you normally have one movement use per turn, with no other effects. With ZIP!, spending it to cross the wall leaves zero moves. If the landing tile is dangerous, consider ending somewhere safer on this side."
        ],
        [
          "When does ZIP!+ help?",
          "ZIP!+ gives one additional movement use per turn. In the same example, 1 + 1 = 2 uses. Spend one to cross the wall and you have one left to leave. Check that the return tile is selectable from the new position before relying on that escape."
        ]
      ],
      "sources": [
        {
          "url": "https://mewgenics.wiki.gg/wiki/ZIP!",
          "label": "ZIP! and ZIP!+ movement effects",
          "site": "Mewgenics Wiki"
        },
        {
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/abilities/basic_movement",
          "label": "Shadowstep teleport record",
          "site": "Mewgenics Wiki"
        },
        {
          "url": "https://mewgenicswiki.org/wiki/abilities/shadowstep",
          "label": "Shadowstep movement description",
          "site": "MewgenicsWiki.org"
        }
      ],
      "lastUpdated": "2026-12-17"
    },
    {
      "id": "curse-claw",
      "name": "Curse Claw",
      "description": "We could not confirm Curse Claw as a player ability in the published ability list or game data. Its effects, cost and character links are unverified."
    },
    {
      "id": "lucky-strike",
      "name": "Lucky Strike",
      "description": "We could not confirm Lucky Strike as a player ability in the published ability list or game data. Its effects, cost and character links are unverified."
    },
    {
      "id": "gust",
      "name": "Gust",
      "type": "wind",
      "class": "Mage",
      "cost": 3,
      "range": 5,
      "damage": 0,
      "effects": [
        "Knockback 1"
      ],
      "upgrade": {
        "name": "Gust+",
        "knockback": 3
      },
      "lastUpdated": "2026-12-17",
      "description": "Gust is a 3-mana Mage spell. It pushes each unit beside the chosen tile outward by one space. Gust+ pushes three spaces. Neither deals direct damage.",
      "sources": [
        {
          "label": "Gust and Gust+ targeting diagrams",
          "site": "The Mewgenics Wiki",
          "url": "https://mewgenics.wiki.gg/wiki/Gust"
        },
        {
          "label": "Mage ability data for Gust and Gust2",
          "site": "The Mewgenics Wiki",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/abilities/mage_abilities"
        },
        {
          "label": "Gust cost, element and base range",
          "site": "MewgenicsWiki.org",
          "url": "https://mewgenicswiki.org/wiki/abilities/gust-1"
        },
        {
          "label": "Base and upgraded knockback",
          "site": "JustGameGuides",
          "url": "https://justgameguides.com/game/mewgenics/abilities/gust"
        }
      ]
    },
    {
      "id": "bless",
      "name": "Bless",
      "description": "Look at the status gained after the heal. Cherubim gives Holy Shield. A separate enemy ability also named Bless gives Damage Up. Both leave the caster out.",
      "base": "Enemy actions | Holy Shield or Damage Up",
      "heading": "Which Bless did you see?",
      "lastUpdated": "2026-12-18",
      "sections": [
        [
          "A shield after the heal",
          "In The Infinite, Cherubim uses Bless on allies and tries to keep enemies outside the area. Its attack record, CherubimHeal, lists 4 healing and one Holy Shield. The shield blocks a whole instance of incoming damage. Check for the shield before spending a powerful single hit."
        ],
        [
          "More damage after the heal",
          "The other record, BBBless, targets allies only. It lists 5 healing and one Damage Up instead of a shield. Check the recipient for other effects before assuming the next hit will land. Neither enemy record tells you what a playable cat can learn."
        ],
        [
          "Why the green number can mislead",
          "Suppose a target is missing only 2 health. If recovery stops at full health, either 4 or 5 healing would restore just 2. That leaves the same visible gain. Compare the status icons before and after the action, then check who cast it. If you missed the icons and the caster, leave the identification open."
        ],
        [
          "What happens if you attack Cherubim?",
          "An ability hit can send Cherubim off the board and prime Crash for the next turn. Watch the marked area and move vulnerable cats out if you can. The marker belongs to the incoming attack, not to the earlier heal."
        ]
      ],
      "sources": [
        {
          "label": "Cherubim behavior, Bless and Crash",
          "site": "Mewgenics Wiki",
          "url": "https://mewgenics.wiki.gg/wiki/Cherubim"
        },
        {
          "label": "Compare CherubimHeal and BBBless",
          "site": "Mewgenics Wiki",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/abilities/special_enemy_abilities"
        }
      ]
    },
    {
      "id": "root-bind",
      "name": "Root Bind",
      "description": "We could not confirm Root Bind as a player ability in the published ability list or game data. Its effects, cost and character links are unverified."
    },
    {
      "id": "foresee",
      "name": "Foresee",
      "description": "We could not confirm Foresee as a player ability in the published ability list or game data. Its effects, cost and character links are unverified."
    },
    {
      "id": "death-mark",
      "name": "Death Mark",
      "description": "We could not confirm Death Mark as a player ability in the published ability list or game data. Its effects, cost and character links are unverified."
    },
    {
      "id": "tail-whip",
      "name": "Tail Whip",
      "heading": "Tail Whip and Tail Whip+",
      "description": "Tail Whip hits up to two tiles in front and two behind. Tail Whip+ doubles the reach on each side. See how to line up targets for one cast.",
      "base": "Fighter | 6 mana | 5 base physical damage per target | Two tiles on each side",
      "sections": [
        [
          "Where should the Fighter stand?",
          "Tail Whip costs 6 mana and strikes in a straight line through the Fighter. Check the rear tiles before you move. Standing between two enemies can put both in reach even when they are four tiles apart."
        ],
        [
          "Try a nine-tile row",
          "Label an open row A through I from left to right. Put your Fighter on E and aim along the row. Base Tail Whip covers C and D on the left and F and G on the right. The Fighter occupies E, outside the strike."
        ],
        [
          "What does Tail Whip+ change?",
          "The upgrade reaches four tiles in each direction. It adds A, B, H and I on this row. Both versions cost 6 mana and deal 5 base physical damage per target before melee ability bonuses and other modifiers."
        ],
        [
          "Is the extra reach useful?",
          "Suppose the only enemies are on C, G and H. The base version hits C and G for 2 × 5 = 10 damage across the two enemies. The upgrade also hits H for a total of 3 × 5 = 15. These estimates ignore bonuses and defenses. If H were empty, the two versions would hit the same targets for the same base damage."
        ]
      ],
      "sources": [
        {
          "url": "https://mewgenics.wiki.gg/wiki/Tail_Whip",
          "label": "Tail Whip and Tail Whip+ descriptions",
          "site": "Mewgenics Wiki"
        },
        {
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/abilities/fighter_abilities",
          "label": "Fighter records, base damage and tile offsets",
          "site": "Mewgenics Wiki"
        },
        {
          "url": "https://mewgenicswiki.org/wiki/abilities/tail-whip-1",
          "label": "Mana cost and melee damage",
          "site": "MewgenicsWiki.org"
        }
      ],
      "lastUpdated": "2026-12-17"
    }
  ],
  "items": [
    {
      "id": "spiked-collar",
      "name": "Spiked Collar",
      "slot": "neck",
      "rarity": "common",
      "effects": [
        "+3 attack"
      ],
      "description": "A practical collar with sharp metal studs. Adds bite to a swipe.",
      "drop": "Unverified"
    },
    {
      "id": "lucky-bell",
      "name": "Lucky Bell",
      "slot": "neck",
      "rarity": "uncommon",
      "effects": [
        "+10% crit chance",
        "+5 luck"
      ],
      "description": "A tiny bell that rings just before something good happens.",
      "drop": "Treat chests"
    },
    {
      "id": "tuna-treat",
      "name": "Tuna Treat",
      "slot": "consumable",
      "rarity": "common",
      "effects": [
        "+15 HP"
      ],
      "description": "A reliable, oily snack. Cats love it. Floors don't.",
      "drop": "Common loot"
    },
    {
      "id": "catnip",
      "name": "Small Catnip Baggy",
      "slot": "consumable",
      "rarity": "common",
      "effects": [
        "Gain 7 mana",
        "1 use"
      ],
      "example": {
        "topic": "Which Catnip covers a spell?",
        "summary": "Check the mana gap before spending a Catnip Baggy. Compare small and large bags, a Kilo of Catnip and pickups on the ground.",
        "lead": "Subtract the mana you have from the cost of the spell. For a gap of 1 to 7, a Small Catnip Baggy covers the difference if the cat has a use available and enough room under its mana cap.",
        "sections": [
          [
            "Read the name before you spend it",
            "On desktop 1.1, the Small Catnip Baggy gives the wearer 7 mana and the Large Catnip Baggy gives 12. Both are common consumables with one use. The rarer Kilo of Catnip fills the wearer’s mana to its maximum."
          ],
          [
            "What if the spell costs 10?",
            "Imagine a cat with 3 mana, a cap of 15 and an available 10-mana spell. The small bag brings it to exactly 10, leaving zero after the cast. The large bag brings it to 15 and leaves 5. If you can choose which bag to equip and only need that one cast, I’d use the small one."
          ],
          [
            "Check the limit first",
            "At 2 mana the small bag only gets you to 9. At a cap of 9 even a full refill cannot pay 10. Under ordinary rules 3 Charisma gives a cap of 9 and 5 gives 15. Check for effects that change costs or remove the cap. If you already have enough mana, save the item."
          ],
          [
            "Did you find it on a tile?",
            "A Catnip pickup gives 2 mana when eaten. Medium Catnip gives 4 and Big Catnip gives 6. In the 3-mana example even the biggest pickup leaves you 1 short. Check the item name before planning your cast."
          ]
        ],
        "next": [
          "Get a Small Catnip Baggy on The Path",
          "/locations/backyard/"
        ],
        "sources": [
          {
            "label": "Small bag use and acquisition",
            "url": "https://mewgenics.wiki.gg/wiki/Small_Catnip_Baggy"
          },
          {
            "label": "Large bag use",
            "url": "https://mewgenics.wiki.gg/wiki/Large_Catnip_Baggy"
          },
          {
            "label": "Kilo and full recovery",
            "url": "https://mewgenics.wiki.gg/wiki/Kilo_of_Catnip"
          },
          {
            "label": "Bag sizes and item charges",
            "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/items/consumables"
          },
          {
            "label": "Mana gain and full refill effects",
            "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/abilities/consumable_item_abilities"
          },
          {
            "label": "Maximum mana, Charisma and exceptions",
            "url": "https://mewgenics.wiki.gg/wiki/Mana"
          },
          {
            "label": "Catnip on the ground",
            "url": "https://mewgenics.wiki.gg/wiki/Pickups"
          },
          {
            "label": "Pickup values by size",
            "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/characters/pickups"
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
      "id": "cursed-idol",
      "name": "Cursed Idol",
      "slot": "unverified",
      "rarity": "unverified",
      "effects": [
        "Check identification"
      ],
      "correction": {
        "heading": "Compare the Golden Idol tooltip",
        "body": "The published cursed item data lists Golden Idol as a trinket that turns into coins on returning home. If that matches your tooltip, look for Golden Idol in the item data. The shared word “idol” alone cannot identify a drop.",
        "slug": "cursed_items",
        "label": "Golden Idol in the cursed item data"
      }
    },
    {
      "id": "mossy-cloak",
      "name": "Mossy Cloak",
      "slot": "unverified",
      "rarity": "unverified",
      "effects": [
        "Check identification"
      ],
      "correction": {
        "heading": "Check the slot and the two bonuses",
        "body": "If your cloak goes in the neck slot, look for the exact name. Thief's Cloak is a rare neck item with +10% dodge chance and +10% critical chance. A healing effect would not match that entry.",
        "slug": "armor_sets",
        "label": "Thief's Cloak in the equipment data"
      }
    },
    {
      "id": "silver-whisker",
      "name": "Silver Whisker",
      "slot": "held",
      "rarity": "epic",
      "effects": [
        "+15% magic damage",
        "+1 ability range"
      ],
      "description": "Plucked from a cat that no longer exists. Better not to ask.",
      "drop": "Boss reward"
    },
    {
      "id": "ember-charm",
      "name": "Ember Charm",
      "slot": "unverified",
      "rarity": "unverified",
      "effects": [
        "Check identification"
      ],
      "correction": {
        "heading": "Does Ember protect the wearer?",
        "body": "Look for Ember in the trinket slot. This uncommon item adds 1 damage and 1 Burn to Fire Element attacks. If you want protection, check your active set bonus before stepping into danger. Fire immunity appears under the Molten set bonus. The Ember tooltip alone gives you no reason to expect it.",
        "slug": "trinkets",
        "label": "Ember in the trinket data",
        "more": "Ember",
        "link": "Ember and the Molten bonus"
      }
    },
    {
      "id": "tide-charm",
      "name": "Water Feeder",
      "slot": "neck",
      "rarity": "common",
      "effects": [
        "+1 Health Regen",
        "Wet at turn start"
      ],
      "alias": "Tide Charm",
      "example": {
        "topic": "Will it save a cat from Burn?",
        "summary": "Compare Burn damage at turn start with the Water Feeder’s later healing. Check when Wet helps and when it risks a freeze.",
        "lead": "Check the cat’s HP before you end the previous turn. Burn damage lands before the Water Feeder applies Wet. Its extra healing comes at the end of the wearer’s turn.",
        "sections": [
          [
            "Which neck item are you holding?",
            "This page used to describe a Tide Charm. We couldn’t verify that name or a water damage bonus in the desktop 1.1 item list or neck equipment records. Water Feeder is a separate common neck item that adds 1 Health Regen and makes the wearer Wet at the start of its turn."
          ],
          [
            "Can the cat reach the heal?",
            "Count 1 damage per Burn stack. Suppose the cat has 3 HP, Burn 2 and no other regeneration. With no other damage, healing or modifiers, it falls to 1 HP first. If it finishes its turn safely, the extra regeneration brings it to 2 HP."
          ],
          [
            "When one less HP matters",
            "With 2 HP and the same Burn 2, the cat reaches zero and goes down before that recovery. If an ally can act first, get the cat above 2 HP or clear the Burn. At 3 HP, another point of damage before recovery would still down it."
          ],
          [
            "Check the next threat",
            "Wet lets a unit conduct electricity. Ice can freeze a Wet unit. I would look at the next enemy’s attack and the weather before equipping this for the heal. If you also carry a Water Bottle, becoming Wet this way alone will not refill it."
          ]
        ],
        "next": [
          "Check what refills the Water Bottle",
          "/cats/sprinkles/"
        ],
        "sources": [
          {
            "label": "Item list and neck equipment",
            "url": "https://mewgenics.wiki.gg/wiki/Items"
          },
          {
            "label": "Water Feeder and neck item data",
            "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/items/neck_items"
          },
          {
            "label": "Water Feeder timing, Burn and weather",
            "url": "https://mewgenics.wiki.gg/wiki/Water_Feeder"
          },
          {
            "label": "Burn stacks and damage",
            "url": "https://mewgenics.wiki.gg/wiki/Burn_(Status)"
          },
          {
            "label": "Health Regen at turn end",
            "url": "https://mewgenics.wiki.gg/wiki/Stats"
          },
          {
            "label": "What happens at zero HP",
            "url": "https://mewgenics.wiki.gg/wiki/Battle"
          },
          {
            "label": "Wet, electricity and Ice",
            "url": "https://mewgenics.wiki.gg/wiki/Wet_(Status)"
          },
          {
            "label": "Water Bottle refill conditions",
            "url": "https://mewgenics.wiki.gg/wiki/Water_Bottle"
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
      "id": "gravekeeper-mask",
      "name": "Gravekeeper Mask",
      "slot": "unverified",
      "rarity": "unverified",
      "effects": [
        "Check identification"
      ],
      "correction": {
        "heading": "Check the mask name and effect together",
        "body": "The face equipment data lists Bandit Mask with a coin effect on basic attack damage. Infamous Mask blocks attacks from the front. Check the exact name and effect before using either entry. A mask icon alone cannot tell you which item you found.",
        "slug": "face_items",
        "label": "Bandit Mask and Infamous Mask records"
      }
    },
    {
      "id": "feather-bow",
      "name": "Feather Bow",
      "slot": "neck",
      "rarity": "common",
      "effects": [
        "+1 speed",
        "-1 attack"
      ],
      "description": "Pretty. Mostly cosmetic. The speed bonus isn't.",
      "drop": "Common loot"
    },
    {
      "id": "iron-collar",
      "name": "Iron Collar",
      "slot": "unverified",
      "rarity": "unverified",
      "effects": [
        "Check identification"
      ],
      "correction": {
        "heading": "Identify a collar by its basic attack",
        "body": "If the tooltip mentions Spin Attack, check Chub's Collar. That rare neck item grants one Strength and sets the basic attack to Spin Attack. A matching word in the name does not establish the same item.",
        "slug": "neck_items",
        "label": "Chub's Collar in the neck item data"
      }
    },
    {
      "id": "salmon-supreme",
      "name": "Salmon Supreme",
      "slot": "consumable",
      "rarity": "rare",
      "effects": [
        "Full HP heal",
        "Cleanse all"
      ],
      "description": "A whole salmon. Hand-prepared. Disappears in seconds.",
      "drop": "Rare drops, shops"
    },
    {
      "id": "phoenix-feather",
      "name": "Phoenix Feather",
      "slot": "unverified",
      "rarity": "unverified",
      "effects": [
        "Check identification"
      ],
      "correction": {
        "heading": "Which tooltip mentions revival?",
        "body": "Read the slot before you equip anything. Phoenix Necklace goes on the neck and gives Speed and Charge when movement ends. The half-health revival text appears on Brain Maggot, a cursed head item that costs 3 Intelligence. Once equipped, it cannot be removed normally. If you want to keep that slot free, check the curse before committing.",
        "slug": "parasites",
        "label": "Brain Maggot in the parasite data",
        "more": "Phoenix_Necklace",
        "link": "Phoenix Necklace effects",
        "second": "Brain_Maggot",
        "secondLabel": "Brain Maggot and its curse"
      }
    },
    {
      "id": "whisker-of-the-empress",
      "name": "Radar Dish",
      "alias": "Whisker of the Empress",
      "slot": "neck",
      "rarity": "uncommon",
      "effects": [
        "Marks one random enemy at turn start"
      ],
      "example": {
        "topic": "Whisker of the Empress correction",
        "kind": "Item correction",
        "summary": "We could not verify the Whisker of the Empress drop. Radar Dish marks a random enemy, while Ordinary Whiskers raises stats.",
        "lead": "We could not verify Whisker of the Empress or a Midnight Empress drop in the desktop 1.1 item and boss records. We removed the damage and first-hit bonuses from this guide. If you want to apply Marked, look for Radar Dish.",
        "sections": [
          [
            "What does Radar Dish actually do?",
            "Radar Dish is uncommon neck armor. At the start of the wearer’s turn, one random enemy gains one stack of Marked. Check which enemy received it before choosing an attack."
          ],
          [
            "Where can you find one?",
            "On the Moon, the Crashed Object event offers a Loot option that tests Dexterity. One successful outcome gives an item from the Tech pool. Radar Dish is in that pool alongside other gear, so even a successful search can turn up something else."
          ],
          [
            "What if the wrong enemy gets the mark?",
            "Suppose your Fighter wears Radar Dish. One enemy is beside it and another is across the board. If the distant enemy gets the mark, it gives no bonus against the nearby one. If you need to mark a particular enemy instead, a Hunter with the base Marked spell can choose a target three to five tiles away for 5 mana."
          ],
          [
            "When can an ally use it?",
            "Check the marked enemy’s next turn. Physical attacks against it have a 100% critical chance. They cannot miss and bypass Shield and Holy Shield. Watch for Reflect, which can still send a projectile back. A single stack expires at the end of that enemy’s turn. If your ally goes later, check the status again."
          ],
          [
            "Did you mean Ordinary Whiskers?",
            "Ordinary Whiskers is rare face armor. It unlocks by completing the Rift with a Collarless cat. It adds one to each of the seven stats. For example, a cat with 5 Strength and 6 Dexterity would have 6 and 7 with those bonuses alone. Choose this item for the stats and Radar Dish for the random mark."
          ]
        ],
        "next": [
          "Plan two physical attacks on one marked enemy",
          "/strategies/mark-and-execute/"
        ],
        "reviewed": "2026-12-18",
        "sources": [
          {
            "label": "Item names, slots and effects",
            "url": "https://mewgenics.wiki.gg/wiki/Items"
          },
          {
            "label": "Equipment records by category",
            "url": "https://mewgenics.wiki.gg/wiki/Category:Gon_items"
          },
          {
            "label": "Boss drop list",
            "url": "https://mewgenics.wiki.gg/wiki/Boss_items"
          },
          {
            "label": "Boss roster",
            "url": "https://mewgenics.wiki.gg/wiki/Bosses"
          },
          {
            "label": "Radar Dish timing and possible sources",
            "url": "https://mewgenics.wiki.gg/wiki/Radar_Dish"
          },
          {
            "label": "Radar Dish equipment data",
            "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/items/neck_items"
          },
          {
            "label": "Marked effects and expiry",
            "url": "https://mewgenics.wiki.gg/wiki/Marked_(Status)"
          },
          {
            "label": "Hunter targeting, cost and Reflect",
            "url": "https://mewgenics.wiki.gg/wiki/Marked_(Ability)"
          },
          {
            "label": "Fighter basic attack and Strength",
            "url": "https://mewgenics.wiki.gg/wiki/Fighter"
          },
          {
            "label": "Melee Attack targeting and physical damage",
            "url": "https://mewgenics.wiki.gg/wiki/Melee_Attack"
          },
          {
            "label": "Ordinary Whiskers and the unlock condition",
            "url": "https://mewgenics.wiki.gg/wiki/Ordinary_Whiskers"
          },
          {
            "label": "CatWhiskers equipment data",
            "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/items/armor_sets"
          },
          {
            "label": "Crashed Object on the Moon and its Loot outcomes",
            "url": "https://mewgenics.wiki.gg/wiki/Crashed_Object_(Event)"
          },
          {
            "label": "Tech pool contents for events",
            "url": "https://mewgenics.wiki.gg/wiki/Item_Pools/Events"
          },
          {
            "label": "Hunter ability data for mana, range and one stack of Marked",
            "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/abilities/hunter_abilities"
          },
          {
            "label": "Desktop 1.1 release history",
            "url": "https://mewgenics.wiki.gg/wiki/Version_History"
          },
          {
            "label": "Separate Butch Jobs beta announcement",
            "url": "https://store.steampowered.com/news/app/686060/view/687524885344290634"
          }
        ]
      }
    }
  ],
  "searchIndex": [
    {
      "title": "Sir Whiskers",
      "sub": "Example · Can this Mage afford Fire Blast?",
      "href": "/cats/sir-whiskers/"
    },
    {
      "title": "Mittens",
      "sub": "Example · Post-battle healing and Constitution",
      "href": "/cats/mittens/"
    },
    {
      "title": "Box",
      "sub": "Example · Holy Shield, damage order and Poison",
      "href": "/cats/box/"
    },
    {
      "title": "Phantom",
      "sub": "Example · Shadow or Shadowstep?",
      "href": "/cats/phantom/"
    },
    {
      "title": "Goldie",
      "sub": "Example · Luck, critical hits and Crit Chance Up",
      "href": "/cats/goldie/"
    },
    {
      "title": "Biscuit",
      "sub": "Example · Cleric, Poison and heal timing",
      "href": "/cats/biscuit/"
    },
    {
      "title": "Tornado",
      "sub": "Example · Who acts first?",
      "href": "/cats/tornado/"
    },
    {
      "title": "Mossback",
      "sub": "Example · Thorns, Tank contact and melee reach",
      "href": "/cats/mossback/"
    },
    {
      "title": "Sprinkles",
      "sub": "Example · Water Bottle refills",
      "href": "/cats/sprinkles/"
    },
    {
      "title": "Oracle",
      "sub": "Example · Hunter, Marked and Lobbed Shot",
      "href": "/cats/oracle/"
    },
    {
      "title": "Rustback",
      "sub": "Example · Mage, Burning Paws and Burn timing",
      "href": "/cats/rustback/"
    },
    {
      "title": "Midnight Empress",
      "sub": "Example · Bleed damage, round timing and Cleanse",
      "href": "/cats/midnight/"
    },
    {
      "title": "Fire Blast (Fireball)",
      "sub": "Ability",
      "href": "/abilities/fireball"
    },
    {
      "title": "Singe",
      "sub": "Unverified",
      "href": "/abilities/singe"
    },
    {
      "title": "Heal Lick",
      "sub": "Unverified",
      "href": "/abilities/heal-lick"
    },
    {
      "title": "Soak",
      "sub": "Unverified",
      "href": "/abilities/soak"
    },
    {
      "title": "Stone Skin",
      "sub": "Unverified",
      "href": "/abilities/stone-skin"
    },
    {
      "title": "Thump",
      "sub": "Unverified",
      "href": "/abilities/thump"
    },
    {
      "title": "Shadowstep (Shadow Step, ZIP!)",
      "sub": "Ability",
      "href": "/abilities/shadow-step"
    },
    {
      "title": "Curse Claw",
      "sub": "Unverified",
      "href": "/abilities/curse-claw"
    },
    {
      "title": "Lucky Strike",
      "sub": "Unverified",
      "href": "/abilities/lucky-strike"
    },
    {
      "title": "Gust",
      "sub": "Ability",
      "href": "/abilities/gust"
    },
    {
      "title": "Bless",
      "sub": "Enemy actions · Shield or Damage Up",
      "href": "/abilities/bless"
    },
    {
      "title": "Root Bind",
      "sub": "Unverified",
      "href": "/abilities/root-bind"
    },
    {
      "title": "Foresee",
      "sub": "Unverified",
      "href": "/abilities/foresee"
    },
    {
      "title": "Death Mark",
      "sub": "Unverified",
      "href": "/abilities/death-mark"
    },
    {
      "title": "Tail Whip",
      "sub": "Ability",
      "href": "/abilities/tail-whip"
    },
    {
      "title": "Spiked Collar",
      "sub": "Item",
      "href": "/items/spiked-collar"
    },
    {
      "title": "Lucky Bell",
      "sub": "Item",
      "href": "/items/lucky-bell"
    },
    {
      "title": "Tuna Treat",
      "sub": "Item",
      "href": "/items/tuna-treat"
    },
    {
      "title": "Catnip · baggies and pickups",
      "sub": "Mana · Small Catnip Baggy, Large Catnip Baggy, Kilo of Catnip",
      "href": "/items/catnip/"
    },
    {
      "title": "Cursed Idol",
      "sub": "Unverified item name",
      "href": "/items/cursed-idol"
    },
    {
      "title": "Mossy Cloak",
      "sub": "Unverified item name",
      "href": "/items/mossy-cloak"
    },
    {
      "title": "Silver Whisker",
      "sub": "Item",
      "href": "/items/silver-whisker"
    },
    {
      "title": "Ember Charm",
      "sub": "Unverified item name",
      "href": "/items/ember-charm"
    },
    {
      "title": "Water Feeder",
      "sub": "Former Tide Charm link · name unverified",
      "href": "/items/tide-charm/"
    },
    {
      "title": "Gravekeeper Mask",
      "sub": "Unverified item name",
      "href": "/items/gravekeeper-mask"
    },
    {
      "title": "Feather Bow",
      "sub": "Item",
      "href": "/items/feather-bow"
    },
    {
      "title": "Iron Collar",
      "sub": "Unverified item name",
      "href": "/items/iron-collar"
    },
    {
      "title": "Salmon Supreme",
      "sub": "Item",
      "href": "/items/salmon-supreme"
    },
    {
      "title": "Phoenix Feather",
      "sub": "Unverified item name",
      "href": "/items/phoenix-feather"
    },
    {
      "title": "Radar Dish",
      "sub": "Whisker of the Empress correction",
      "href": "/items/whisker-of-the-empress"
    },
    {
      "title": "Lil' Rat",
      "sub": "Dash, Rat Tail trinket and mutation",
      "href": "/enemies/rat/"
    },
    {
      "title": "Raven",
      "sub": "Cursed Crow correction · Raven Feather",
      "href": "/enemies/cursed-crow/"
    },
    {
      "title": "Boomer explosion",
      "sub": "Former Fire Imp link · name unverified",
      "href": "/enemies/fire-imp/"
    },
    {
      "title": "Tree Husk",
      "sub": "Unverified enemy name",
      "href": "/enemies/tree-husk"
    },
    {
      "title": "Shade Cat",
      "sub": "Ghost Cat correction · teleports and backstabs",
      "href": "/enemies/ghost-cat/"
    },
    {
      "title": "Sand Wyrm",
      "sub": "Unverified enemy name",
      "href": "/enemies/sand-wyrm"
    },
    {
      "title": "Moss Pup",
      "sub": "Unverified enemy name",
      "href": "/enemies/moss-pup"
    },
    {
      "title": "Dybbuk",
      "sub": "Boneyard boss · Crypt King correction",
      "href": "/enemies/crypt-king/"
    },
    {
      "title": "The Path · Butch tutorial",
      "sub": "Former Backyard link · name unverified",
      "href": "/locations/backyard/"
    },
    {
      "title": "Old Forest",
      "sub": "Unverified name · Act 1 routes",
      "href": "/locations/old-forest"
    },
    {
      "title": "Sealed Crypt",
      "sub": "Boneyard · Sunken Crypt correction",
      "href": "/locations/sunken-crypt/"
    },
    {
      "title": "Ember Wastes",
      "sub": "Unverified location name",
      "href": "/locations/ember-wastes"
    },
    {
      "title": "Sunlit Garden",
      "sub": "Unverified location name",
      "href": "/locations/garden"
    },
    {
      "title": "Fighter",
      "sub": "Class",
      "href": "/classes/fighter"
    },
    {
      "title": "Tank",
      "sub": "Class",
      "href": "/classes/tank"
    },
    {
      "title": "Hunter",
      "sub": "Class",
      "href": "/classes/hunter"
    },
    {
      "title": "Mage",
      "sub": "Class",
      "href": "/classes/mage"
    },
    {
      "title": "Thief",
      "sub": "Class",
      "href": "/classes/thief"
    },
    {
      "title": "Druid",
      "sub": "Class",
      "href": "/classes/druid"
    },
    {
      "title": "Extra Paw",
      "sub": "Mutation",
      "href": "/mutations/extra-paw"
    },
    {
      "title": "Ram Horns",
      "sub": "Mutation",
      "href": "/mutations/ram-horns"
    },
    {
      "title": "Deer Horns",
      "sub": "Mutation",
      "href": "/mutations/deer-horns"
    },
    {
      "title": "Rat Tail",
      "sub": "Mutation +1 Dexterity or trinket +1 Luck?",
      "href": "/mutations/rat-tail"
    },
    {
      "title": "Turtle Tail / Turtle Part",
      "sub": "Mutation",
      "href": "/mutations/turtle-tail"
    },
    {
      "title": "Thorns",
      "sub": "Mutation",
      "href": "/mutations/thorns"
    },
    {
      "title": "Exposed Brain",
      "sub": "Mutation",
      "href": "/mutations/exposed-brain"
    },
    {
      "title": "Mouth Skill Reroll",
      "sub": "Mutation",
      "href": "/mutations/mouth-reroll"
    },
    {
      "title": "Cursed Item Removal Tail",
      "sub": "Mutation",
      "href": "/mutations/cursed-item-tail"
    },
    {
      "title": "Cyclops / One Eye",
      "sub": "Mutation",
      "href": "/mutations/one-eye"
    },
    {
      "title": "Alley",
      "sub": "Biome",
      "href": "/biomes/alley"
    },
    {
      "title": "Sewer",
      "sub": "Biome",
      "href": "/biomes/sewer"
    },
    {
      "title": "Boneyard (Graveyard)",
      "sub": "Act 1, Chapter 3",
      "href": "/biomes/graveyard"
    },
    {
      "title": "Caves",
      "sub": "Biome",
      "href": "/biomes/caves"
    },
    {
      "title": "Junkyard",
      "sub": "Biome",
      "href": "/biomes/junkyard"
    },
    {
      "title": "Desert",
      "sub": "Biome",
      "href": "/biomes/desert"
    },
    {
      "title": "Crypts",
      "sub": "Unverified biome name",
      "href": "/biomes/crypts"
    },
    {
      "title": "Burn",
      "sub": "Status",
      "href": "/status/#burn"
    },
    {
      "title": "Poison",
      "sub": "Status",
      "href": "/status/#poison"
    },
    {
      "title": "Bleed",
      "sub": "Status",
      "href": "/status/#bleed"
    },
    {
      "title": "Health Regen",
      "sub": "Status",
      "href": "/status/#health-regen"
    },
    {
      "title": "Wet",
      "sub": "Status",
      "href": "/status/#wet"
    },
    {
      "title": "Stun",
      "sub": "Status",
      "href": "/status/#stun"
    },
    {
      "title": "Immobile",
      "sub": "Status",
      "href": "/status/#immobile"
    },
    {
      "title": "Marked",
      "sub": "Status",
      "href": "/status/#marked"
    },
    {
      "title": "Stealth",
      "sub": "Status",
      "href": "/status/#stealth"
    },
    {
      "title": "Fire affinity (F)",
      "sub": "Gene",
      "href": "/genes"
    },
    {
      "title": "Water affinity (W)",
      "sub": "Gene",
      "href": "/genes"
    },
    {
      "title": "Earth affinity (E)",
      "sub": "Gene",
      "href": "/genes"
    },
    {
      "title": "Dark affinity (D)",
      "sub": "Gene",
      "href": "/genes"
    },
    {
      "title": "Long-haired (L)",
      "sub": "Gene",
      "href": "/genes"
    },
    {
      "title": "Tabby pattern (T)",
      "sub": "Gene",
      "href": "/genes"
    },
    {
      "title": "Mutant (M)",
      "sub": "Gene",
      "href": "/genes"
    },
    {
      "title": "Battle-Scarred (B)",
      "sub": "Gene",
      "href": "/genes"
    },
    {
      "title": "Swift (S)",
      "sub": "Gene",
      "href": "/genes"
    },
    {
      "title": "Nine-Lives (N)",
      "sub": "Gene",
      "href": "/genes"
    },
    {
      "title": "Burn Stack · Fire Blast and Gust",
      "sub": "Strategy",
      "href": "/strategies/burn-stack"
    },
    {
      "title": "Shadow Flank",
      "sub": "Strategy",
      "href": "/strategies/shadow-flank"
    },
    {
      "title": "Should the Cleric heal before Push Attack?",
      "sub": "The Wall · Tank positioning",
      "href": "/strategies/rooted-tank"
    },
    {
      "title": "Can two cats use one stack of Marked?",
      "sub": "Mark & Execute · Hunter and Fighter",
      "href": "/strategies/mark-and-execute"
    },
    {
      "title": "Butch Jobs beta 1.2 and Paw Missile hotfix",
      "sub": "Patch",
      "href": "/patches"
    },
    {
      "title": "Patch Beta Update 1.1",
      "sub": "Patch",
      "href": "/patches"
    },
    {
      "title": "Patch Launch / Early Access baseline",
      "sub": "Patch",
      "href": "/patches"
    },
    {
      "title": "Getting Started",
      "sub": "Page",
      "href": "/getting-started"
    },
    {
      "title": "Genetics",
      "sub": "Page",
      "href": "/genetics"
    },
    {
      "title": "Breeding",
      "sub": "Page",
      "href": "/breeding"
    },
    {
      "title": "Combat",
      "sub": "Page",
      "href": "/combat"
    },
    {
      "title": "About GameWikiHub Mewgenics Wiki",
      "sub": "Site Info",
      "href": "/about"
    },
    {
      "title": "Privacy Policy",
      "sub": "Site Info",
      "href": "/privacy-policy"
    },
    {
      "title": "Contact",
      "sub": "Site Info",
      "href": "/contact"
    }
  ]
});
  }
})(typeof window !== 'undefined' ? window : globalThis);
