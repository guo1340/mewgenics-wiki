(function(root){
  root.WikiData = root.WikiData || {};
  root.WikiData["mutations"] = [
  {
    "id": "extra-paw",
    "name": "Extra Paw",
    "part": "Tail",
    "polarity": "Strength",
    "effect": "Extra Paw adds 1 Strength. Look in the tail group even though the name sounds like a limb.",
    "advice": [
      {
        "heading": "Count the stat once",
        "text": "If the rest of your build gives 4 Strength, adding Extra Paw brings the total to 5. If the character sheet already says 5 with the mutation active, use that number directly."
      },
      {
        "heading": "Check what the build needs",
        "text": "For a choice between Extra Paw and Rat Tail, compare Strength against Dexterity. If you want extra actions, leave that requirement open. The Extra Paw entry only lists a stat increase."
      }
    ],
    "other": "rat-tail",
    "refs": "Extra Paw, Rat Tail"
  },
  {
    "id": "ram-horns",
    "name": "Ram Horns",
    "part": "Ear",
    "polarity": "Knockback",
    "effect": "Ram Horns grant 1 Shield and add 1 Knockback to a melee basic attack. Look for the horns in the ear group.",
    "advice": [
      {
        "heading": "Plan the second hit",
        "text": "Before a melee basic attack, check which ally is due to hit the same target next. If a push could take the target out of that ally’s reach, have the ally act first."
      },
      {
        "heading": "Separate the two effects",
        "text": "For a ranged basic attack, leave the extra Knockback out of your plan. The Shield bonus is listed separately. If your goal is to inflict Bleed on a melee basic hit, compare Deer Horns before choosing."
      }
    ],
    "other": "deer-horns",
    "refs": "Ram horns, Deer horns"
  },
  {
    "id": "deer-horns",
    "name": "Deer Horns",
    "part": "Ear",
    "polarity": "Bleed",
    "effect": "Deer Horns give Thorns 1 and add Bleed to a melee basic attack. The mutation appears with the ear entries.",
    "advice": [
      {
        "heading": "Check the attack type",
        "text": "Consider a cat that usually uses a ranged basic attack. You can count the Thorns effect, but you should leave Bleed out of the expected result of that shot. For a melee basic attack, include it."
      },
      {
        "heading": "Choose between the horn effects",
        "text": "If your melee plan depends on pushing a target away, Ram Horns offer extra Knockback. If you want to apply Bleed and have no need for that push, choose Deer Horns. Check any separate movement effect on the attack itself."
      }
    ],
    "other": "ram-horns",
    "refs": "Deer horns, Ram horns"
  },
  {
    "id": "rat-tail",
    "name": "Rat Tail",
    "part": "Tail",
    "polarity": "positive",
    "effect": "The Rat Tail mutation gives +1 Dexterity. The trinket of the same name gives +1 Luck.",
    "comparison": true
  },
  {
    "id": "turtle-tail",
    "name": "Turtle Bod and Turtle Head",
    "part": "Body and tail",
    "polarity": "Comparison",
    "effect": "Turtle Bod trades 1 Speed for 5 Shield. Turtle Head is listed under tail mutations and makes the cat poop when it takes damage.",
    "advice": [
      {
        "heading": "Identify the turtle part",
        "text": "A note that only says “turtle” leaves two very different possibilities. Look at the full name and the part group. The word Head in Turtle Head is especially easy to mistake for the category."
      },
      {
        "heading": "Budget for the speed loss",
        "text": "With 6 Speed and 2 Shield before Turtle Bod, the isolated change gives 5 Speed and 7 Shield. If your plan needs at least 6 Speed, that trade misses the target. Do not apply those numbers to Turtle Head."
      }
    ],
    "other": "extra-paw",
    "refs": "Turtle Bod, Turtle Head"
  },
  {
    "id": "thorns",
    "name": "Thorn Tail and Deer Horns",
    "part": "Tail and ear",
    "polarity": "Thorns",
    "effect": "Thorn Tail and Deer Horns each list Thorns 1. Deer Horns also give a melee basic attack the ability to inflict Bleed.",
    "advice": [
      {
        "heading": "Find the source of Thorns",
        "text": "Check the tail first for Thorn Tail, then check the ears for Deer Horns. A combat note that just says “Thorns” cannot tell you which of those parts the cat had."
      },
      {
        "heading": "Decide which detail changes the plan",
        "text": "If you are comparing two cats with ranged basic attacks, the extra melee condition on Deer Horns does not help those shots. For melee, keep the Bleed rider in the comparison. These are separate examples, with no assumption about stacking."
      }
    ],
    "other": "deer-horns",
    "refs": "Thorn Tail, Deer horns"
  },
  {
    "id": "exposed-brain",
    "name": "Exposed Brain",
    "part": "Head",
    "polarity": "Tradeoff",
    "effect": "Exposed Brain grants 1 permanent Intelligence at the end of each battle. The cat begins each battle with Bruise 2.",
    "advice": [
      {
        "heading": "Separate the start from the reward",
        "text": "Judge the opening fight using the Intelligence your cat already has. The reward from finishing that fight cannot help with the opening turn. Include the starting Bruise when deciding whether this cat can handle the next fight."
      },
      {
        "heading": "Track the increase across battles",
        "text": "A cat starting at 4 Intelligence reaches 5 after the first battle and 6 after the second if nothing else changes that stat. Record the value after each fight. A third upcoming battle contributes nothing to the total yet."
      }
    ],
    "other": "one-eye",
    "refs": "Exposed Brain"
  },
  {
    "id": "mouth-reroll",
    "name": "Clown Lips and level-up rerolls",
    "part": "Mouth",
    "polarity": "Reroll",
    "effect": "Clown Lips lets you reroll the choices offered at level-up. Dice Tail lists the same option in the tail group.",
    "advice": [
      {
        "heading": "Recognize the decision point",
        "text": "Suppose one of the current choices solves a problem for your cat and the others do little. Compare that known choice with the risk of looking again. If you already have the effect you came for, I would keep it."
      },
      {
        "heading": "Trace the reroll to the right part",
        "text": "If your notes say a cat could reroll but its mouth looks different, check for Dice Tail. Record which part actually supplied the option. The level-up description gives no basis for predicting which abilities a kitten will inherit."
      }
    ],
    "other": "cursed-item-tail",
    "refs": "Clown Lips, Dice Tail"
  },
  {
    "id": "cursed-item-tail",
    "name": "Mr. Worm and cursed equipment",
    "part": "Tail",
    "polarity": "Equipment",
    "effect": "Mr. Worm allows a cat to unequip cursed items and parasites. Check the tail entry for the exact name.",
    "advice": [
      {
        "heading": "Distinguish removal from cleansing",
        "text": "If your goal is to free a slot, look for Mr. Worm on the cat wearing the unwanted item. If the goal is a curse-free item for a different cat, the description gives no assurance that taking it off removes its curse."
      },
      {
        "heading": "Check for a different tail benefit",
        "text": "Dice Tail can help with a level-up choice. It does not list the ability to unequip a parasite. When comparing cats before a run, write down which one can actually change out the troublesome gear."
      }
    ],
    "other": "mouth-reroll",
    "refs": "Mr. Worm, Dice Tail"
  },
  {
    "id": "one-eye",
    "name": "Cyclops and the cost of a miss",
    "part": "Head",
    "polarity": "Defect",
    "effect": "The Cyclops head defect lists a 20% miss chance and reduces spell costs by 1 mana. Identify the head record before judging the trade.",
    "advice": [
      {
        "heading": "Price a planned cast",
        "text": "For a spell normally costing 4 mana, the isolated discount brings the cost to 3. Two such casts would cost 6 instead of 8 if both are available. This example assumes no other modifiers."
      },
      {
        "heading": "Leave a backup for a critical hit",
        "text": "If a single hit must land to save a teammate, keep another option available. The listed 20% is a chance, so four previous successes do not tell you that a miss is due. Check the in-game description before applying that chance to a particular ability."
      }
    ],
    "other": "exposed-brain",
    "refs": "cyclops"
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
