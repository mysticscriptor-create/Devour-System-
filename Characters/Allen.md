---
rank_value: F
name: Allen
age: 15
gender: Male
ica_status: Registered — Standard File | Ability type listed as Force (incomplete — true expression undisclosed)
origin: Aethelgard Reach
current_location: Lord Markham Corebearer Academy — First Cohort
status: Active
rank: F
core_reach: Mind
core_potential: A-Core
coremark_location: Back of neck — hairline to upper shoulder blades
coremark_description: Flowing script-adjacent lines at F-rank, thin but present, running from the base of the skull down across the upper back. Visible when his collar is down. The lines have a faint blue-gold iridescence that most people attribute to the light. It is not the light.
current_energy_units: 110
breakthrough_target: 800
kills: 0
ability_name: "Lattice Mind (registered as: Tactical Link)"
ability_type: Mind / Ascendant
awakened_ability_desc: |
  Registered expression: creates a shared perceptual link between willing team members, allowing Allen to transmit sensory information — what he sees, hears, and spatially perceives — to linked individuals in real time. Range: ~200 metres at F-rank. True expression (undisclosed): the link is bidirectional and goes deeper than sensory data. Allen receives the full cognitive-emotional state of linked individuals and can — without activating anything deliberately — begin to model their decision architecture. He can feel what they will do before they commit to it, not as prediction but as direct awareness. The ability is not combat telepathy. It is something for which there is currently no clean ICA classification.
ability_limitations: |
  Registered limitations (disclosed): range-dependent, degrades with distance, requires willingness from linked parties. True limitations (undisclosed): the depth of unintentional reception is uncontrollable at this rank — when someone linked to him experiences intense emotion, it bleeds into Allen's cognition uninvited. In Arc One's climax, he felt Marc's physical state through the link. He does not know if what he received was sensation or something else. Extended deep-link with multiple parties causes cognitive fatigue and mild dissociation.
appearance: |
  Fifteen, average height, moves with slightly more ease than his rank suggests — not trained ease, something more natural. Dark eyes that tend to focus about a half-second behind where the conversation is. Met Marc on the train coming into Oakhaven. His blades are academy-issue — he uses them because having something in his hands helps him feel like he's in the right category.
role: Primary Ally
affiliation:
  primary: Lord Markham Corebearer Academy — First Cohort
  secondary: None
personality_archetype: The Late Arrival
motivation: Figure out what he actually is before someone figures it out for him. Be worth something to the people who are worth something to him.
combat_style: Scouting and team coordination at current rank. Blades used defensively — they are not his real weapon and he knows it.
known_relations:
vitals:
  power: 1.17
  speed: 1.17
  perception: 4
  vitality: 1.17
  energy: 2.5
lmca_role: student
lmca_track: support
lmca_cohort: 1
lmca_stripes: 0
lmca_rank_position:
lmca_flags: []
---

```dataviewjs
const p = dv.current();

// 1. Process the profile image link safely for Obsidian Mobile
let imgSrc = "";
if (p.profile_image) {
    // Strip out brackets if the image is formatted as [[image.jpg]]
    let imgName = String(p.profile_image).replace(/\[\[|\]\]/g, "");
    let file = app.metadataCache.getFirstLinkpathDest(imgName, "");
    
    if (file) {
        // Gets the local mobile-safe path
        imgSrc = app.vault.getResourcePath(file); 
    } else {
        // Fallback for external web URLs
        imgSrc = imgName; 
    }
}

// 2. Map your YAML properties to the UI text (with fallbacks if empty)
const charName = (p.name || "UNKNOWN SUBJECT").toUpperCase();
const charSubtitle = (p.origin || "UNKNOWN ORIGIN").toUpperCase();
const charRank = (p.rank || "UNCLASSIFIED").toUpperCase();
const charKills = (p.kills !== null && p.kills !== undefined) ? p.kills : "0";

// 3. Inject CSS and HTML
const html = `
<style>
  .term-container {
    background-color: #030d08;
    border-top: 3px solid #00ff73;
    border-left: 1px solid #004d23;
    border-right: 1px solid #004d23;
    border-bottom: 1px solid #004d23;
    border-radius: 4px;
    padding: 20px;
    font-family: 'Courier New', Courier, monospace;
    max-width: 100%;
    margin: 15px auto;
    text-align: center;
    box-shadow: 0 4px 15px rgba(0,0,0,0.5);
  }
  .term-boot {
    font-size: 0.7em;
    color: #008f40;
    text-align: left;
    margin-bottom: 20px;
  }
  .term-title {
    font-family: 'Arial Black', Impact, sans-serif;
    font-size: 1.8em;
    color: #00ff73;
    text-shadow: 0 0 8px rgba(0,255,115,0.6);
    letter-spacing: 2px;
    margin: 0 0 10px 0;
    line-height: 1.2;
  }
  .term-subtitle {
    font-size: 0.8em;
    color: #008f40;
    letter-spacing: 4px;
    margin-bottom: 25px;
  }
  .term-clearance {
    color: #ff2a2a;
    font-weight: bold;
    font-size: 0.9em;
    letter-spacing: 2px;
    margin-bottom: 15px;
    text-shadow: 0 0 5px rgba(255,42,42,0.4);
  }
  .term-indexed {
    color: #008f40;
    font-size: 0.9em;
    letter-spacing: 2px;
    margin-bottom: 25px;
  }
  .term-btn {
    background-color: #eae1d3;
    color: #1a1a1a;
    padding: 12px 15px;
    font-weight: bold;
    letter-spacing: 1px;
    text-align: left;
    border: none;
    border-radius: 2px;
    margin-bottom: 15px;
    display: flex;
    align-items: center;
    font-size: 0.8em;
    font-family: 'Courier New', Courier, monospace;
  }
  .term-img-wrapper {
    width: 100%;
    display: ${imgSrc ? 'block' : 'none'};
    border: 2px solid #1a1a1a;
    border-radius: 4px;
    overflow: hidden;
  }
  .term-image {
    width: 100%;
    height: auto;
    display: block;
    object-fit: cover;
  }
</style>

<div class="term-container">
  <div class="term-boot">> SYSTEM BOOT SEQUENCE COMPLETE_</div>
  
  <div class="term-title">${charName}</div>
  <div class="term-subtitle">${charSubtitle}</div>
  
  <div class="term-clearance">CLEARANCE: ${charRank}</div>
  
  <div class="term-indexed">INDEXED: <span style="color:#00ff73; font-weight:bold">${charKills}</span> KILLS</div>
  
  <div class="term-btn">
    <span style="margin-right: 10px;">> ◄</span> TERMINATE UPLINK & RETURN
  </div>
  
  <div class="term-img-wrapper">
    <img class="term-image" src="${imgSrc}" />
  </div>
</div>
`;

// Render the HTML
dv.container.innerHTML = html;
```

---

%%PERSONAL_START%%
dimensional_exposure: "None confirmed. Ability sensitivity has occasionally registered Marc differently than the rest of his team — he has not reported this and does not know what it means."
bloodline_status: "Aethelgard Reach family — quiet, non-notable. No documented Corebearer lineage. A-potential first-gen. The ICA intake examiner who processed his file submitted a secondary review request that has not yet received a response."
relation_to_marc: "Marc is the first person Allen met who didn't immediately want something from him or his ability. They talked on the train — just talked. Allen hasn't had a lot of that. When things went wrong in the dungeon trial, Allen was the one who drew his blades. He was also the one who got held down while Marc went over the edge. He was not able to stop it. He has not processed what that means yet."
story_arc: "Parallel development to Marc — Allen is the A-potential who is going to have to eventually stop hiding what he actually is. The Tactical Link cover story buys him time and concealment, but the ability is growing. Things are going to become harder to explain."
story_function: "Primary ally and emotional anchor. Allen is the relationship that gives Marc's arc stakes beyond survival — the friendship established on the train is the reader's proof that Marc has something to come back to. His hidden ability is the second major power mystery of the novel after Marc's Core."
open_threads:
  - "The ICA secondary review request on his file — does it get a response? When?"
  - "He felt Marc through the link during Arc One's climax. What did he actually receive? Does he know Marc isn't dead?"
  - "Kevin stopped him. They are still nominally on the same side. That fissure needs a resolution."
  - "His ability's true expression — when does it become impossible to keep calling it Tactical Link? What happens when someone with the right training perceives it correctly?"
%%PERSONAL_ENDS%%

---

# 【 Allen 】
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

### 🧬 Core Information
Type          : Mind (registered as Force — incomplete disclosure)
Rank          : F (Ignition)
Coremark      : Back of neck, hairline to upper shoulder blades — script-adjacent lines, blue-gold iridescence
Affiliation   : LMCA First Cohort / None

---

### 📖 Background
> Allen awakened late — fifteen, past the point where most families had started making quiet peace with the possibility that their child wasn't going to. The awakening was not dramatic: he linked to his younger sister during a moment of shared distress and understood immediately that what had just happened was not normal. He had three months between awakening and the LMCA trials. He used them to build a cover story — not a lie, exactly. Tactical Link is a real expression of what his ability does. It is not the whole expression. He filed with the ICA as a Force-type based on the kinetic character of information transmission, which is technically defensible, and he chose not to describe the depth of what the link actually provides. He is aware that this is the kind of omission that compounds. He is not yet certain he has better options.

---

### 🧠 Personality & Motivation
**Personality:** Warm in the specific way of someone who spends a lot of time inside other people's heads and has therefore developed patience for human inconsistency. He does not push people — he waits and watches and tends to know what someone needs about a half-step before they ask for it, which he has learned to disguise as attentiveness rather than what it actually is. With Marc he didn't have to manage any of this — Marc was just someone who talked to him on a train without agenda, and that was enough. In the dungeon trial, when everything broke, Allen drew his blades because they were what he had. He knew they weren't enough. He drew them anyway.

**Motivation:** Understand what he is before the wrong person does it for him. Build something — relationships, capability, trust — that is worth protecting. Don't lose Marc.

**Key Traits:**
- Attentive to a degree that looks like social grace but is built on something deeper
- Carries the weight of the dungeon trial — he could not stop it, which is a different kind of wound than guilt
- Honest about what he doesn't know; evasive about what he does
- The blades are a prop. He knows this. He keeps them anyway because belonging to a category feels safer than the alternative.

---

### ⚔️ Power & Abilities

**Core Type:** Mind (registered: Force)
**Core Rank:** F | Ignition
**Core Potential:** A
**EU Capacity:** ~800 max | Currently ~110 EU

**Main Ability:** Lattice Mind (registered: Tactical Link)

**Core Function:**
Creates a perceptual and cognitive link between willing individuals, transmitting sensory data and — at depth the ICA file does not reflect — receiving the full cognitive-emotional architecture of linked parties.

**Current Expression:**
Registered expression: Allen can link with up to four willing individuals simultaneously within ~200 metres, sharing his sensory field — what he sees and hears and spatially perceives. The link is reliable, relatively low EU-cost for sustained passive transmission, and genuinely useful for coordinated scouting.

True expression: The link is bidirectional regardless of Allen's intent. He receives back from linked individuals at a depth that goes well past sensory data. During casual link maintenance, this manifests as a persistent ambient emotional awareness — he feels what his team members feel without choosing to. Under intensity (threat, pain, extreme emotion), the channel opens wider. In Arc One's dungeon trial, he felt Marc's physical state in the seconds before Marc disappeared. What exactly that transmission contained — whether it was sensation, or something closer to a final signal — he does not know. He has not permitted himself to think about it clearly.

**Evolution Path:**
- Reinforcement: Link range expands with rank. Link quality improves — sensory transmission becomes high-fidelity at E-rank (color, texture, depth, proprioception).
- Expansion: D-rank — Allen can choose the depth of reception deliberately rather than passively receiving it. He gains the ability to transmit direct cognitive impressions (not thoughts — *states*) to linked individuals: calm, alertness, spatial awareness, threat-sense. The link begins to function as a shared tactical consciousness in team contexts.
- Transformation Threshold: At S-rank (A-potential ceiling), Lattice Mind becomes something for which no existing ICA classification applies. Allen can extend the link to non-consenting individuals, map the decision architecture of an opponent mid-combat in real time, and — in circumstances the ability seems to determine rather than Allen — extend the link to deceased individuals in the moments immediately following death, receiving a final complete cognitive transmission. The ICA does not have documentation for this expression. The reason it does not have documentation is that every prior case was classified and sealed.

**Evolution Type:** Ascendant

**Notable Secondary Abilities / Traits:**
- Passive ambient awareness through active links — he always knows where his linked teammates are and roughly what state they are in
- Exceptional at reading unlinked individuals through long-practice observation — the ability trained his baseline social perception even when inactive

**Combat Style:**
At this rank: scouting, intelligence relay, and team coordination. His blades are used defensively — he is not a brawler and his physical training is minimal. His combat value at F-rank is entirely in what he provides to others. This will change significantly as the ability evolves.

**Will Projection:** Not accessible at this rank. Mind-types at F do not produce environmental presence.

**Core Stability:** Good at baseline. The deep-link bleed during intense emotional events is a stability concern he manages by keeping links at shallow maintenance depth during high-stress situations. He does not always succeed.

**Ability Limitations:**
- Deep reception is uncontrollable at this rank — intensity gates it open
- Cognitive fatigue from simultaneous deep links with multiple parties
- EU cost scales sharply when the link deepens involuntarily
- The ICA file describes a Force-type ability. Every registered F+ evolution exam will be looking at his ability through the wrong lens.
- A-potential at F-rank draws scrutiny. He has been trying to avoid scrutiny. These two facts are going to conflict.

---

### 🎯 Coremark Details
**Location:** Back of neck — hairline to upper shoulder blades
**Description:** Script-adjacent flowing lines at F-rank, thin but with unusual visual depth — the lines appear to have layers rather than lying flat against the skin. Blue-gold iridescence that shifts based on ambient light in a way that is consistent but unexplained. Slightly warm to touch.
**Special Note:** Mind-type Coremarks typically produce the sensation of being evaluated when observed. Allen's mark produces a different sensation: the feeling of being *known*. Most people who notice it describe it once and then avoid looking at the back of his neck afterward. Allen is aware of this reaction and does not ask about it.

---

### 🔗 Key Relationships

**Relationship with Marc:** They met on a train and talked about nothing important for several hours and that was enough. Allen doesn't have a framework for why Marc's company was easy in a way that most company isn't — he suspects his ability is part of it, that Marc broadcasts something that reads as simple and clear and genuine in a way that most people don't. He was subdued while Marc went over the edge. He drew his blades first. That is the order of those facts and he will not reorder them for his own comfort. He does not know if Marc is alive. He received a transmission through the link in the last seconds. He has not let himself examine what it contained.

---

### 📌 Story Role
**Arc:** Primary ally — the relationship that gives Marc's return stakes and grounding. Parallel development around concealment of true ability and the growing impossibility of maintaining the Tactical Link cover.

**Function:** Emotional anchor and second major power mystery. Allen is the proof that Marc has something worth coming back to — and he is also the story's long-form question about what happens when an ability has no category and the person carrying it is trying very hard to stay in one.

**Open Threads:**
- The transmission he received from Marc in the last seconds of the dungeon trial: what was it, what does it tell him, and has he examined it?
- Kevin Chen blocked him from acting. They are still in the same cohort. That has to be resolved.
- The ICA secondary review request on his file — when it gets a response, who responds, and what do they want?
- His ability's true expression at S-rank includes interfacing with the recently deceased. Did that already happen with Marc? Without Allen's awareness?

---

### 🛡️ World Status

**ICA Registration:** Standard file. F-rank. Registered as Force-type (incomplete). A-potential flagged — secondary review submitted, pending.
**Threat Matrix Level:** F-rank standard. A-potential monitor flag active. Force-type classification limits escalation threshold — if correctly classified as Mind-type, his monitoring level would jump.
**Known as:** The one who drew his blades. In the aftermath of the dungeon trial — the one who tried.

**Bloodline / Progenitor Status:** No documented lineage. First-generation A-potential is statistically rare. The ICA secondary reviewer who submitted the escalation request used the word "anomalous" in their notes.

**What this character knows that Marc does not:** That the link was open when Marc went over the edge. That something came back through it. That he has been carefully not thinking about what that something was.

---

### 🧩 Author Notes (Private)

- Allen's cover story (Force-type, Tactical Link) needs to stay coherent and defensible for a long time. Don't let it unravel cheaply — the reveal of what his ability actually is should land with weight.
- The transmission from Marc's last seconds: this is the thread that connects Allen's arc to Marc's survival arc. He may not know Marc is alive — but something in him is not behaving like a person in grief. He doesn't know why.
- "The feeling of being known" from his Coremark is the mark's tell. A Mind-type mark makes you feel read. Allen's makes you feel *known*. That is a different thing.
- He drew his blades knowing they weren't enough. That is the most important thing about him in Arc One and it should follow him.
- His late awakening (fifteen) is a detail that keeps mattering — he has less training than everyone else, his ability is less practiced, and his A-potential means the gap between where he is and where the ability wants to go is enormous.

---

Tags:
#Character #Corebearer
#F_Rank
#Mind
#Ally #PlotCritical
#Academy #Vanguard_Track
#Aethelgard
#MarcKnows
#OpenThread #PlotCritical
#BloodlineFlag
#Active
