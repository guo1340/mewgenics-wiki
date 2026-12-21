(function(root){
  root.WikiData = root.WikiData || {};
  root.WikiData["guides"] = [
    {
      "id": "beginner-guide",
      "title": "Mewgenics Beginner Guide",
      "category": "First adventure",
      "summary": "Save a cat for the next trip, check which actions cost mana and count your Food before ending the day. Start with the tutorial pair.",
      "priority": "Desktop 1.1",
      "updated": "2026-12-17",
      "related": [
        {
          "title": "Turn order",
          "href": "/cats/tornado/"
        },
        {
          "title": "Water Bottle refills",
          "href": "/cats/sprinkles/"
        },
        {
          "title": "Boomer explosions",
          "href": "/enemies/fire-imp/"
        },
        {
          "title": "Breeding log",
          "href": "/guides/genetics-guide/"
        }
      ],
      "body": "<h2>Start with the two tutorial cats</h2>\n<p>On The Path, choose two of the three Collarless cats. Pick the ones you like. The first cat gets a melee attack and the second gets Short Lobbed Shot, which can travel over units and obstacles. Practice checking who acts next before you move.</p>\n<h2>Plan your first trip from the house</h2>\n<p>After the tutorial, drag one to four mature, unretired cats into the Adventure Box and select Depart. Keep track of whom you leave behind. Cats that come home from a normal adventure retire, even if you turn back early. They cannot join the next trip.</p>\n<p>When choosing collars, try a Fighter for close attacks and a Hunter for distance. Mage, Tank and Collarless are also available from the start. Each class affects stats and the abilities you can be offered after a fight. Read the abilities you actually have before planning a combo.</p>\n<h2>Read a turn before spending mana</h2>\n<p>Check the turn order, then look for a target you can reach. An ordinary turn gives a cat a move and a basic attack. The basic attack costs no mana. Active spells have individual mana costs and may have their own limits. Mana normally regenerates at the end of the turn.</p>\n<p>Suppose your cat has 4 mana and a spell costs 5. You’re 1 short. If a target is already in range, consider a basic attack. With 2 mana recovery, a cap of at least 6 and no other effects or spending, the cat finishes with 6 mana. That covers the spell on its next turn if the target is still valid and the spell is available.</p>\n<h2>Before pressing End Day</h2>\n<p>Count the cats in the house and check your Food. At the ordinary rate of 1 Food per cat, 5 cats need 5 Food for one night. With 7 in storage you’ll have 2 left, which is 3 short of another night with the same cats. Recount after births or departures and check for traits that change food needs.</p>\n<p>If you want kittens, put the intended adult pair in the same room. Breeding is a chance, so plan for a day without a new litter. Record the parents and what each kitten actually inherited in the <a href=\"/guides/genetics-guide/\">breeding log</a>.</p>\n<h2>Version and sources</h2>\n<p>This guide covers ordinary desktop 1.1 adventures. Steam labels the Butch Jobs 1.2 update as a beta. The examples assume unmodified rules. Check your tooltips if you use a different branch.</p>\n<ul><li><a href=\"https://mewgenics.wiki.gg/wiki/The_Path\">The Path and the scripted starting pair</a></li><li><a href=\"https://mewgenics.wiki.gg/wiki/Mewgenics_Wiki:Gon/tutorial_cats\">The two tutorial attack records</a></li><li><a href=\"https://mewgenics.wiki.gg/wiki/Adventure\">Party requirements, departure and retirement</a></li><li><a href=\"https://mewgenics.wiki.gg/wiki/Classes\">Starting collars and rewards</a></li><li><a href=\"https://mewgenics.wiki.gg/wiki/Battle\">Turn order, default actions and mana recovery</a></li><li><a href=\"https://mewgenics.wiki.gg/wiki/Abilities\">Basic attacks and spell costs</a></li><li><a href=\"https://mewgenics.wiki.gg/wiki/Stats\">Mana recovery and capacity</a></li><li><a href=\"https://mewgenics.wiki.gg/wiki/House\">End Day and food costs</a></li><li><a href=\"https://mewgenics.wiki.gg/wiki/Food\">Food requirements and exceptions</a></li><li><a href=\"https://mewgenics.wiki.gg/wiki/Breeding\">Room selection and breeding chances</a></li><li><a href=\"https://mewgenics.wiki.gg/wiki/Version_History\">Desktop version history and the 1.1 release branch</a></li><li><a href=\"https://store.steampowered.com/news/app/686060/view/687524885344290634\">Steam announcement for the separate Butch Jobs 1.2 beta</a></li></ul>\n<p><a href=\"/contact/\">Report a correction</a> with your game version and the action you tried.</p>"
    },
    {
      "id": "genetics-guide",
      "title": "Mewgenics Genetics Guide and Breeding Log",
      "category": "Breeding",
      "summary": "Compare each kitten’s starting stat with both parents. See how often a value matched in your own sample, with separate counts for each pair and group.",
      "priority": "Local tool",
      "updated": "2026-12-18",
      "related": [
        {
          "title": "Guides",
          "href": "/guides/"
        },
        {
          "title": "Cat examples",
          "href": "/cats/"
        }
      ],
      "body": "<p>Write down starting stats for both parents and the kitten. A parent’s later stat gains can make a match look different. Use a new group when room Stimulation or your game version changes.</p>\n<section id=\"breeding-tool\" hidden aria-labelledby=\"breeding-heading\">\n<h2 id=\"breeding-heading\">Record one kitten</h2>\n<p id=\"breeding-storage\"></p>\n<form id=\"breeding-form\" autocomplete=\"off\">\n<fieldset>\n<legend>Observation</legend>\n<div class=\"breeding-line\">\n<label>Group<input name=\"group\" required maxlength=\"48\" placeholder=\"e.g. Save 1, Stimulation 20\"></label>\n<label>Starting stat<select name=\"stat\"><option>Strength</option><option>Dexterity</option><option>Constitution</option><option>Intelligence</option><option>Charisma</option><option>Speed</option><option>Luck</option></select></label>\n</div>\n<div class=\"breeding-line\">\n<label>First parent<input name=\"parentA\" required maxlength=\"48\" placeholder=\"e.g. Ash\"></label>\n<label>Parent A value<input name=\"a\" type=\"text\" inputmode=\"numeric\" required placeholder=\"4\"></label>\n</div>\n<div class=\"breeding-line\">\n<label>Second parent<input name=\"parentB\" required maxlength=\"48\" placeholder=\"e.g. Bean\"></label>\n<label>Parent B value<input name=\"b\" type=\"text\" inputmode=\"numeric\" required placeholder=\"7\"></label>\n</div>\n<div class=\"breeding-line\">\n<label>Kitten label<input name=\"kitten\" required maxlength=\"48\" placeholder=\"e.g. Kitten 01\"></label>\n<label>Kitten value<input name=\"c\" type=\"text\" inputmode=\"numeric\" required placeholder=\"7\"></label>\n</div>\n<p>Use distinct cat labels up to 48 characters and whole values from 0 to 99. These are log limits. Enter one value per kitten, stat and group. Leave out unknown values.</p>\n<button type=\"submit\">Add observation</button>\n</fieldset>\n</form>\n<p id=\"breeding-message\" role=\"status\" aria-live=\"polite\"></p>\n<h3>Observed matches</h3>\n<div id=\"breeding-summary\"></div>\n<details open><summary>Observations</summary><ol id=\"breeding-rows\"></ol></details>\n<div class=\"breeding-actions\"><button id=\"breeding-backup\" type=\"button\">Download JSON</button><button id=\"breeding-clear\" type=\"button\">Clear log</button></div>\n<p>Download saves a copy for your records. This tool has no import or cloud sync. Use game labels only. Anyone using this browser profile could see the log.</p>\n</section>\n<noscript><p>The interactive log needs JavaScript. Use the example below to keep a tally on paper.</p></noscript>\n<h2>What counts as a match?</h2>\n<p>Suppose Ash starts with Strength 4 and Bean with Strength 7. You record four kittens with starting values of 7, 4, 7 and 7. Your sample is four kittens. Three matched the higher value and one matched the lower. This tells you what happened in this group. It cannot predict the next kitten.</p>\n<p>If both parents have 5 and the kitten has 5, record one <strong>Equal parents</strong> match. There is no way to distinguish between the parents from that value alone. <strong>Neither</strong> means the entered value differs from both parents. Recheck the stat, labels and whether a modifier changed the number you read.</p>\n<h2>Which kitten got both high stats?</h2>\n<p>Suppose your goal is Strength 7 and Speed 6 on the same kitten. Ash starts at Strength 4 and Speed 6. Bean starts at Strength 7 and Speed 3. One parent has the higher Strength and the other has the higher Speed.</p>\n<ol><li>Use a fresh group and enter the four Strength observations above as K1 through K4, in order.</li><li>Switch to Speed. Change Ash’s value to 6 and Bean’s to 3. Use the same kitten labels and enter 3, 6, 6 and 3 respectively.</li><li>Read <strong>Stats by kitten</strong> below the totals. It appears when a kitten has two or more recorded stats in a group. Check both parent names if you see a warning.</li></ol>\n<p>On paper, write each pair as Strength / Speed. K1 has 7 / 3, K2 has 4 / 6, K3 has 7 / 6 and K4 has 7 / 3. Only <strong>K3</strong> meets both targets. Three higher Strength matches and two higher Speed matches came from four kittens. You can only find the overlap by checking the labels.</p>\n<p>What if you missed K3’s Speed? K2 still has Speed 6 but falls short on Strength. Mark K3 as undecided on paper and leave its Speed blank in your records until you know it. Entering zero would add an observation.</p>\n<h2>Compare groups fairly</h2>\n<p>Label every kitten consistently, even when it misses your target. If you only log the kittens you keep, your results describe the keepers. Use the same parent labels and values within a group. Swapping the order of the two parents preserves the count. Capitalization in labels does not matter.</p>\n<p>Track one stat at a time. Two stats on the same kitten produce two observations in separate summaries. Avoid adding those sample sizes together. A stat match cannot establish which parent passed on a mutation or ability.</p>\n<h2>Sources and scope</h2>\n<p>These examples use hypothetical values and the desktop 1.1 breeding system. The player-maintained Mewgenics Wiki documents <a href=\"https://mewgenics.wiki.gg/wiki/Stats\">starting stats and Stimulation</a>, the <a href=\"https://mewgenics.wiki.gg/wiki/Breeding\">kitten birth process</a> and <a href=\"https://mewgenics.wiki.gg/wiki/Version_History\">versions and beta branches</a>. Check your own version before comparing saves.</p>\n<p><a href=\"/contact/\">Report a correction</a> with your game version.</p>"
    },
    {
      "id": "mutations-guide",
      "title": "Mewgenics Mutation Guide",
      "category": "Breeding",
      "summary": "Choose between Ram Horns and Deer Horns, check whether the attack is melee, and tell an inherited part from the outcome you hoped for.",
      "priority": "Worked example",
      "updated": "2026-12-21",
      "related": [
        {
          "title": "Beginner Guide",
          "href": "/guides/beginner-guide"
        },
        {
          "title": "Genetics Guide",
          "href": "/guides/genetics-guide"
        },
        {
          "title": "Mutations",
          "href": "/mutations"
        },
        {
          "title": "Team Building Guide",
          "href": "/guides/team-building"
        },
        {
          "title": "Breeding",
          "href": "/breeding"
        },
        {
          "title": "Combat",
          "href": "/combat"
        }
      ],
      "body": "<h2>Which horns fit this cat?</h2>\n<p>Check the basic attack before choosing a parent. Ram Horns add one point of knockback to a melee basic attack. Deer Horns grant Thorns 1 and let a melee basic attack inflict Bleed. A ranged basic misses both of those attack bonuses. The Thorns on Deer Horns are a separate effect.</p>\n<p>Suppose your first cat attacks before a melee teammate. The teammate can reach the enemy in its current square but cannot reach the next square back. If the target can be pushed into that square, Ram Horns could cost you the follow-up. Choose Deer Horns for that plan. If you want to move the target out of the way instead, check the space behind it and consider Ram Horns.</p>\n<h2>Can the kitten get both?</h2>\n<p>Look at the part group. Ram Horns and Deer Horns are both ear mutations. During ordinary inheritance the game copies one side of the ears to the other. Pairing those parents does not give you a dependable way to put a different horn effect on each side.</p>\n<p>For a second bonus, try a different group. Rat Tail adds one Dexterity. You can check for it independently of which horns you see. Record the ears and the tail separately so a kitten with the right ears and an ordinary tail still counts as an ear match.</p>\n<h2>What does a 50% chance mean here?</h2>\n<p>Consider only the tail at the parent selection step. One parent has Rat Tail, the other has an ordinary tail, and Stimulation is zero. The Stimulation adjustment is zero, so the initial choice is even. The game can reroll a part later. Birth defects can also replace parts. That initial 50% is not a promise about the kitten you bring home.</p>\n<p>If three of eight kittens show Rat Tail, the observed share is 3 ÷ 8 = 37.5%. Keep that result with the parent pair and room settings. This invented sample cannot tell you which individual rolls happened.</p>\n<h2>References</h2>\n<p>Desktop 1.1. Check your tooltips if you play on a beta branch. The <a href=\"https://mewgenics.wiki.gg/wiki/Mutations\">mutation table</a> lists the ear and tail effects. The <a href=\"https://mewgenics.wiki.gg/wiki/Breeding\">breeding sequence</a> explains selection, rerolls and symmetry.</p>"
    },
    {
      "id": "team-building",
      "title": "Mewgenics Team Building Guide",
      "category": "Cornerstone Guide",
      "summary": "A practical guide to building teams with frontliners, carries, supports, control cats, mutation projects, and late-game specialization in mind.",
      "priority": "Cornerstone",
      "updated": "2026-06-02",
      "related": [
        { "title": "Beginner Guide", "href": "/guides/beginner-guide" },
        { "title": "Classes", "href": "/classes" },
        { "title": "Combat", "href": "/combat" },
        { "title": "Strategies", "href": "/strategies" },
        { "title": "Mutation Guide", "href": "/guides/mutations-guide" },
        { "title": "Genetics Guide", "href": "/guides/genetics-guide" }
      ],
      "body": "\n        <h2>Overview</h2><p>Team building in Mewgenics is about jobs. A good team is not four individually impressive cats. A good team is four cats whose jobs make each other safer and stronger. You want someone to take space, someone to end threats, someone to prevent disasters, and enough flexibility to handle enemies that disrupt the plan.</p><p>Beginners should start with simple roles before chasing advanced combos. Once you understand why a basic team survives, specialized builds become much easier to judge.</p>\n        <h2>Why It Matters</h2><p>Poor team building makes every system look worse. A strong ability feels bad when nobody can set it up. A tank feels bad when the rest of the team ignores the lane it is holding. A healer feels weak when the team takes avoidable damage every turn.</p><p>Good team building also protects breeding value. If fights are controlled, your important cats take fewer injuries and your best lines survive longer.</p>\n        <h2>Practical Uses</h2><p>The default beginner team is frontliner, primary damage, support/control, and flex. The frontliner blocks lanes and absorbs pressure. The damage cat deletes priority targets. The support cat heals, roots, curses, soaks, or otherwise changes the fight. The flex slot adapts to the biome or boss.</p><p>For more advanced teams, build around a central question: how does this team win fights before the enemy plan comes online? Burn teams win by setup and burst. Rooted teams win by control and attrition. Mark-style teams win by deleting key targets.</p><p>Use the flex slot honestly. If a biome punishes melee, the flex slot can become range or control. If a boss demands burst, it can become a second damage dealer. If your bloodline is valuable and fragile, it can become insurance. The flex cat is where many runs are saved because it gives the team a way to adapt without rebuilding the entire roster.</p><p>Team planning should also feed your breeding plan. Once you know your team needs a durable frontliner, a reliable carry, and a support cat, you can breed for those roles on purpose. This keeps genetics from becoming abstract and makes every kitten easier to evaluate.</p>\n        <h2>Strengths</h2><p>A clear team structure makes decisions easier. You know who gets the best damage item, who should be protected, who can take risks, and which cat is allowed to be expendable.</p><p>It also improves breeding decisions. Once you know the roles you need, you can breed toward them instead of keeping random cats with no purpose.</p>\n        <h2>Weaknesses</h2><p>The danger is becoming too rigid. A team that only wins one way can fall apart when a biome counters that plan. If every fight depends on one fragile carry, bad positioning or a single disable can end the run.</p><p>Another weakness is overloading one cat with too many jobs. If your carry is also your setup, control, and emergency survival tool, the team is probably unstable.</p><p>Strong teams can also hide bad habits. If your carry deletes early enemies, you may stop learning positioning and target priority. When the difficulty rises, that same team can suddenly feel broken even though the real problem is that the support structure was never built.</p>\n        <h2>Community Opinions</h2><p>Players tend to value teams that have a visible plan. Some prefer aggressive burst because it shortens fights and reduces attrition. Others prefer defensive control because it is forgiving while learning. The best choice depends on how comfortable you are with risk.</p><p>For new players, defensive-control teams usually teach more. For experienced players, aggressive teams can farm faster and punish enemies before they act.</p>\n        <h2>Common Mistakes</h2><p>Beginners often build four damage cats and then wonder why fights spiral. Damage is important, but someone has to create safe turns. Another common mistake is bringing a tank but not letting it control space. A tank chasing enemies is not tanking.</p><p>Players also ignore redundancy. If one support ability is the only thing keeping the team alive, you need a backup plan for fights where that cat is disabled or out of position.</p><p>Another common mistake is fielding the best breeders just because they are strong. Some cats are more valuable at home. If a cat is the only parent carrying an important package, consider using a similar but less important fighter until the line is safer.</p>\n        <h2>Recommendations</h2><p>Start with the basic four-role shell, then specialize. If you like burst, read ability synergies and item support. If you like safety, prioritize Root, healing, defensive mutations, and sturdy classes.</p><p>Every time you add a cat, ask what job it performs. If the answer is \"it has good stats,\" that is not enough. Good stats should serve a role.</p><p>A practical first team is one sturdy frontliner, one ranged or high-damage carry, one support/control cat, and one flexible specialist. Upgrade the carry first, protect the support second, and replace the flex slot as the run demands. This structure stays readable while still leaving room for mutations and class experimentation.</p>\n        <h2>Related Articles</h2><p>Read <a href=\"/classes\">Classes</a>, <a href=\"/combat\">Combat</a>, <a href=\"/strategies\">Strategies</a>, <a href=\"/guides/beginner-guide\">Beginner Guide</a>, <a href=\"/guides/genetics-guide\">Genetics Guide</a>, and <a href=\"/guides/mutations-guide\">Mutation Guide</a>.</p>\n      "
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
