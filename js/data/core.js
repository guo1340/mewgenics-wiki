(function(root){
  root.WikiData = root.WikiData || {};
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
  ]
});
})(typeof window !== 'undefined' ? window : globalThis);
