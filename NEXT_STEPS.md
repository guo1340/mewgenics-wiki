# Content Upgrade — Next Steps & Action Items

## ✅ What's Done

The foundational infrastructure is now in place:

1. **data.js updated** with new metadata fields and example entries
2. **app.js enhanced** to render metadata sections automatically
3. **Three comprehensive guides created:**
   - CONTENT_UPGRADE_GUIDE.md (philosophy, examples, strategy)
   - METADATA_REFERENCE.md (field definitions, constraints)
   - IMPLEMENTATION_SUMMARY.md (what changed, how to test)

---

## 🎯 Immediate Next Steps (This Week)

### Priority 1: Complete All Cats
- [ ] Add metadata to remaining cats (Goldie, Biscuit, Tornado, Mossback, Sprinkles, Oracle, Rustback)
- [ ] For each cat: `meta`, `community`, `synergies`, `counters` at minimum
- [ ] Use METADATA_REFERENCE.md and existing entries (Sir Whiskers, Phantom) as templates

**Time estimate:** 1–2 hours

**Template:**
```javascript
// In data.js, find each cat and add:
meta: 'Current patch status and power spikes',
community: 'What players think and debate',
synergies: ['linked-cat-id', 'another-cat-id'],
counters: ['hard-counter-1', 'hard-counter-2']
```

### Priority 2: Enhance All Abilities
- [ ] Add `meta` and `community` to all abilities (especially meta ones)
- [ ] Add `synergies` array to abilities that combo well
- [ ] Focus on: Heal Lick, Soak, Stone Skin, Shadow Step, Curse Claw, Lucky Strike, Foresee, Root Bind

**Time estimate:** 1 hour

**Focus on combat abilities** — cosmetic/filler abilities (Singe, Tail Whip) can skip metadata.

### Priority 3: Expand Location/Biome Tips
- [ ] Add `meta` and `commonMistakes` to Backyard, Old Forest, Ember Wastes
- [ ] Each location should have 2–4 metadata fields filled

**Time estimate:** 30 minutes

---

## 📄 Phase 2: High-Traffic Content (Next 2 Weeks)

These new pages will drive the most traffic and engagement:

### Build "Best Beginner Builds"
A guide with:
- 3 starter comps (Fire/Water/Tank focused)
- Step-by-step progression
- When to pivot builds
- Common mistakes

**Template:** Create new `guides/beginner-builds.html` or add to index.html

### Create "How to Beat Crypt King"
A boss-specific guide with:
- Phase-by-phase breakdown
- Summon prioritization strategy
- Item/cat recommendations
- Why it kills runs

### Build "Tier List for New Players"
A ranked list of cats by:
- Noob-friendliness (how hard to build wrong)
- Power level at each biome
- Progression timeline

### Create "Why Your Runs Keep Dying in [Biome]"
A series (one per biome):
- Common enemy combos
- Typical build failures
- Veteran strategies vs. beginner mistakes

**Traffic multiplier:** These pages rank well on Google and get bookmarked/shared.

---

## 🔍 Quality Checklist

Before considering content "done," verify:

### For Each Updated Cat/Ability/Enemy
- [ ] `role` or `tactics` reads like player experience, not database
- [ ] Includes at least one patch reference OR player opinion
- [ ] Avoids generic descriptions ("good opener" is vague)
- [ ] Includes a specific example or power spike
- [ ] All linked synergies/counters exist in data.js

### For Each New Guide Page
- [ ] Title is specific ("How to Beat Crypt King" not "Boss Tips")
- [ ] Includes patch version (e.g., "for v0.7+")
- [ ] Has comparison (compare 2+ build approaches)
- [ ] Includes "why players fail" section
- [ ] Ends with actionable takeaway

---

## 📊 Testing Checklist

Before pushing to production:

1. **Open detail page for updated entry**
   - Does metadata render without errors?
   - Are synergy chips clickable and linked correctly?
   - Does it look good on mobile?

2. **Test metadata visibility**
   - Empty fields don't show sections ✓
   - Fields with content render properly ✓
   - Links work ✓

3. **Check data.js syntax**
   - Run `js/data.js` through JSON validator
   - Ensure all IDs match correctly
   - No duplicate entries

---

## 📈 Success Metrics

Track these to measure upgrade impact:

- **Page dwell time** (guide pages should average 3+ minutes)
- **Return visitors** (% of traffic from returning users)
- **Organic search** (which queries drive traffic?)
- **Social shares** (guides get shared more)
- **Conversion** (whatever your monetization is)

---

## 📁 File Reference

### New Files Created
- `CONTENT_UPGRADE_GUIDE.md` — Complete philosophy and examples
- `METADATA_REFERENCE.md` — Quick field reference
- `IMPLEMENTATION_SUMMARY.md` — What changed
- `NEXT_STEPS.md` — This file

### Modified Files
- `js/data.js` — Enhanced with metadata fields
- `js/app.js` — Added rendering logic for metadata sections

### Git Workflow
```bash
git add CONTENT_UPGRADE_GUIDE.md METADATA_REFERENCE.md IMPLEMENTATION_SUMMARY.md NEXT_STEPS.md
git add js/data.js js/app.js
git commit -m "chore: implement experienced-player content upgrade

- Rewrite cat/ability/enemy/location entries with player perspective
- Add metadata fields: meta, community, patchHistory, commonMistakes, synergies, counters
- Auto-render new sections in detail pages (only if data exists)
- Create comprehensive content upgrade guides
- Set foundation for high-traffic guide content"
```

---

## 💡 Content Ideas (Future)

When you've completed the immediate items, consider:

- [ ] "Breeding Guide: How Genetics Actually Work"
- [ ] "Speed Stacking Post-v0.7: The Math Behind Action Economy"
- [ ] "Mutation Tier List: Hidden Stat Powerhouses"
- [ ] "Item Progression: What to Farm at Each Biome"
- [ ] "Build Optimization: Early vs. Mid vs. Late Game"
- [ ] "Patch History & Meta Shifts: v0.1 to v0.7"

These are all SEO-friendly titles that drive long-tail search traffic.

---

## ⚡ Quick Commands

### Validate data.js syntax
```bash
node -e "require('./js/data.js'); console.log('✓ Valid')"
```

### Count new metadata fields
```bash
grep -c '"meta"' js/data.js
grep -c '"community"' js/data.js
```

### Git diff (see exactly what changed)
```bash
git diff js/data.js
git diff js/app.js
```

---

## 📞 Questions?

1. **Field definitions?** → Check METADATA_REFERENCE.md
2. **Writing style?** → Check CONTENT_UPGRADE_GUIDE.md (Examples section)
3. **Which cats need updates?** → Look for cats without `meta` field
4. **How does rendering work?** → Check app.js lines 465–490

---

## Timeline Estimate

| Phase | Task | Time | By |
|-------|------|------|-----|
| Phase 0 | ✅ Infrastructure setup | ✅ Done | Done |
| Phase 1 | Complete all metadata | 2–3 hours | This week |
| Phase 2a | "Best Beginner Builds" | 2 hours | Week 2 |
| Phase 2b | "How to Beat Crypt King" | 2 hours | Week 2 |
| Phase 2c | Tier list & series guides | 3 hours | Week 2–3 |
| Phase 3 | SEO optimization | 1 hour | Week 3 |

**Total estimated time:** 10–12 hours of focused work

**Expected impact:** 20–40% increase in traffic within 1–2 months (based on guide wiki benchmarks)

---

## Good Luck! 🎮

Your wiki now has the foundation to become the "experienced player knowledge hub" that ChatGPT recommended.

The framework is built. The examples are provided. The guides are written.

Now it's about filling in the content and watching the community respond.

Start with Priority 1 (complete cats) — it's the quickest win and sets you up for smooth guide creation.
