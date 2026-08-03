import type { Testimonial, FaqItem, GapItem, VideoContent, ShopInfo, HourEntry, Dish } from './types';

export const VIDEO: VideoContent = {
  youtubeId: 'W962a7KAy0A',
  file: '',
  poster: '',
  kick: 'Watch first',
  title: 'How much protein do you actually need?',
  blurb:
    'A dietitian-led walk through protein requirements — why the number moves with your body weight and training, and where most days fall short.',
  runtime: 'Explainer',
  credit: 'Stand-in clip. Swap in your own kitchen film in the VIDEO block at the top of the script.',
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "I stopped guessing. I know the Shogun Bowl is 34 g and that's most of my lunch protein sorted. The gauge at the bottom is the bit I actually use.",
    name: 'Arun R.',
    subtitle: 'Trains five days a week',
    initials: 'AR',
    stars: 5,
  },
  {
    quote:
      'Office lunch subscription, five days. It arrives in the window, it is not oily, and I have stopped ordering biryani out of boredom at 2pm.',
    name: 'Nazia F.',
    subtitle: 'Lunch plan, weekdays',
    initials: 'NF',
    stars: 5,
  },
  {
    quote:
      'The builder is the best part — I can see exactly where the oil comes from in a sauce, and the bowl draws itself as I add things. Wish there were more veg proteins, but soya and paneer do the job.',
    name: 'Sandeep M.',
    subtitle: 'Builds his own bowls',
    initials: 'SM',
    stars: 4,
  },
];

export const SHOP: ShopInfo = {
  phoneDisplay: '+91 75610 26288',
  phoneDial: '+917561026288',
  whatsapp: '917561026288',
  email: 'hello@proteined.in',
  addressLines: ['Proteined Kitchen &amp; Counter', '[ street address — to be confirmed ]', 'Kerala, India'],
  fssai: 'FSSAI 21226194001780',
  legal: 'FSSAI 21226194001780 · Kerala, India',
};

export const HOURS: HourEntry[] = [
  { label: 'Breakfast · Wed–Mon', time: '8:00 – 10:00' },
  { label: 'Lunch · Wed–Mon', time: '12:00 – 15:00' },
  { label: 'Dinner · Wed–Mon', time: '18:00 – 22:00' },
  { label: 'Tuesday', time: 'Closed', shut: true },
];

export const TICKER: string[] = [
  'Every gram printed on every dish',
  'Added cooking oil measured in millilitres',
  'ICMR-NIN 2020 reference standard',
  'Pause or cancel a plan any day',
  'Veg swaps on every chicken dish · same price',
];

export const FIX_OPTIONS: string[] = [
  'More vegetarian protein', 'Bigger portions', 'Spicier options', 'Less oil',
  'Faster delivery', 'Better packaging', 'More breakfast choices', 'Lower prices',
  'Sauce on the side by default', 'Clearer nutrition info', 'More dine-in seating', 'Late-night hours',
];

export const RATE_ROWS: string[] = ['Food', 'Delivery', 'Value for money', 'This website'];

export const FAQ: FaqItem[] = [
  { q: 'Are these numbers actually accurate?',
    a: 'They are honest planning figures, not laboratory assays. Protein and energy come from the printed menu specification. Carbohydrate, fat, oil and portion weight are calculated from recipe quantities against Indian Food Composition Tables values. A real kitchen varies a few percent portion to portion — no restaurant that tells you otherwise is being straight with you.' },
  { q: 'Why do you print the cooking oil separately?',
    a: 'Because it is the number most likely to surprise you. Oil is about 9 kcal per millilitre and in most kitchens it goes in by feel. Two identical-looking bowls can differ by 150 kcal on oil alone. We weigh it, cap it at 15 ml a meal, and print it.' },
  { q: 'Do I need this much protein, honestly?',
    a: 'If you are sedentary, the ICMR-NIN safe intake of 0.83 g per kg is genuinely enough. The higher numbers matter when you are training hard, eating in a deficit, over about 60, or recovering from something. The calculator raises the figure only when your answers say it should.' },
  { q: 'Is there anything vegetarian beyond paneer?',
    a: 'Yes — tofu, soya chunks, rajma, chickpeas and whey or milk protein are all in the builder with their numbers. Soya chunks in particular do a lot of work: 26 g of protein for 172 kcal. Every chicken dish can be swapped to paneer, tofu or soya at the same price.' },
  { q: 'I have diabetes. Can I eat here?',
    a: 'Generally yes, and the calculator adjusts your carbohydrate share to about 48% of energy if you pick it from the health conditions list. The bowls built on brown rice, rajma, chickpeas and oats are the lower-GI end of the menu, and pairing carbohydrate with protein and fibre is how these recipes are put together anyway. Your doctor or dietitian sets your actual limits — this site does not.' },
  { q: 'What does &ldquo;protein density&rdquo; mean and why should I care?',
    a: 'It is grams of protein per 100 kcal. It tells you what you are getting for the calories you spend. If you are eating in a deficit it is the single most useful number on a menu, because a dense dish leaves more room in your day. Above 8 g/100 kcal is lean; below 4 is mostly carbohydrate or fat.' },
  { q: 'Can I pause a subscription?',
    a: 'Any day, without losing the days you have paid for. Travel, illness, a week where you would rather cook — pause it and pick it up when you are back.' },
  { q: 'Do you handle allergies?',
    a: 'Add them on the Daily Targets page and every dish that contains one gets flagged on the menu, with a one-tap filter to hide them. But that flag is derived from our recipe list, and our kitchen handles wheat, dairy, egg, soy, fish, shellfish, sesame and nuts in a shared space, so cross-contact is possible on anything. Tell us when you order and we will tell you honestly whether we can serve you safely.' },
  { q: 'Does anything I type here get saved?',
    a: 'No. Your details, targets, saved dishes and week plan live in this browser tab only, for this visit. Close the tab and they are gone. A live version would put them behind a login instead.' },
];

export const GAP: GapItem[] = [
  { title: 'Typical urban Indian plate', value: '≈48 g protein a day', pct: 41, colour: 'var(--fat)', rda: 58,
    note: 'Below safe intake for most adults over 58 kg. Energy is met; protein is not.' },
  { title: 'Same day, two Proteined meals in it', value: '≈112 g protein a day', pct: 93, colour: 'var(--pro)', rda: 58,
    note: 'Same calorie ceiling, redistributed. Carbohydrate comes down, protein goes up.' },
  { title: 'Dietary fibre against a 30 g target', value: '≈19 g typical', pct: 63, colour: 'var(--fib)',
    note: 'Refining strips fibre out. Whole grains, legumes and vegetables put it back.' },
  { title: 'Added cooking oil, restaurant meal', value: 'often 25–40 ml', pct: 88, colour: 'var(--oil)',
    note: 'Unmeasured oil is the biggest hidden calorie source when eating out. Ours is capped at 15 ml and printed.' },
];

export const GLOSS: Record<string, { t: string; b: string }> = {
  density: { t: 'Protein density', b: `
    <p>Protein density is <b>grams of protein per 100 kcal</b>. It answers a question the raw protein figure can't: how much protein are you actually buying for the calories you're spending?</p>
    <p style="margin-top:12px">A rice bowl with 35 g of protein and 495 kcal works out at 7.1 g/100 kcal. An oat bowl with 25 g and 415 kcal is 6.0. Both are useful — but eating in a deficit, the denser dish leaves more room in your day.</p>
    <div class="tags" style="margin-top:14px">
      <span class="tag">8+ · Lean</span><span class="tag">6–8 · Balanced</span>
      <span class="tag plain">4–6 · Carb-led</span><span class="tag warn">Under 4 · Energy-led</span>
    </div>
    <p style="margin-top:14px;font-size:13.5px;color:var(--muted)">None of these bands is a verdict on a dish. A breakfast built on slow carbohydrate <em>should</em> sit lower — that's what it's for.</p>` },
  rda: { t: 'What an RDA actually is', b: `
    <p>The Recommended Dietary Allowance is the intake that meets the needs of <b>97–98% of healthy people</b> in a group. It sits deliberately above the average requirement, so it is a safety margin — not a number you must hit exactly.</p>
    <p style="margin-top:12px">This site uses the <b>ICMR-NIN 2020</b> figures, the Indian reference standard. Its protein figure for a healthy adult is <b class="num">0.83 g per kg</b> of body weight per day.</p>
    <p style="margin-top:12px">Two things it isn't: a maximum, and a figure tailored to athletes. Training changes the number, which is why the calculator raises it based on your activity.</p>` },
  bmr: { t: 'Where your energy number comes from', b: `
    <p>Two things decide it. First, what your body spends just staying alive — breathing, thinking, keeping warm. For most people that is around two thirds of the day's total, and we estimate it from your weight, height, age and sex.</p>
    <p style="margin-top:12px">Second, how much you move. A desk day, a day on your feet and a hard training day are genuinely different numbers, so the estimate scales with the activity level you pick.</p>
    <p style="margin-top:12px">The result is checked against the ICMR-NIN reference intake for an Indian adult of your sex and activity, so you can see whether your figure looks ordinary or unusual.</p>
    <p style="margin-top:14px;font-size:13.5px;color:var(--muted)">Any estimate of this kind carries roughly a tenth either side. Treat it as a starting point and adjust against what actually happens over three or four weeks.</p>` },
  protein: { t: 'How much protein do you need?', b: `
    <p>It depends entirely on what you're asking your body to do.</p>
    <div class="tblwrap" style="margin-top:12px"><table class="tbl data" style="min-width:0">
      <thead><tr><th>Situation</th><th>g / kg / day</th></tr></thead>
      <tbody>
        <tr><td>Healthy adult, sedentary (ICMR-NIN)</td><td>0.83</td></tr>
        <tr><td>Active, general fitness</td><td>1.2–1.4</td></tr>
        <tr><td>Training hard, building muscle</td><td>1.6–2.0</td></tr>
        <tr><td>In a deficit, protecting muscle</td><td>1.6–2.2</td></tr>
        <tr><td>Kidney disease — clinician-set</td><td>often 0.6–0.8</td></tr>
      </tbody></table></div>
    <p style="margin-top:14px">Spreading it across the day beats one large hit. Most people do well on roughly 25–40 g a meal.</p>` },
  deficit: { t: 'Deficits and surpluses', b: `
    <p>A deficit of about <b class="num">500 kcal</b> a day tracks to roughly 0.4 kg of fat loss a week. Bigger isn't better: past a point you lose muscle alongside fat and adherence collapses.</p>
    <p style="margin-top:12px">We floor the target at 1,500 kcal for men and 1,200 for women. Below that it becomes genuinely hard to fit enough protein, iron, calcium and B12 into a day, whatever you eat.</p>
    <p style="margin-top:12px">For building muscle a surplus of about <b class="num">300 kcal</b> is enough. Larger surpluses add fat faster than muscle, because muscle can only be built so quickly.</p>` },
  oil: { t: 'Our oil rule', b: `
    <p>Cooking oil carries about <b class="num">9 kcal per millilitre</b> and it is the easiest thing to lose track of in a kitchen — it goes in by feel, not by measure.</p>
    <p style="margin-top:12px">We weigh it per portion and print it. The guideline is <b>15 ml maximum per meal</b>; most dishes land between 5 and 7 ml. The builder turns the oil bar red when a combination crosses the line.</p>
    <p style="margin-top:12px">Where it hides: creamy and emulsified sauces. Toum and aioli are 9–10 ml of oil in a 20 g spoonful. Yoghurt-based sauces are a fraction of that.</p>` },
  allergen: { t: 'Allergen policy', b: `
    <p>Allergen flags are derived automatically from each dish's ingredient list, so they update whenever a recipe changes.</p>
    <p style="margin-top:12px"><b>They are not a substitute for telling us.</b> Our kitchen handles wheat, dairy, egg, soy, fish, shellfish, sesame and nuts in a shared space, so cross-contact is possible on any dish.</p>
    <p style="margin-top:12px">If you have a diagnosed allergy, say so when you order and we'll tell you honestly whether we can serve you safely.</p>` },
  sourcing: { t: 'How we cost and count a dish', b: `
    <p>Every recipe is written as a weight-in-grams specification before it is priced. That spec is what the kitchen cooks to and what this site publishes.</p>
    <ul style="margin:12px 0 0 20px;font-size:14.5px;color:var(--ink-2);line-height:1.85">
      <li>Protein and energy come from the printed menu specification</li>
      <li>Carbohydrate, fat, oil and portion weight are calculated from recipe quantities against Indian Food Composition Tables values</li>
      <li>Cooked weights are used where cooking changes the number — rice, dal, soya</li>
      <li>Sauces are weighed, not ladled</li>
    </ul>
    <p style="margin-top:14px;font-size:13.5px;color:var(--muted)">Real kitchens vary a few percent portion to portion. These are honest planning figures, not laboratory assays.</p>` },
  fibre: { t: 'Fibre', b: `
    <p>Most Indian adults fall short of the <b class="num">30 g</b> a day generally recommended, even on a cereal-heavy diet — refining strips most of it out.</p>
    <p style="margin-top:12px">Fibre slows how fast carbohydrate reaches your bloodstream, feeds gut bacteria, and does more for fullness per calorie than almost anything else. Legumes, whole grains, vegetables and fruit skins are where it lives.</p>` },
};

export const CAT_TINT: Record<string, string> = {
  Burgers: '#F6D3A8', Wraps: '#C2DEB6', Sandos: '#D8CBEC', 'Rice bowls': '#A9C4EC',
  'Noodle bowls': '#F5BEAE', 'Oat bowls': '#E9D7B0', 'French toast': '#F1DCA8',
};

export const REF_DAY = { kcal: 2000, pro: 55, carb: 275, fat: 60, fibre: 30 };

export const ACT_MULT: Record<string, number> = { sed: 1.53, mod: 1.78, hvy: 2.25 };
export const ACT_LABEL: Record<string, string> = { sed: 'Sedentary', mod: 'Moderate', hvy: 'Heavy / active' };
export const GOAL_LABEL: Record<string, string> = { lose: 'Lose fat', maintain: 'Maintain', gain: 'Build muscle' };
export const REF: Record<string, Record<string, number>> = {
  m: { sed: 2110, mod: 2710, hvy: 3470 },
  f: { sed: 1660, mod: 2130, hvy: 2720 },
};

export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
export const MEALSLOTS: [string, string][] = [['breakfast', 'Breakfast'], ['lunch', 'Lunch'], ['dinner', 'Dinner']];

export const MEAL_OPTS = [
  { id: 'breakfast', n: 'Breakfast', d: 'Oat bowls and French toast. Delivered 8:00–10:00.', pm: 189 },
  { id: 'lunch', n: 'Lunch', d: 'Bowls, wraps and sandos. Delivered 12:00–15:00.', pm: 219 },
  { id: 'dinner', n: 'Dinner', d: 'Bowls, wraps and burgers. Delivered 18:00–22:00.', pm: 219 },
];
export const DAY_OPTS = [
  { v: 5, n: '5 days', d: 'Weekdays only' },
  { v: 6, n: '6 days', d: 'Monday to Saturday' },
  { v: 7, n: '7 days', d: 'Every day' },
];
export const DUR_OPTS = [
  { v: 'day', n: 'One day', d: 'Try it once', weeks: 1 / 7, off: 0 },
  { v: 'week', n: 'One week', d: 'A proper trial run', weeks: 1, off: .05 },
  { v: 'month', n: 'One month', d: 'Best value per meal', weeks: 4, off: .15, tag: 'Save 15%' },
];

export const KEY_ROWS: [string, string, string, string][] = [
  ['Protein', 'var(--pro)', 'The number the menu is built around', 'protein'],
  ['Carbohydrate', 'var(--carb)', 'Energy, and the part diabetes care adjusts', 'fibre'],
  ['Fat', 'var(--fat)', 'Useful, but dense — 9 kcal a gram', 'oil'],
  ['Fibre', 'var(--fib)', 'Fullness and gut health per calorie', 'fibre'],
  ['Added oil', 'var(--oil)', 'Measured in millilitres, capped at 15 a meal', 'oil'],
];

export const LAYER_OF: Record<string, string> = { ba: 'base', pr: 'protein', vg: 'veg', sa: 'sauce', to: 'top' };
export const GROUP_TINT: Record<string, string> = {
  Base: 'var(--carb)', Protein: 'var(--pro)', Vegetables: 'var(--fib)', Sauces: 'var(--oil)', 'Fats & toppings': 'var(--fat)',
};

export const computeDerived = (MENU: Dish[]) => {
  const MAXPRO = Math.max(...MENU.map((m) => m.pro));
  const MAXDENS = Math.max(...MENU.map((m) => (m.pro / m.kcal) * 100));
  const MINKCAL = Math.min(...MENU.map((m) => m.kcal));
  const TOP_PRO = MENU.find((m) => m.pro === MAXPRO)!.id;
  const TOP_DENS = MENU.slice().sort((a, b) => b.pro / b.kcal - a.pro / a.kcal)[0].id;
  const TOP_LIGHT = MENU.find((m) => m.kcal === MINKCAL)!.id;
  return { MAXPRO, MAXDENS, MINKCAL, TOP_PRO, TOP_DENS, TOP_LIGHT };
};
