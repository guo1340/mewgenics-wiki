(function(root){
  root.WikiData = root.WikiData || {};
  root.WikiData["biomes"] = [
  {
    "id": "alley",
    "name": "Alley",
    "tier": "early",
    "hazards": [
      "basic terrain",
      "low enemy density"
    ],
    "plan": "Best place to stabilize new cats and learn movement/targeting. Prioritize safe kills over greed."
  },
  {
    "id": "sewer",
    "name": "Sewer",
    "tier": "early-mid",
    "hazards": [
      "water tiles",
      "status chains"
    ],
    "plan": "Expect wet/poison-style interactions. Bring cleanse or ranged damage so you do not fight inside hazards."
  },
  {
    "id": "graveyard",
    "name": "Graveyard",
    "tier": "mid",
    "hazards": [
      "curse pressure",
      "undead enemies"
    ],
    "plan": "Bring sustain, cleanse, and burst for priority casters. Avoid long fights if your healer gets cursed."
  },
  {
    "id": "caves",
    "name": "Caves",
    "tier": "mid",
    "hazards": [
      "chokepoints",
      "line-of-sight blockers"
    ],
    "plan": "Tanks and knockback effects shine. Ranged cats need careful positioning."
  },
  {
    "id": "junkyard",
    "name": "Junkyard",
    "tier": "mid-late",
    "hazards": [
      "metal clutter",
      "environmental objects"
    ],
    "plan": "Use objects and knockback to create damage. Do not let fragile cats get boxed in."
  },
  {
    "id": "desert",
    "name": "Desert",
    "tier": "late",
    "hazards": [
      "open lanes",
      "high punishment for slow cats"
    ],
    "plan": "Speed and range matter. Enter with a developed bloodline rather than fresh kittens."
  },
  {
    "id": "crypts",
    "name": "Crypts",
    "tier": "late",
    "hazards": [
      "heavy curses",
      "durable enemies"
    ],
    "plan": "Cleanse and anti-boss damage are mandatory. Preserve rare cats by retreating from doomed fights."
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
