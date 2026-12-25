# Gut-Health Domain Research — "second-brain"

Research notes to seed the domain model, predefined options, and the educational
FODMAP section of a patient-facing gut-health journaling app. Every claim is
sourced to a high-trust primary or authoritative clinical source (medical
societies, government health institutes, Monash University, peer-reviewed
journals). Citations are inline with full URLs.

> **Scope and intent.** This is reference material for product/UX seeding, not
> clinical content for release. Any patient-facing text derived from this must
> go through the safety review in §6 and must not present itself as medical
> advice. See §6 for the disclaimer and red-flag requirements.

> **Sourcing / versioning note.** FODMAP food classifications (§3) change as
> Monash University re-tests foods and updates serving thresholds. Treat the
> food lists here as a _dated snapshot_, not a static truth. Store FODMAP data
> with a source attribution and a version/date field, and re-verify against the
> current Monash app/website before shipping. See §3 for detail.

---

## 1. Target conditions

Each entry: clinical description, typical symptoms, what a patient realistically
tracks day-to-day, and diagnostic status (formal diagnosis vs contested/emerging
term).

### 1.1 Crohn's disease (CD) — _formal diagnosis_

A form of inflammatory bowel disease (IBD): chronic immune-mediated inflammation
that can affect any part of the GI tract from mouth to anus, often in patches,
and extend through the full thickness of the bowel wall. Cause is unknown; an
abnormal immune reaction, genetics, environment (smoking roughly doubles risk),
and the microbiome are implicated.
Source: [NIDDK — Symptoms & Causes of Crohn's Disease](https://www.niddk.nih.gov/health-information/digestive-diseases/crohns-disease/symptoms-causes).

- **Typical symptoms:** diarrhea; cramping/abdominal pain; weight loss. Others:
  anemia, eye redness/pain, fatigue, fever, joint pain, nausea/loss of
  appetite/vomiting, skin changes (red tender bumps). Symptoms vary with
  location and severity of inflammation.
  Source: [NIDDK — Crohn's Symptoms & Causes](https://www.niddk.nih.gov/health-information/digestive-diseases/crohns-disease/symptoms-causes).
- **What a patient tracks day-to-day:** stool frequency and form (Bristol),
  blood in stool, abdominal pain location/severity, flare vs remission state,
  weight, fatigue level, fever, extra-intestinal symptoms (eyes, joints, skin),
  appetite/food intake, and medication adherence.

### 1.2 Ulcerative colitis (UC) / _retocolite ulcerativa_ — _formal diagnosis_

A form of IBD limited to the large intestine (colon and rectum), causing
continuous inflammation and ulceration of the innermost lining. Course is
relapsing–remitting (periods of remission that can last weeks to years, then
relapse). Cause unknown; genetics, abnormal immune reactions, microbiome, and
environment are implicated.
Source: [NIDDK — Symptoms & Causes of Ulcerative Colitis](https://www.niddk.nih.gov/health-information/digestive-diseases/ulcerative-colitis/symptoms-causes).

- **Typical symptoms:** diarrhea; rectal bleeding / blood in stool; abdominal
  cramping and pain; mucus or pus in stool; tenesmus (constant urge to pass
  stool even when the bowel is empty); urgency. Severity scales with number of
  daily bowel movements (mild: <4/day; severe: >6/day with blood; fulminant:
  > 10 bloody movements/day). More severe/extensive disease adds fatigue, fever,
  > nausea/vomiting, weight loss.
  > Source: [NIDDK — Ulcerative Colitis Symptoms & Causes](https://www.niddk.nih.gov/health-information/digestive-diseases/ulcerative-colitis/symptoms-causes).
- **What a patient tracks day-to-day:** bowel-movement count per day, rectal
  bleeding (presence/amount), urgency and tenesmus, mucus/pus, abdominal pain,
  flare vs remission, fatigue, fever, weight, medication adherence.

> **Portuguese term note:** _retocolite ulcerativa_ (also _retocolite
> ulcerativa inespecífica_, RCUI) is the Brazilian Portuguese name for
> ulcerative colitis. Treat as the same condition for the data model.

### 1.3 Irritable bowel syndrome (IBS) / _síndrome do intestino irritável (SII)_ — _formal diagnosis (symptom-based)_

A disorder of gut–brain interaction (DGBI, formerly "functional GI disorder").
No structural damage; diagnosis is symptom-based (pattern over time) and by
ruling out other conditions. Estimated to affect ~10–15% of US adults. Does not
damage the digestive tract, does not increase cancer risk, and does not shorten
life expectancy.
Sources: [NIDDK — IBS Symptoms & Causes](https://www.niddk.nih.gov/health-information/digestive-diseases/irritable-bowel-syndrome/symptoms-causes);
[ACG — Irritable Bowel Syndrome](https://gi.org/topics/irritable-bowel-syndrome/).

- **Typical symptoms:** abdominal pain often related to bowel movements; altered
  bowel habits — diarrhea, constipation, or both; bloating; sensation of
  incomplete evacuation; whitish mucus in stool. Symptoms often worsen with the
  menstrual cycle.
  Source: [NIDDK — IBS Symptoms & Causes](https://www.niddk.nih.gov/health-information/digestive-diseases/irritable-bowel-syndrome/symptoms-causes).
- **Subtypes (by predominant stool form, via Bristol scale):** IBS-C
  (constipation-predominant), IBS-D (diarrhea-predominant), IBS-M (mixed). The
  Bristol scale directly drives subtyping, which is why in-app stool-form
  tracking matters.
  Source: [ACG — IBS](https://gi.org/topics/irritable-bowel-syndrome/).
- **What a patient tracks day-to-day:** stool form (Bristol) and frequency,
  abdominal pain severity and relation to bowel movements, bloating, urgency,
  trigger foods (FODMAP challenges), stress level, and symptom response to diet.

### 1.4 Intestinal dysbiosis / _disbiose_ — _contested / imprecise term, not a formal diagnosis_

Broadly, an imbalance in the composition or function of the gut microbiome
(bacteria, viruses, fungi). It is **not** a standalone clinical diagnosis with
agreed diagnostic criteria. A 2024 BMJ _Gut_ review explicitly flags the term as
problematic: it links microbial imbalance to many chronic illnesses "without
precision or definition."
Sources: [BMJ Gut — "What defines a healthy gut microbiome?" (2024)](https://gut.bmj.com/content/gutjnl/73/11/1893.full.pdf);
[Carías Domínguez et al., scoping review on intestinal dysbiosis (PMC11832579)](https://pmc.ncbi.nlm.nih.gov/articles/PMC11832579/).
Context for IBD/IBS: studies find microbiome differences between people with and
without IBD, but the causal relationship is still under study.
Source: [NIDDK — Crohn's Symptoms & Causes, "Microbiome"](https://www.niddk.nih.gov/health-information/digestive-diseases/crohns-disease/symptoms-causes).

- **Status for the app:** treat as an educational/contextual concept, not a
  diagnosis the app validates or tracks as a condition. Avoid implying the app
  can detect or quantify dysbiosis.

### 1.5 Small intestinal bacterial overgrowth (SIBO) — _recognized clinical syndrome_

A clinical syndrome in which GI symptoms are caused by an imbalance (excess
and/or wrong type) of bacteria in the small intestine. Risk factors include
structural problems (post-surgical narrowing, bowel loop twisting, diverticula),
slowed intestinal motility (e.g. opioids, obstruction), reduced stomach acid
(H. pylori, gastric surgery, acid-reducing immune conditions), impaired
absorption, altered immunity, antibiotic use, and conditions like diabetes and
thyroid disease.
Source: [ACG — Small Intestinal Bacterial Overgrowth (SIBO)](https://gi.org/topics/small-intestinal-bacterial-overgrowth/).

- **Typical symptoms:** abdominal pain; bloating; altered bowel habit (diarrhea
  or constipation); excess gas; fatigue; nausea.
  Source: [ACG — SIBO](https://gi.org/topics/small-intestinal-bacterial-overgrowth/).
- **Diagnosis:** GI symptoms plus evidence of excess small-intestine bacteria,
  most commonly measured indirectly by a hydrogen breath test (ingest a sugar;
  breath hydrogen measured over ~3 hours; a level above a cutoff suggests excess
  bacteria). The ACG Clinical Guideline defines a positive SIBO breath test as a
  rise in hydrogen ≥20 ppm from baseline within 90 minutes.
  Sources: [ACG — SIBO](https://gi.org/topics/small-intestinal-bacterial-overgrowth/);
  [Pimentel et al., ACG Clinical Guideline: SIBO, Am J Gastroenterol 2020;115(2):165–178 (PMID 32023228)](https://pubmed.ncbi.nlm.nih.gov/32023228/).
- **What a patient tracks:** bloating, gas, abdominal pain, stool form/habit,
  symptom timing relative to meals, and response to treatment (SIBO can recur
  after antibiotics).

### 1.6 Intestinal methanogen overgrowth (IMO) — _newer term, replacing "methane-predominant SIBO"_

Overgrowth of methane-producing organisms. Key point for accuracy: methanogens
are **not bacteria** — they belong to the domain _Archaea_ — which is why the
term shifted from "methane-positive SIBO" to **intestinal methanogen
overgrowth**. The organisms can overgrow in both the small intestine and colon.
The key methanogen is _Methanobrevibacter smithii_. The most common associated
symptom is **constipation**.
Source: [ACG Clinical Guideline: SIBO summary slide, Emory GastroHep (based on Pimentel et al. 2020, PMID 32023228)](https://med.emory.edu/departments/medicine/_documents/veeramachaneni-acg-clinical-guideline--sibo.pdf).

- **Diagnosis:** methane-based breath testing (glucose or lactulose). The ACG
  guideline defines IMO as a breath methane level ≥10 ppm at any point.
  Sources: [ACG SIBO Guideline Summary — GuidelineCentral](https://www.guidelinecentral.com/guideline/13328/);
  [Am J Gastroenterol abstract noting ACG CH4 ≥10 ppm threshold](https://journals.lww.com/ajg/fulltext/10.14309/01.ajg.0000774644.45002.dd~s542commercial-breath-testing-underestimates-intestinal).
- **Status for the app:** recognized in current guidelines but relatively new
  terminology; present carefully and tie to clinical testing, not self-diagnosis.

### 1.7 Small intestinal fungal overgrowth (SIFO) — _emerging / contested, limited evidence_

Overgrowth of fungal organisms (commonly _Candida_ species such as _C.
albicans_) in the small intestine. Clinical features are nonspecific and overlap
heavily with SIBO (abdominal pain, bloating, gas, diarrhea), making the two hard
to tell apart. Diagnosis is challenging; the more definitive approach is fungal
culture of a small-intestinal aspirate, considered especially in patients with
typical symptoms that do not improve after antibiotics. Management centers on
antifungal agents (e.g. fluconazole). Much of the literature is case reports and
reviews rather than large trials, so treat SIFO as emerging/contested.
Sources: [Soliman et al., "Small Intestinal Bacterial and Fungal Overgrowth," Nutrients 2025;17(8):1365 (PMID 40284229)](https://pubmed.ncbi.nlm.nih.gov/40284229/);
[AMBOSS — Small intestinal fungal overgrowth](https://www.amboss.com/us/knowledge/small-intestinal-fungal-overgrowth).

- **Status for the app:** emerging concept; avoid presenting SIFO as an
  established diagnosis. Educational mention only, with a clear "see a doctor"
  framing.

### Condition status summary (for the data model)

| Condition          | App label (en)                        | PT label                              | Diagnostic status                             |
| ------------------ | ------------------------------------- | ------------------------------------- | --------------------------------------------- |
| Crohn's disease    | Crohn's disease                       | Doença de Crohn                       | Formal diagnosis (IBD)                        |
| Ulcerative colitis | Ulcerative colitis                    | Retocolite ulcerativa                 | Formal diagnosis (IBD)                        |
| IBS                | Irritable bowel syndrome              | Síndrome do intestino irritável (SII) | Formal diagnosis (symptom-based, DGBI)        |
| SIBO               | Small intestinal bacterial overgrowth | —                                     | Recognized clinical syndrome                  |
| IMO                | Intestinal methanogen overgrowth      | —                                     | Recognized but newer term                     |
| SIFO               | Small intestinal fungal overgrowth    | —                                     | Emerging / contested                          |
| Dysbiosis          | Intestinal dysbiosis                  | Disbiose                              | Contested / imprecise, not a formal diagnosis |

---

## 2. Bristol Stool Scale (shown in-app)

A clinical tool classifying stool into seven types, from hard lumps to liquid.
Originally developed by Lewis and Heaton at the Bristol Royal Infirmary and
published in 1997; stool form correlates with intestinal transit time (Type 1
has spent longest in the colon; Type 7 passed quickest).
Original source: Heaton KW & Lewis SJ, 1997, "Stool form scale as a useful guide
to intestinal transit time," _Scandinavian Journal of Gastroenterology_
32(9):920–924.
Reproduced via: [Continence Health Australia — Bristol Stool Chart](https://www.continence.org.au/bristol-stool-chart);
type descriptions via [Bladder & Bowel UK — Bristol Stool Chart](https://www.bladderandbowel.org/bowel/bowel-resources/bristol-stool-chart/).

| Type | Description                                     | Indicates                            |
| ---- | ----------------------------------------------- | ------------------------------------ |
| 1    | Separate hard lumps, like nuts (hard to pass)   | Constipation (slowest transit)       |
| 2    | Sausage-shaped but lumpy                        | Mild constipation                    |
| 3    | Like a sausage but with cracks on the surface   | Normal / healthy                     |
| 4    | Like a sausage or snake, smooth and soft        | Normal / healthy (ideal)             |
| 5    | Soft blobs with clear-cut edges (passed easily) | Tending toward loose / lacking fiber |
| 6    | Fluffy pieces with ragged edges, a mushy stool  | Diarrhea / urgency                   |
| 7    | Watery, no solid pieces, entirely liquid        | Diarrhea (fastest transit)           |

**Clinical grouping for the UI:**

- Types 1–2 → constipation.
- Types 3–4 → healthy, easy to pass (ideal).
- Types 5–7 → tending to diarrhea / urgency.

Source: [Continence Health Australia — Bristol Stool Chart](https://www.continence.org.au/bristol-stool-chart).

> UX note: this 7-type scale is the natural input for a daily stool-form log and
> directly feeds IBS subtyping (IBS-C / IBS-D / IBS-M, see §1.3).

---

## 3. The low-FODMAP diet (educational section)

Primary authority throughout this section: **Monash University**, which did the
original FODMAP research and maintains the measured food database.

### 3.1 What FODMAP stands for

**F**ermentable **O**ligosaccharides, **D**isaccharides, **M**onosaccharides
**a**nd **P**olyols — a group of short-chain carbohydrates (sugars) that are
poorly absorbed in the small intestine. They move slowly and draw in water, then
are fermented by gut bacteria in the large intestine, producing gas. In people
with IBS (sensitive gut and/or altered motility), the extra water and gas
stretch the intestinal wall and trigger pain, bloating, distension, and altered
bowel habit. This happens in everyone — the difference in IBS is the exaggerated
response.
Source: [Monash FODMAP — About FODMAPs and IBS](https://www.monashfodmap.com/about-fodmap-and-ibs/).

### 3.2 The categories

| Category         | FODMAP(s)                                 | Found in (examples)                           |
| ---------------- | ----------------------------------------- | --------------------------------------------- |
| Oligosaccharides | Fructans & GOS (galacto-oligosaccharides) | Wheat, rye, onion, garlic, legumes/pulses     |
| Disaccharides    | Lactose                                   | Milk, soft cheeses, yogurt                    |
| Monosaccharides  | Excess fructose                           | Honey, apples, high-fructose corn syrup       |
| Polyols          | Sorbitol, mannitol                        | Some fruits/vegetables, artificial sweeteners |

Source: [Monash FODMAP — About FODMAPs and IBS](https://www.monashfodmap.com/about-fodmap-and-ibs/).

### 3.3 The three phases

Monash describes a **3-step** diet (not a permanent restriction). It is for
people with a **medical diagnosis of IBS** and should be done under a dietitian
with FODMAP/IBS expertise.
Source: [Monash FODMAP — Starting the Low FODMAP Diet](https://www.monashfodmap.com/ibs-central/i-have-ibs/starting-the-low-fodmap-diet/).

1. **Step 1 — Elimination (low-FODMAP swap):** swap high-FODMAP foods for
   low-FODMAP alternatives for **2–6 weeks**. If symptoms improve, move to Step 2. If not, FODMAPs may not be the trigger and other therapies should be
   considered. Benefits (less pain, bloating, distension; better bowel habit;
   better quality of life) usually appear within 2–6 weeks. Monash research:
   symptoms improve in about 3 of 4 people with IBS; it does not cure IBS, and
   1 in 4 do not improve.
2. **Step 2 — Reintroduction (FODMAP challenges):** continue the low-FODMAP base
   while doing structured "challenges" — eat a food rich in a single FODMAP
   group daily for 3 days and record tolerance and symptoms. Identifies which
   FODMAPs trigger symptoms and which are tolerated.
3. **Step 3 — Personalization:** relax restrictions as much as possible, expand
   food variety, and build a long-term personalized diet that restricts only
   poorly tolerated foods/FODMAPs to the level needed for relief. Re-challenge
   over time, since tolerance can change.

Sources: [Monash FODMAP — Starting the Low FODMAP Diet](https://www.monashfodmap.com/ibs-central/i-have-ibs/starting-the-low-fodmap-diet/);
[Monash FODMAP — About FODMAPs and IBS](https://www.monashfodmap.com/about-fodmap-and-ibs/).

### 3.4 Practical reference food lists (DATED SNAPSHOT — verify before shipping)

> **Versioning warning.** The lists below reflect Monash's published examples at
> the time of this research. Monash continually re-tests foods and adjusts
> low/moderate/high ratings and serving-size thresholds. A food's rating also
> depends on **serving size** (small portions of some high-FODMAP foods can be
> low). Do not treat these as absolute. Store each food with: source =
> "Monash University," a captured date, and a version field; re-verify against
> the current Monash FODMAP app/website before release and on a schedule.
> Source basis: [Monash FODMAP — About FODMAPs and IBS](https://www.monashfodmap.com/about-fodmap-and-ibs/).

**Low FODMAP (generally safe, at typical serves)**

Vegetables: aubergine/eggplant, green beans, bok choy, carrot, cucumber,
lettuce, potato, zucchini, green capsicum (bell pepper). Fruits: cantaloupe,
green kiwi fruit, mandarin, orange, pineapple. Dairy & alternatives: almond
milk, brie/camembert, feta, hard cheeses, lactose-free milk, soy milk (from soy
protein). Protein: eggs, firm tofu, tempeh, plain cooked meats/poultry/seafood.
Breads & cereals: corn flakes, oats, quinoa flakes, quinoa/rice/corn pasta,
plain rice cakes, sourdough spelt bread, wheat/rye/barley-free breads. Sugars &
sweeteners: table sugar, maple syrup, rice malt syrup, dark chocolate. Nuts &
seeds: macadamias, peanuts, pumpkin seeds (pepitas), walnuts.

**High FODMAP (limit/avoid, at typical serves)**

Vegetables: artichoke, asparagus, cauliflower, garlic, green peas, mushrooms,
onion, sugar snap peas. Fruits: apples, apple juice, cherries, dried fruit,
mango, nectarines, peaches, pears, plums, watermelon. Dairy & alternatives:
cow's milk, custard, evaporated milk, ice cream, soy milk (from whole soybeans),
sweetened condensed milk, yogurt. Protein: most legumes/pulses, some marinated
meats, some processed meats. Breads & cereals: wheat/rye/barley-based breads,
breakfast cereals, biscuits and snack products. Sugars & sweeteners: honey,
high-fructose corn syrup, sugar-free confectionery (polyols). Nuts: cashews,
pistachios.

Source for both lists: [Monash FODMAP — About FODMAPs and IBS (high-FODMAP foods and low-FODMAP alternatives table)](https://www.monashfodmap.com/about-fodmap-and-ibs/).

---

## 4. Symptom vocabulary and medication classes (to seed dropdowns)

### 4.1 Common symptoms patients track

Drawn from the condition sources above (NIDDK IBD/IBS, ACG, Monash). Suggested
predefined options:

- Abdominal pain / cramping
- Bloating
- Abdominal distension
- Excess gas / flatulence
- Diarrhea (loose stools)
- Constipation (hard stools / straining)
- Urgency
- Tenesmus (constant urge, empty bowel)
- Incomplete evacuation
- Blood in stool / rectal bleeding
- Mucus in stool
- Nausea
- Vomiting
- Loss of appetite
- Fatigue / tiredness
- Fever
- Weight loss
- Joint pain
- Eye redness / pain
- Skin changes (red tender bumps)

Sources: [NIDDK — Crohn's](https://www.niddk.nih.gov/health-information/digestive-diseases/crohns-disease/symptoms-causes);
[NIDDK — Ulcerative Colitis](https://www.niddk.nih.gov/health-information/digestive-diseases/ulcerative-colitis/symptoms-causes);
[NIDDK — IBS](https://www.niddk.nih.gov/health-information/digestive-diseases/irritable-bowel-syndrome/symptoms-causes);
[ACG — IBS](https://gi.org/topics/irritable-bowel-syndrome/);
[ACG — SIBO](https://gi.org/topics/small-intestinal-bacterial-overgrowth/).

Also useful as structured daily fields (not symptoms but closely tracked): stool
form (Bristol 1–7), bowel-movement count, stress level, flare vs remission.

### 4.2 Common medication classes (IBS and IBD)

**IBS medications** (grouped by target; from ACG patient material). These are
_classes/examples_, not dosing guidance:

- Antispasmodics (for pain/cramping) — e.g. hyoscyamine, dicyclomine (Bentyl)
- Peppermint oil
- Herbal (Iberogast)
- For IBS-C (constipation): lubiprostone, linaclotide, plecanatide, tegaserod,
  tenapanor
- For IBS-D (diarrhea): loperamide, rifaximin (antibiotic), alosetron,
  eluxadoline
- Neuromodulators (calm gut–brain signaling, low doses): amitriptyline,
  nortriptyline, imipramine, desipramine, duloxetine, venlafaxine
- Fiber/supplements: soluble fiber, psyllium
- Non-drug: cognitive behavioral therapy (CBT), gut-directed hypnotherapy

Source: [ACG — Irritable Bowel Syndrome (treatment options)](https://gi.org/topics/irritable-bowel-syndrome/).

**SIBO / IMO:** typically a short course of antibiotics to rebalance bacteria;
recurrence is common and may need repeat treatment; underlying causes are also
addressed. IMO (methane) treatment targets methanogens to reduce methane and
improve constipation.
Sources: [ACG — SIBO](https://gi.org/topics/small-intestinal-bacterial-overgrowth/);
[ACG SIBO Guideline slide, Emory](https://med.emory.edu/departments/medicine/_documents/veeramachaneni-acg-clinical-guideline--sibo.pdf).

**SIFO:** antifungal agents (e.g. fluconazole).
Source: [AMBOSS — SIFO](https://www.amboss.com/us/knowledge/small-intestinal-fungal-overgrowth).

**IBD (Crohn's / UC) drug classes** — note: NIDDK's symptom/cause pages (cited
above) do not enumerate drug classes; the broad IBD medication classes
(aminosalicylates/5-ASA, corticosteroids, immunomodulators, biologics,
antibiotics) are standard clinical categories but are **not sourced from the
primary pages fetched here**. Before seeding IBD medication dropdowns, source
these explicitly from a society guideline (e.g. ACG or AGA IBD guidelines) and
cite it. Flagged as a gap, not asserted.

> **Important:** medication lists are for structured logging of what a patient
> already takes. The app must not recommend, suggest, or adjust medications.

---

## 5. Quick reference: what to track per condition

| Condition          | Priority daily tracking fields                                                                                        |
| ------------------ | --------------------------------------------------------------------------------------------------------------------- |
| Crohn's            | Bristol form, BM count, blood in stool, pain, weight, fatigue, fever, extra-intestinal (eyes/joints/skin), meds taken |
| Ulcerative colitis | BM count/day, rectal bleeding, urgency, tenesmus, mucus/pus, pain, flare/remission, meds taken                        |
| IBS                | Bristol form, BM frequency, pain (and relation to BM), bloating, urgency, trigger foods / FODMAP challenge, stress    |
| SIBO               | Bloating, gas, pain, Bristol form/habit, timing vs meals, treatment response                                          |
| IMO                | Constipation severity, bloating, gas, Bristol form, treatment response                                                |
| SIFO               | Bloating, gas, pain, diarrhea, response to antifungal (clinician-directed)                                            |
| Dysbiosis          | (educational only — not a tracked condition)                                                                          |

---

## 6. Safety, disclaimers, and red flags (must-have before any release)

### 6.1 Not medical advice

The app is a journaling/tracking tool and must not diagnose, treat, or give
medical advice. Monash is explicit that a FODMAP diet is only for people with a
**medical diagnosis of IBS**, that patients should **not self-diagnose**, and
that conditions with IBS-like symptoms (coeliac disease, IBD, endometriosis,
bowel cancer) must be ruled out by a doctor first.
Source: [Monash FODMAP — About FODMAPs and IBS ("Who should follow a FODMAP diet?")](https://www.monashfodmap.com/about-fodmap-and-ibs/).

### 6.2 FODMAP requires a dietitian

Monash states a FODMAP diet should be followed **under the guidance of a
dietitian** with specialist skills in IBS and FODMAPs (Monash FODMAP Trained
Dietitians). The diet is restrictive and nutritionally risky if done
unsupervised. The app's FODMAP content should be framed as education, point
users to a qualified dietitian, and never function as a prescriptive meal plan.
Source: [Monash FODMAP — Starting the Low FODMAP Diet ("Where to get help")](https://www.monashfodmap.com/ibs-central/i-have-ibs/starting-the-low-fodmap-diet/).

### 6.3 Red-flag symptoms warranting a doctor

Warning signs that should prompt the app to direct the user to a clinician
(these are "alarm features" that argue against a simple IBS picture and can
signal serious disease):

- Rectal bleeding / blood in stool
- Unexplained weight loss
- Low iron levels / anemia
- New GI symptoms starting later in life
- Family history of colorectal cancer
- (UC-specific severity) very frequent bloody bowel movements (e.g. >6–10/day)
- Persistent diarrhea not resolving (e.g. Bristol 6–7 lasting beyond ~2 weeks)

Sources: [ACG — IBS (warning signs / when further testing is needed)](https://gi.org/topics/irritable-bowel-syndrome/);
[NIDDK — Ulcerative Colitis (severity)](https://www.niddk.nih.gov/health-information/digestive-diseases/ulcerative-colitis/symptoms-causes);
[Bladder & Bowel UK — Bristol Stool Chart (diarrhea >2 weeks → seek advice)](https://www.bladderandbowel.org/bowel/bowel-resources/bristol-stool-chart/).

### 6.4 Suggested standing disclaimer (draft for review)

> This app helps you record symptoms, food, and bowel habits to share with your
> healthcare team. It does not diagnose conditions or provide medical advice.
> Educational content (including FODMAP information) is general and is not a
> substitute for a doctor or a qualified dietitian. If you have warning signs
> such as blood in your stool, unexplained weight loss, or symptoms that are new
> or worsening, contact a healthcare professional.

(Draft only — have a clinician/dietitian and legal review finalize before use.)

---

## Source list (authorities used)

- **NIDDK (US National Institute of Diabetes and Digestive and Kidney Diseases, part of NIH)** — Crohn's, ulcerative colitis, IBS symptom/cause pages.
- **Monash University FODMAP** — FODMAP definition, categories, 3-step diet, food lists, dietitian guidance (primary FODMAP authority).
- **American College of Gastroenterology (ACG, gi.org)** — IBS and SIBO patient topics; ACG Clinical Guideline references.
- **ACG Clinical Guideline: SIBO** — Pimentel et al., _Am J Gastroenterol_ 2020;115(2):165–178 (PMID 32023228) — SIBO/IMO definitions and thresholds.
- **Continence Health Australia** and **Bladder & Bowel UK** — Bristol Stool Chart type descriptions and clinical groupings.
- **Heaton KW & Lewis SJ 1997**, _Scand J Gastroenterol_ 32(9):920–924 — original Bristol stool form scale.
- **BMJ _Gut_ (2024)** — critique of "dysbiosis" as imprecise.
- **Soliman et al., _Nutrients_ 2025;17(8):1365 (PMID 40284229)** and **AMBOSS** — SIFO overview (emerging/contested).

_Captured during research session; FODMAP food data in §3.4 is a dated snapshot — re-verify against the current Monash source before shipping (see §3.4 warning)._
