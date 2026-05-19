# Mewgenics Wiki — Content Upgrade Guide

## Overview

This guide explains the "experienced player knowledge hub" content style implemented in v2.0. The goal is to shift from generic database entries to authentic community knowledge that builds trust and encourages return visits.

---

## Core Principle

Transform:
```
"game design notes" → "players arguing in Discord after 80 hours of gameplay"
```

That feeling of authenticity is what makes wikis valuable and shareable.

---

## New Metadata Fields

All entry types (cats, abilities, enemies, locations) now support optional fields:

### Universal Fields

- **`meta`** (string): Current patch relevance, power spikes, why this matters right now
- **`community`** (string): What players actually think, debates, opinions, consensus
- **`patchHistory`** (string): How this has changed across patches, what nerfs/buffs affected it
- **`commonMistakes`** (string): What new players get wrong, how veterans build differently

### Cat-Specific Fields

- **`synergies`** (array): Array of cat IDs that work well together
  ```javascript
  synergies: ['mittens', 'goldie', 'sprinkles']
  ```
- **`counters`** (array): Enemies, abilities, or conditions that hard-counter this cat
  ```javascript
  counters: ['Tree Husk (without Soak)', 'Curse stacking']
  ```

### Ability Fields

- **`synergies`** (array): Array of ability IDs or item IDs this pairs with
  ```javascript
  synergies: ['lucky-strike', 'lucky-bell']
  ```

---

## Writing Style Guide

### DO

- ✅ Include patch numbers: "After AP changes in v0.7..."
- ✅ Reference real player struggles: "This kills more runs than most bosses"
- ✅ Add veteran context: "Experienced players usually prioritize..."
- ✅ Explain power spikes: "Dominates early-game, falls off in Crypt"
- ✅ Compare options: "Most players underestimate how much..."
- ✅ Call out community debates: "Some players think this is overtuned"

### DON'T

- ❌ Generic descriptions: "Tank. Holds chokepoints."
- ❌ Mechanical repeats: Don't just restate the description
- ❌ Missing context: "Doubles damage against Soaked targets" (so what? why?)
- ❌ Vague advice: "Use situationally" (when?)
- ❌ No personality: Sound like a spreadsheet

---

## Example Patterns

### CAT ENTRIES

**Bad role:**
```javascript
role: 'Magic damage opener; pairs well with Soak setters.'
```

**Good role:**
```javascript
role: 'One of the strongest early-game carries because Fireball completely deletes Backyard encounters. Falls off in Crypt unless paired with Soak support or Burn stacking gear. Most players underestimate how much damage Pyromancer adds once Burn starts chaining.'
```

**Key improvements:**
- Context (why it's good: because it deletes Backyard)
- Weakness (falls off in Crypt)
- Conditions (needs specific support)
- Player insight (underestimated damage)

---

### ABILITY TIPS

**Bad tip:**
```javascript
tip: 'Doubles damage against Soaked targets — pair with Mittens or Sprinkles.'
```

**Good tip:**
```javascript
tip: 'This is the core of most beginner fire builds. Soak applies before damage calculation, meaning Fireball can instantly delete enemies before Burn even matters. Still one of the best AP-to-damage ratios in the game.'
```

**Key improvements:**
- Explain the mechanic interaction (Soak timing)
- Clarify the benefit (delete before mechanics matter)
- Compare to alternatives (best AP-to-damage ratio)

---

### ENEMY TACTICS

**Bad tactics:**
```javascript
tactics: 'Slow but tanky. Burn it down literally — fire damage is its weakness.'
```

**Good tactics:**
```javascript
tactics: 'This enemy kills more new runs than most bosses. The danger is not burst damage — it is getting locked into long fights where Root prevents repositioning. Fire comps destroy it quickly before the sustain becomes overwhelming.'
```

**Key improvements:**
- Real danger statement (kills runs)
- Counter-intuitive insight (duration, not damage)
- Specific counter strategy (fire = speed = success)
- Player perspective (new players vs. meta)

---

### LOCATION/BIOME TIPS

**Bad tips:**
```javascript
tips: 'Bring a Fire-affinity cat. Tree Husks delete teams without one.'
```

**Good tips:**
```javascript
tips: 'This biome is where many early runs collapse. Players often underestimate how tanky Tree Husks become if fights drag out. Fire damage massively speeds up clears and prevents attrition deaths.'
```

**Key improvements:**
- Emotional anchor (where runs collapse)
- Player mistake (underestimating scaling)
- Why the solution works (speed prevents attrition)
- Community experience (shared pain point)

---

## Content Strategy: High-Traffic Pages

The best wiki pages are NOT generic databases. Focus on these topics:

### Tier-1 Pages (highest traffic, SEO value)

1. **"Best Beginner Builds"** — Top 5 starter comps for each biome
2. **"How to Beat [Boss Name]"** — Boss-specific guides
3. **"Tier List for New Players"** — Ranked cats by noob-friendliness
4. **"Why Your Runs Keep Dying in [Biome]"** — Common death patterns
5. **"Best Speed Builds After v0.7"** — Current meta optimizations

### Tier-2 Pages (good SEO, high engagement)

6. **"Gene Genetics 101"** — Breeding math explained intuitively
7. **"Patch History & Impact"** — What changed and why it matters
8. **"Best Synergies by Playstyle"** — Team comp guides
9. **"How to Farm [Item Name]"** — Item acquisition routes
10. **"Strongest Mutations Currently"** — Hidden stat powerhouses

### Why These Pages Win

- ✅ Rank better on Google (specific, actionable titles)
- ✅ Feel more authentic (shared player experience)
- ✅ Get shared more (community guides are sharable)
- ✅ Produce return visitors (people bookmark build guides)
- ✅ Higher ad revenue (longer session time, repeat traffic)

---

## Implementation Checklist

### For Existing Entries

- [ ] Rewrite role/tactics with player context
- [ ] Add `meta` field with current patch notes
- [ ] Add `community` field with consensus/debates
- [ ] Add `patchHistory` if this was changed in last 2 patches
- [ ] Add `commonMistakes` for frequently misbuilt entries
- [ ] Add `synergies` or `counters` arrays where relevant

### For New Pages

- [ ] Follow "experienced player" voice (not database)
- [ ] Include patch number references
- [ ] Add "why players fail at X" sections
- [ ] Compare options, don't just list them
- [ ] End with actionable takeaways

---

## Quality Standards

Your content doesn't need perfect information, but it DOES need:

- **Believable expertise** — Sound like someone who's played 100+ hours
- **Useful interpretation** — Not just facts, but why they matter
- **Strong player perspective** — Include frustrations, debates, community opinion
- **Evolving knowledge** — Patch history shows you track changes

That's what separates a real wiki from a fake-looking database.

---

## UI Integration

All new metadata fields automatically render in detail pages:

### Cats
- Community Notes
- Meta Relevance
- Patch History
- Common Mistakes
- Best Synergies (linked)
- Worst Matchups

### Abilities
- Meta Relevance
- Community Notes
- Patch History
- Works Well With (linked)

### Enemies
- Meta Notes
- Community Notes
- Common Mistakes

### Locations
- Meta Relevance
- Community Notes
- Common Mistakes

*Only sections with data are shown.*

---

## Examples in data.js

```javascript
{
  id: 'midnight',
  name: 'Midnight Empress',
  // ... other fields ...
  role: 'Basically the community "run winner" cat. Most successful endgame builds revolve around enabling Midnight rather than protecting the rest of the team. Death Mark into Lucky Strike can erase bosses before mechanics matter.',
  community: 'Some players think Midnight is overtuned because she compresses mobility, scaling, utility, and survivability into one unit.',
  meta: 'Defines the current meta. Nearly mandatory in speedrun optimization.',
  synergies: ['goldie', 'oracle', 'lucky-bell', 'whisker-of-the-empress'],
  commonMistakes: 'Players often spread damage instead of tunneling Midnight into solo carries. She works best as the exclusive damage dealer.'
}
```

---

## Ongoing Maintenance

**Every patch:**
- Update `meta` fields with new patch impact
- Add entries to `patchHistory` if changes are significant
- Scan community Discord/forums for `commonMistakes` themes
- Review `synergies` if builds shifted meta

**Monthly:**
- Audit high-traffic pages for accuracy
- Spot-check `community` consensus against current discourse
- Plan next Tier-1 content page

---

## Future Content Roadmap

- [ ] "Best Beginner Builds" (3 biome variants)
- [ ] "How to Beat Crypt King" (detailed phase guide)
- [ ] "Tier List for New Players" (with reasoning)
- [ ] "Why Your Runs Die in [Biome]" (for each tier)
- [ ] "Breeding & Genetics 101" (inheritance explained)
- [ ] "Patch History of Key Changes" (v0.1–v0.7 summary)
- [ ] "Best Speed Builds After v0.7" (meta update)

---

## Questions?

This guide reflects ChatGPT's analysis and Mewgenics community experience.

For updates, check the git history or the last edit date in CONTENT_UPGRADE_GUIDE.md.
