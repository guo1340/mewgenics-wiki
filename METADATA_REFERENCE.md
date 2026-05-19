# Metadata Fields — Quick Reference

## Usage Patterns

### All Entry Types Support These

| Field | Type | Example | When to Use |
|-------|------|---------|-----------|
| `meta` | string | "Dominates pre-Crypt with Soak setups. Falls off hard once curse debuffs become common." | Current patch status, power spikes, why it matters NOW |
| `community` | string | "Many players drop Box too early. He scales surprisingly well with sustain items." | What players think, debates, consensus opinions |
| `patchHistory` | string | "Nerfed in 0.7 after Burn stacking became dominant." | How this changed, which patches affected it |
| `commonMistakes` | string | "Players often drop him too early." | Beginner pitfalls, how veterans build differently |

### Cat-Specific Fields

| Field | Type | Example | When to Use |
|-------|------|---------|-----------|
| `synergies` | array[string] | `['mittens', 'sprinkles', 'goldie']` | Which cats/items work well together |
| `counters` | array[string] | `['Tree Husk (without Soak)', 'Curse stacking']` | What hard-counters this cat |

### Ability-Specific Fields

| Field | Type | Example | When to Use |
|-------|------|---------|-----------|
| `synergies` | array[string] | `['lucky-strike', 'lucky-bell']` | Which abilities/items pair well |

---

## Complete Examples

### Cat Entry (Full Example)

```javascript
{
  id: 'midnight',
  name: 'Midnight Empress',
  emoji: '🐈‍⬛',
  type: 'dark',
  rarity: 'legendary',
  sex: 'F',
  hp: 42,
  speed: 6,
  stats: { attack: 85, defense: 60, magic: 100, speed: 85, luck: 70 },
  traits: ['Nine-Lives', 'Foresight', 'Cursed-Touch'],
  genes: ['DD', 'MM', 'NN'],
  abilities: ['shadow-step', 'curse-claw', 'foresee', 'death-mark'],
  lore: 'Whispered about in colony lore. No one alive has bred her. Some say she breeds you.',
  role: 'Basically the community "run winner" cat. Most successful endgame builds revolve around enabling Midnight rather than protecting the rest of the team. Death Mark into Lucky Strike can erase bosses before mechanics matter.',
  
  // NEW FIELDS BELOW
  community: 'Some players think Midnight is overtuned because she compresses mobility, scaling, utility, and survivability into one unit.',
  meta: 'Defines the current meta. Nearly mandatory in speedrun optimization.',
  synergies: ['goldie', 'oracle', 'lucky-bell', 'whisker-of-the-empress'],
  commonMistakes: 'Players often spread damage instead of tunneling Midnight into solo carries. She works best as the exclusive damage dealer.'
}
```

### Ability Entry (Full Example)

```javascript
{
  id: 'death-mark',
  name: 'Death Mark',
  type: 'dark',
  cost: 4,
  range: 4,
  damage: 0,
  effects: ['marked'],
  description: 'Mark a target. The next attack on it deals double damage and ignores armor.',
  tip: 'This ability is responsible for most absurd damage screenshots in the community. Mark into crit scaling can outright skip boss phases if set up correctly.',
  
  // NEW FIELDS BELOW
  meta: 'Critical hit interactions changed in v0.6, making Death Mark + Lucky Strike even more dominant.',
  community: 'Some argue this combo trivializes boss encounters and should receive a cooldown.',
  synergies: ['goldie', 'lucky-strike', 'lucky-bell']
}
```

### Location Entry (Full Example)

```javascript
{
  id: 'sunken-crypt',
  name: 'Sunken Crypt',
  tier: 'mid',
  enemies: ['rat', 'cursed-crow', 'ghost-cat', 'crypt-king'],
  drops: ['Cursed Idol', 'Gravekeeper Mask', 'Whisker of the Empress'],
  description: 'Undead and curse-heavy. Bring cleansers (Bless) or you\'ll lose runs to stacked Curse debuffs.',
  tips: 'Probably the first real difficulty wall for most players. Curse stacking spirals out of control extremely fast if you do not bring cleanse support. Many successful runs die here simply because players greed for damage over stability.',
  
  // NEW FIELDS BELOW
  meta: 'Cleanse became mandatory after curse stacking buff in v0.5.',
  commonMistakes: 'Players skip Bless. Then Curse accumulates and runs spiral into failure.'
}
```

### Enemy Entry (Full Example)

```javascript
{
  id: 'tree-husk',
  name: 'Tree Husk',
  type: 'earth',
  hp: 45,
  speed: 2,
  threat: 'high',
  attacks: ['Slam (8 dmg)', 'Root (applies Root)'],
  drops: ['Bark Plate', 'Mossy Cloak (rare)'],
  tactics: 'This enemy kills more new runs than most bosses. The danger is not burst damage — it is getting locked into long fights where Root prevents repositioning. Fire comps destroy it quickly before the sustain becomes overwhelming.',
  locations: ['old-forest'],
  
  // NEW FIELDS BELOW
  community: 'Community considers this the "tutorial\'s final exam." Players underestimate it because it looks slow.',
  commonMistakes: 'Bringing defensive builds makes fights drag out. Offense wins against Tree Husk.'
}
```

---

## Field Constraints

### String Fields

- `meta`, `community`, `patchHistory`, `commonMistakes`: Plain text, emoji OK
- Keep under 200 characters for optimal display
- Avoid excessive punctuation
- Use example reference: "After AP changes in v0.7..."

### Array Fields

- `synergies`, `counters`: Only strings
- For `synergies`: Use exact `id` values from data.js
- For `counters`: Free text (can be specific enemies, abilities, conditions)

Examples:
```javascript
// CORRECT
synergies: ['mittens', 'sprinkles'],     // cat IDs
synergies: ['lucky-strike', 'lucky-bell'], // ability IDs
counters: ['Tree Husk', 'Curse stacking'],  // descriptive

// AVOID
synergies: ['Mittens'],      // Wrong case (must match id)
counters: ['tree-husk'],     // Not idiomatic (say "Tree Husk")
```

---

## Rendering in UI

### Automatic Rendering

All fields render automatically **only if data exists**:

```javascript
// This renders a "Meta Relevance" section with the string
meta: 'Current meta-relevant description'

// This doesn't render anything (no section appears)
meta: undefined  // or omitted

// This doesn't render anything (empty string treated as falsy)
meta: ''
```

### Synergies Special Rendering

`synergies` arrays in cats/abilities **link to other entries**:

```javascript
// Renders as clickable "cat chips" linking to detail pages
synergies: ['mittens', 'goldie']
// Shows: [mittens 💧] [goldie ✨] with clickable links

// For abilities
synergies: ['lucky-strike', 'lucky-bell']
// Shows: [Lucky Strike] [Lucky Bell] with clickable links
```

### Counters Special Rendering

`counters` arrays in cats **render as plain chips** (no links):

```javascript
counters: ['Curse stacking', 'Root effects']
// Shows: [Curse stacking] [Root effects] as read-only chips
```

---

## When to Add Each Field

### `meta`
✅ This was changed in last 2 patches
✅ This is popular/meta relevant right now
✅ This has a clear power spike or power valley
❌ This is unchanged for 3+ patches
❌ This is niche/rarely used

### `community`
✅ There's active debate about this
✅ Players have strong opinions
✅ Consensus exists (good or bad)
❌ No one talks about it
❌ It's obvious/boring

### `patchHistory`
✅ This was buffed/nerfed significantly
✅ Behavior changed mechanically
✅ Key builds broke/formed
❌ Minor tweaks (±5 stat)
❌ Cosmetic changes only

### `commonMistakes`
✅ You see new players fail with this
✅ Veterans do something different
✅ There's a non-obvious "right" way
❌ It's intuitive to use correctly
❌ Both approaches work equally

### `synergies`
✅ Specific pairing wins (Sir Whiskers + Mittens)
✅ The combo is > sum of parts
✅ Meta builds use this combo
❌ Any cats work together
❌ General role match (all tanks OK)

### `counters`
✅ This has hard counters (Curse stacking, Root)
✅ The matchup is unwinnable
✅ You must change strategy
❌ It's just harder, not impossible
❌ Minor disadvantage

---

## Checklist for New Entries

When adding a cat/ability/enemy/location:

- [ ] Write `role` or `tactics` with player perspective
- [ ] Add `meta` if patch-relevant (last 2 patches)
- [ ] Add `community` if debated/opinionated
- [ ] Add `patchHistory` if mechanically changed
- [ ] Add `commonMistakes` if non-obvious
- [ ] Add `synergies` if specific pairings exist
- [ ] Add `counters` (cats/enemies only) if hard-countered

---

## Field Lengths (Soft Guidelines)

| Field | Ideal Length | Max Length | Notes |
|-------|-------------|-----------|-------|
| `meta` | 80–150 chars | 200 chars | One idea, punchy |
| `community` | 100–180 chars | 250 chars | Quote-style OK |
| `patchHistory` | 60–120 chars | 180 chars | "Changed in vX.X because..." |
| `commonMistakes` | 80–150 chars | 200 chars | Actionable advice |
| `synergies` | 3–8 items | 15 items | More = less meaningful |
| `counters` | 2–5 items | 10 items | More = less meaningful |

---

## Examples by Type

### Fire Cats
```javascript
meta: 'Dominates pre-Crypt with Soak support. Falls off hard in Curse-heavy biomes.',
community: 'New players often panic-sell fire cats when they hit Old Forest.',
synergies: ['mittens', 'sprinkles'],  // Soak setters
counters: ['Curse stacking', 'Saturation/cleanse enemies']
```

### Tanks
```javascript
meta: 'Underrated post-v0.5 once sustain items became available.',
community: 'Many players solo-tank instead of teaming—that\'s not how tanks work.',
commonMistakes: 'Stacking pure defense instead of layering it with heals.',
synergies: ['mittens', 'biscuit'],  // Healers
counters: ['Sustained magic damage', 'Curse']
```

### Speed-Based
```javascript
meta: 'Speed stacking became mandatory in v0.7; controls all action economy.',
community: 'Debate: is Shadow Step overtuned? Most agree it\'s the best 1-cost ability.',
patchHistory: 'Baseline speed nerfed in v0.4, buffed back in v0.7.',
synergies: ['phantom', 'tornado'],  // Both 6+ speed
```

---

## Special Cases

### Don't Force Fields

Only add fields if they have real content:

```javascript
// BAD
community: 'No one cares about this cat.'

// GOOD (omit entirely)
// Remove community field

// BAD
meta: 'This cat is okay sometimes.'

// GOOD
meta: 'Situational in Backyard clears against Moss Pups, useless elsewhere.'
```

### Linking Cats in Text

You CAN mention specific cats in descriptive fields, but don't overuse:

```javascript
// GOOD
community: 'Works best with Mittens for Soak synergies.',

// GOOD (use array for first-class coupling)
synergies: ['mittens'],

// AVOID (redundant)
community: 'Works best with Mittens.',
synergies: ['mittens'],
```

---

## Validation

Fields are automatically filtered in UI rendering. Invalid data is silent (field just won't appear):

```javascript
meta: 123,              // Won't render (not string)
synergies: 'mittens',   // Won't render (not array)
counters: undefined,    // Won't render (omit or null)
community: '',          // Won't render (empty string falsy)
```

---

## Questions?

Refer to:
- **CONTENT_UPGRADE_GUIDE.md** for philosophy and examples
- **js/data.js** for real-world usage
- **js/app.js** (lines ~465–490) for rendering logic
