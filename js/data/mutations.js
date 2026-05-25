(function(root){
  root.WikiData = root.WikiData || {};
  root.WikiData["mutations"] = [
  {
    "id": "extra-paw",
    "name": "Extra Paw",
    "part": "Arm",
    "polarity": "positive",
    "effect": "Can add action economy or utility depending on roll.",
    "notes": "Extra-action effects are among the strongest mutation outcomes for tempo builds."
  },
  {
    "id": "ram-horns",
    "name": "Ram Horns",
    "part": "Head",
    "polarity": "mixed",
    "effect": "+physical pressure; may trade away a defensive stat.",
    "notes": "Best on Fighters/Tanks that already want to collide with enemies."
  },
  {
    "id": "deer-horns",
    "name": "Deer Horns",
    "part": "Head",
    "polarity": "mixed",
    "effect": "Usually stat-positive with a visible head mutation.",
    "notes": "Useful breeding target if the penalty does not hit the cat’s class stat."
  },
  {
    "id": "rat-tail",
    "name": "Rat Tail",
    "part": "Tail",
    "polarity": "mixed",
    "effect": "Tail mutation with stat tradeoff and possible utility interactions.",
    "notes": "Tail slot matters because some tail effects compete with range/carry/knockback style builds."
  },
  {
    "id": "turtle-tail",
    "name": "Turtle Tail / Turtle Part",
    "part": "Tail",
    "polarity": "defensive",
    "effect": "Leans defensive; may reduce speed or mobility.",
    "notes": "Good on slow tanks, bad on fragile speed classes."
  },
  {
    "id": "thorns",
    "name": "Thorns",
    "part": "Body",
    "polarity": "positive",
    "effect": "Punishes melee attackers or adds retaliation-style value.",
    "notes": "Very strong on cats designed to be hit."
  },
  {
    "id": "exposed-brain",
    "name": "Exposed Brain",
    "part": "Head",
    "polarity": "high-value",
    "effect": "Community reports describe intelligence scaling after fights.",
    "notes": "Premium Mage/Druid breeding target if you can manage the downside."
  },
  {
    "id": "mouth-reroll",
    "name": "Mouth Skill Reroll",
    "part": "Mouth",
    "polarity": "utility",
    "effect": "Can reroll or manipulate skill outcomes depending on exact mutation.",
    "notes": "Valuable for bloodline curation because skill inheritance is a major power source."
  },
  {
    "id": "cursed-item-tail",
    "name": "Cursed Item Removal Tail",
    "part": "Tail",
    "polarity": "utility",
    "effect": "Can help deal with cursed item problems.",
    "notes": "Not raw damage, but can save runs and protect rare equipment lines."
  },
  {
    "id": "one-eye",
    "name": "Cyclops / One Eye",
    "part": "Eye",
    "polarity": "mixed",
    "effect": "Single-eye mutation with stat and defect interactions.",
    "notes": "Patch 1.1 changed how one-eye/one-ear/one-eyebrow heads interact with missing-part defects."
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
