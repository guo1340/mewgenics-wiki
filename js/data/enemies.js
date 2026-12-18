(function(root){
  root.WikiData = root.WikiData || {};
  root.WikiData["enemies"] = [
  {
    "id": "rat",
    "name": "Lil' Rat",
    "example": {
      "topic": "Can it dash into your cat?",
      "summary": "Check the Lil' Rat’s attack line in the Alley. If you want a Rat Tail, compare Destroy with Eat in the Dead Rat event.",
      "lead": "Check the row and column the Lil' Rat can attack from. Its normal move covers just one tile, but its dash can reach a cat much farther away in a straight line.",
      "sections": [
        [
          "Which rat is this?",
          "The enemy ID Rat belongs to Lil' Rat. The regular version has 5 HP and appears in the Alley, the first chapter of Act 1. Our old 8 HP profile described a bite in Sunken Crypt. We couldn’t verify that encounter or a Common Treat drop in the desktop 1.1 records."
        ],
        [
          "Check again after a move",
          "Imagine an open board. A cat three tiles east of the rat is in its dash line. A cat three east and one north is outside that line for now. If the rat moves one tile north, the second cat lines up instead. Check every row and column it can reach before leaving a wounded cat in place."
        ],
        [
          "Looking for the Rat Tail trinket?",
          "We couldn’t confirm a Rat Tail drop from this fight. In the Dead Rat event, choose Destroy to try for the trinket. A rare success draws from a pool that includes Rat Tail, which gives +1 Luck. You can get a different item even on that result."
        ],
        [
          "Looking for the mutation?",
          "Choose Eat instead. A rare success can give the Rat Tail mutation, worth +1 Dexterity. The same outcome can change the ears or mouth, so check which part changed before counting on the bonus."
        ]
      ],
      "next": [
        "Check which unit acts first",
        "/cats/tornado/"
      ],
      "sources": [
        {
          "label": "Lil' Rat stats, locations and straight dash",
          "url": "https://mewgenics.wiki.gg/wiki/Lil%27_Rat"
        },
        {
          "label": "Enemy data for the Rat entry",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/characters/enemies"
        },
        {
          "label": "Alley encounters in Act 1",
          "url": "https://mewgenics.wiki.gg/wiki/Alley"
        },
        {
          "label": "Dead Rat choices and outcomes",
          "url": "https://mewgenics.wiki.gg/wiki/Dead_Rat_(Event)"
        },
        {
          "label": "Rat Tail trinket and Luck",
          "url": "https://mewgenics.wiki.gg/wiki/Rat_Tail"
        },
        {
          "label": "Rat Tail mutation and Dexterity",
          "url": "https://mewgenics.wiki.gg/wiki/Mutations"
        },
        {
          "label": "Chapters and routes",
          "url": "https://mewgenics.wiki.gg/wiki/Chapters"
        },
        {
          "label": "Item catalogue",
          "url": "https://mewgenics.wiki.gg/wiki/Items"
        },
        {
          "label": "Desktop release history",
          "url": "https://mewgenics.wiki.gg/wiki/Version_History"
        },
        {
          "label": "Steam notes for the separate 1.2 beta",
          "url": "https://store.steampowered.com/news/app/686060/view/687524885344290634"
        }
      ],
      "reviewed": "2026-12-18"
    },
    "legacyLocationChip": {
      "name": "Rat",
      "threat": "low"
    }
  },
  {
    "id": "cursed-crow",
    "name": "Raven",
    "example": {
      "topic": "Is the reward worth a counterattack?",
      "summary": "We couldn’t verify Cursed Crow. Tell Draven’s Crow from a Raven and check whether a single hit can earn a bird reward.",
      "lead": "Read the bird’s name before you attack. Draven’s Crow can rush the cat that attacks Draven in the Lab. A Raven normally leaves you alone until you attack it.",
      "sections": [
        [
          "Why this link says Cursed Crow",
          "We couldn’t verify a Cursed Crow in Old Forest or Sunken Crypt, its Curse attack, or the Black Feather and Cursed Idol drops in the desktop 1.1 records. Don’t plan a farming route around that listing. The Raven is a separate bonus bird."
        ],
        [
          "Check the Raven’s remaining HP",
          "For this example, use a Raven with no modifiers outside Birdemic weather. It starts with 7 HP. If you hit it and it survives, it can immediately counter a cat within melee range, then fly away. Its attack applies 1 Madness, which takes control of the cat away from you."
        ],
        [
          "Six damage or seven?",
          "Against a full-health Raven, a hit dealing 6 damage leaves 1 HP and risks that counter. A hit dealing 7 reaches zero. If you can’t finish it, attack from outside its melee reach or let it go. It normally flees on its second turn. During Birdemic, birds gain extra stats, become hostile to non-birds and stay longer. Check the actual HP before attacking."
        ],
        [
          "What can you get?",
          "The killer gains All Stats Up. The first time a friendly unit kills that Raven in a battle, it drops an item. You might get Raven Feather or a chapter item. Once you’ve collected that drop, reviving the bird and killing it again won’t give you another roll."
        ]
      ],
      "next": [
        "Check the blast before finishing a Boomer",
        "/enemies/fire-imp/"
      ],
      "sources": [
        {
          "label": "Draven’s Crow and its reaction in the Lab",
          "url": "https://mewgenics.wiki.gg/wiki/Draven%27s_Crow"
        },
        {
          "label": "Raven behavior and rewards",
          "url": "https://mewgenics.wiki.gg/wiki/Raven"
        },
        {
          "label": "Bonus bird data for counters and escape turns",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/characters/bonus_birds"
        },
        {
          "label": "Raven reward pool",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/item_pools/bird_pools"
        },
        {
          "label": "Enemy roster and bonus bird rules",
          "url": "https://mewgenics.wiki.gg/wiki/Enemies"
        },
        {
          "label": "Madness and loss of control",
          "url": "https://mewgenics.wiki.gg/wiki/Madness_(Status)"
        },
        {
          "label": "Birdemic weather changes",
          "url": "https://mewgenics.wiki.gg/wiki/Birdemic"
        },
        {
          "label": "What happens at zero HP",
          "url": "https://mewgenics.wiki.gg/wiki/Battle"
        },
        {
          "label": "Chapters and routes",
          "url": "https://mewgenics.wiki.gg/wiki/Chapters"
        },
        {
          "label": "Item catalogue",
          "url": "https://mewgenics.wiki.gg/wiki/Items"
        },
        {
          "label": "Desktop release history",
          "url": "https://mewgenics.wiki.gg/wiki/Version_History"
        },
        {
          "label": "Steam notes for the separate 1.2 beta",
          "url": "https://store.steampowered.com/news/app/686060/view/687524885344290634"
        }
      ],
      "reviewed": "2026-12-18"
    },
    "legacyLocationChip": {
      "name": "Cursed Crow",
      "threat": "medium"
    }
  },
  {
    "id": "fire-imp",
    "name": "Boomer",
    "example": {
      "topic": "Where is it safe to land the last hit?",
      "summary": "Check the eight tiles around a Boomer before a finishing blow. Learn which allies can take damage from its death explosion.",
      "lead": "A Boomer explodes when it dies. Move vulnerable cats clear of the eight surrounding tiles before landing the last hit, including the four corners.",
      "sections": [
        [
          "Why this link mentions Fire Imp",
          "The old link used the name Fire Imp. We couldn’t verify that name in the published enemy list or enemy data. This desktop 1.1 example covers a separately documented enemy, the Boomer. Check the name in your battle before using this plan."
        ],
        [
          "Check the death trigger",
          "You can meet a Boomer in the Sewers. A regular one has 15 maximum HP. Its death explosion deals 5 base damage and applies 1 knockback to nearby units, including other enemies. The trigger is death, so a wounded Boomer that survives your attack has not triggered this effect."
        ],
        [
          "Count the corners too",
          "Picture a clear three-by-three square with the Boomer in the middle. Every other tile in that square is in the blast. A cat one tile up and one tile right is inside. A cat two tiles straight to the right is outside this initial blast."
        ],
        [
          "Who needs to move?",
          "Suppose a cat on the diagonal has 6 HP and another beside the Boomer has 5 HP. With no protection, modifiers or secondary damage, the first would have 1 HP left. The second would reach 0. Move the 5 HP cat out first. If a finishing hit pushes the Boomer, count the tiles again around its new position."
        ]
      ],
      "next": [
        "Check which cat acts next",
        "/cats/tornado/"
      ],
      "sources": [
        {
          "label": "Enemy roster by chapter",
          "url": "https://mewgenics.wiki.gg/wiki/Enemies"
        },
        {
          "label": "Boomer stats, death explosion and positioning",
          "url": "https://mewgenics.wiki.gg/wiki/Boomer"
        },
        {
          "label": "BoomerCat and its death trigger",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/characters/cat_enemies"
        },
        {
          "label": "BoomerCatExplode targeting, damage and knockback",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/abilities/special_enemy_abilities"
        },
        {
          "label": "Other published enemy records",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/characters/enemies"
        },
        {
          "label": "Small enemy records",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/characters/small_enemies"
        },
        {
          "label": "Health and the zero HP threshold",
          "url": "https://mewgenics.wiki.gg/wiki/Battle"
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
    "id": "tree-husk",
    "name": "Tree Husk",
    "threat": "unverified",
    "correction": {
      "heading": "Did you encounter a Husk in The End?",
      "body": "The enemy named Husk uses a multi-hit melee attack. Other living Husks can add hits. If you are choosing between spending an attack on a Husk and walking past a group, check how many are still alive before you risk the melee attack.",
      "question": "Check the tile after a kill",
      "advice": "A defeated Husk turns into an Edema. Watch its transformation timer. If it reaches zero, another Husk appears. Destroying the Edema before then prevents that transformation. If you finish it from melee range, it tries to spawn thorny tumors around the killer. The projectile can be blocked, so check the surrounding tiles again after the hit.",
      "sources": [
        [
          "Husk",
          "Husk attacks and transformation"
        ],
        [
          "Edema",
          "Edema timer and death effect"
        ]
      ]
    }
  },
  {
    "id": "ghost-cat",
    "name": "Shade Cat",
    "example": {
      "topic": "Who has an open tile behind them?",
      "summary": "We couldn’t verify Ghost Cat. Against a Shade Cat in The End, use walls to limit where it can teleport after taking damage.",
      "lead": "Before you damage a Shade Cat, check the tile directly behind each of your cats. A wall at a vulnerable cat’s back removes that landing spot. Leaving just one ally exposed can put that ally in danger.",
      "sections": [
        [
          "Confirm the enemy name",
          "Our old Ghost Cat entry claimed a fight in Sunken Crypt, an armor-piercing Phase Strike and drops of Spectral Whisker and Gravekeeper Mask. We couldn’t verify those claims for desktop 1.1. The Shade Cat in The End is a separate enemy. A regular one has 20 HP."
        ],
        [
          "Count the open backs",
          "When a Shade Cat takes damage and survives, it can teleport to a random open tile directly behind one of its enemies. Suppose your three cats are its only enemies and the tiles behind them are all distinct. Put two backs against walls and leave the third tile free. That gives it just one legal landing spot."
        ],
        [
          "Choose who to protect",
          "If the exposed cat is your weakest, protect its back before the hit. If another cat then leaves a wall, check again. With two open tiles, you can’t rely on the Shade Cat picking the one you prepared for. With every back blocked, this teleport has no destination."
        ],
        [
          "Recheck before the next attack",
          "A Shade Cat’s backstab always scores a critical hit and applies Fear. Affected cats try to run away at the start of their turn. After each hit, find the Shade Cat again before aiming a follow-up."
        ]
      ],
      "next": [
        "Plan a hit against Dybbuk’s backflip",
        "/enemies/crypt-king/"
      ],
      "sources": [
        {
          "label": "Shade Cat stats and teleport behavior",
          "url": "https://mewgenics.wiki.gg/wiki/Shade_Cat"
        },
        {
          "label": "Enemies in The End",
          "url": "https://mewgenics.wiki.gg/wiki/The_End"
        },
        {
          "label": "Shade Cat character data",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/characters/cat_enemies"
        },
        {
          "label": "Teleport restrictions and backstab effects",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/abilities/special_enemy_abilities"
        },
        {
          "label": "Fear and forced movement",
          "url": "https://mewgenics.wiki.gg/wiki/Fear_(Status)"
        },
        {
          "label": "Enemy roster and bonus bird rules",
          "url": "https://mewgenics.wiki.gg/wiki/Enemies"
        },
        {
          "label": "Chapters and routes",
          "url": "https://mewgenics.wiki.gg/wiki/Chapters"
        },
        {
          "label": "Item catalogue",
          "url": "https://mewgenics.wiki.gg/wiki/Items"
        },
        {
          "label": "Desktop release history",
          "url": "https://mewgenics.wiki.gg/wiki/Version_History"
        },
        {
          "label": "Steam notes for the separate 1.2 beta",
          "url": "https://store.steampowered.com/news/app/686060/view/687524885344290634"
        }
      ],
      "reviewed": "2026-12-18"
    }
  },
  {
    "id": "sand-wyrm",
    "name": "Sand Wyrm",
    "threat": "unverified",
    "correction": {
      "heading": "Which Desert worm is on the board?",
      "body": "Read the unit name before choosing a destination. A Death Worm occupies two tiles by two. After its dash it digs underground. If your cat ends movement on top of the buried worm, the worm can eat it. Check the landing tile even when the path looks clear.",
      "question": "Is the worm gaining height instead?",
      "advice": "A Bone Worm stays in place and gains range as it grows taller. Damage makes it shorter. If you see that name, consider hitting it to reduce its reach before moving a vulnerable cat closer. Neither record confirms the name Sand Wyrm.",
      "sources": [
        [
          "Death_Worm",
          "Death Worm footprint and burrow"
        ],
        [
          "Bone_Worm",
          "Bone Worm height and range"
        ],
        [
          "The_Desert",
          "Desert enemy list"
        ]
      ]
    }
  },
  {
    "id": "moss-pup",
    "name": "Moss Pup",
    "threat": "unverified",
    "correction": {
      "heading": "Check the enemy type before approaching",
      "body": "If the name is unclear, compare the exact label with the list of Dog type units. It includes Half-Dog and Turtle. A resemblance to a pup does not identify a unit or establish how hard it hits.",
      "question": "Can you move through it?",
      "advice": "Count the squares the enemy occupies. A two-by-two enemy covers four tiles and counts as large. Trample cannot move you through a large enemy. Choose a route around it. Even a one-tile target can block this plan if it is immune to knockback.",
      "sources": [
        [
          "Category:Dog_type_units",
          "Dog type unit list"
        ],
        [
          "Trample",
          "Trample restrictions"
        ]
      ]
    }
  },
  {
    "id": "crypt-king",
    "name": "Dybbuk",
    "example": {
      "topic": "Where will the next hit land?",
      "summary": "We couldn’t verify Crypt King or its loot. Learn how to hit Dybbuk after a backflip and check the Boneyard boss rewards.",
      "lead": "We couldn’t verify a Crypt King fight or a Whisker of the Empress drop in the desktop 1.1 boss and item records. Don’t plan a run around that reward. If you’re fighting Dybbuk in the Boneyard, check the open tiles around the boss before you attack.",
      "sections": [
        [
          "Leave room in the attack area",
          "Dybbuk can backflip to a free adjacent tile when you target it. A weak opening hit won’t exhaust its dodges. It can flip again on your next attack. An area attack can still connect if it covers the landing tile."
        ],
        [
          "Try a fight with one opening",
          "Label three tiles A, B and C from left to right. Dybbuk stands on B and the only legal landing tile is C. Assume it can backflip and your attack resolves on the tiles you picked. A hit covering just B misses after the flip. An attack covering A and B also misses. Choose one covering B and C to catch the landing."
        ],
        [
          "What if a second tile opens?",
          "If A becomes a second possible landing spot, B and C leave one exit uncovered. Look for an attack that includes all three tiles. If Dybbuk is Immobile, it can’t backflip, so you can aim at B without covering either exit."
        ],
        [
          "Check the reward list",
          "Coffin Armor and Dybbuk’s Rib are possible rewards for defeating Dybbuk. We’ve withdrawn the old Crypt King loot list, including Phoenix Feather."
        ]
      ],
      "next": [
        "Read the Whisker of the Empress correction",
        "/items/whisker-of-the-empress/"
      ],
      "sources": [
        {
          "label": "Boss roster",
          "url": "https://mewgenics.wiki.gg/wiki/Bosses"
        },
        {
          "label": "Item catalogue",
          "url": "https://mewgenics.wiki.gg/wiki/Items"
        },
        {
          "label": "Boneyard unlock, events and boss",
          "url": "https://mewgenics.wiki.gg/wiki/Boneyard"
        },
        {
          "label": "Dybbuk’s backflip and area attacks",
          "url": "https://mewgenics.wiki.gg/wiki/Dybbuk"
        },
        {
          "label": "Backflip timing and Immobile",
          "url": "https://mewgenics.wiki.gg/wiki/Backflip_(Status)"
        },
        {
          "label": "Dybbuk behavior and reward data",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/characters/bosses"
        },
        {
          "label": "DybbukBackflipDodge movement data",
          "url": "https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/abilities/special_enemy_abilities"
        },
        {
          "label": "Boss reward table",
          "url": "https://mewgenics.wiki.gg/wiki/Boss_items"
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
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
