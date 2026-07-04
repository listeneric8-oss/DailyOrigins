export const PRODUCT = {
  id: "off-sugar-250g",
  slug: "off-sugar",
  name: "Off Sugar",
  brand: "Daily Origins",
  tagline: "1:1 Monk Fruit + Erythritol Sweetener",
  price: 350,
  packSize: "250g",
  currency: "INR" as const,
  servingsPerPack: 62.5,
  description:
    "A one-for-one sugar replacement made from monk fruit extract and erythritol — measure it like sugar, spoon it like sugar, bake with it like sugar. Zero calories, zero glycemic impact, none of the crash.",
  ratio: "1:1",
  ingredients: ["Erythritol", "Monk Fruit Extract (Luo Han Guo)"],
  benefits: [
    {
      title: "Zero Glycemic Index",
      detail: "Doesn't spike blood sugar — safe for diabetic and pre-diabetic diets.",
    },
    {
      title: "1:1 Substitution",
      detail: "Same spoon, same cup measurements as sugar. No conversion charts.",
    },
    {
      title: "Zero Calories",
      detail: "Sweetness without the caloric load of table sugar.",
    },
    {
      title: "Just 2 Ingredients",
      detail: "Erythritol and monk fruit extract. Nothing else, nothing artificial.",
    },
  ],
  nutrition: {
    servingSize: "4g (approx. 1 tsp)",
    // Matches the printed pack label (Nutrition Facts, Approx.) exactly.
    facts: [
      { label: "Energy", per100g: "0 kcal", perServing: "0 kcal" },
      { label: "Protein", per100g: "0 g", perServing: "0 g" },
      { label: "Carbohydrate", per100g: "0 g", perServing: "0 g" },
      { label: "Total Sugars", per100g: "0 g", perServing: "0 g" },
      { label: "Erythritol", per100g: "3.98 g", perServing: "0 g" },
      { label: "Fat", per100g: "0 g", perServing: "0 g" },
    ],
  },
  comparison: [
    { label: "Calories per serving (4g)", sugar: "16 kcal", offSugar: "0 kcal" },
    { label: "Glycemic Index", sugar: "65", offSugar: "0" },
    { label: "Blood Sugar Spike", sugar: "High", offSugar: "None" },
    { label: "Aftertaste", sugar: "—", offSugar: "Clean, no bitterness" },
    { label: "Kitchen Use", sugar: "1:1", offSugar: "1:1 — same measurements" },
  ],
  usage: [
    "Tea, coffee & milk — stir in exactly as you would sugar.",
    "Baking — swap cup for cup in cakes, cookies and Indian sweets.",
    "Fruit & dahi — sprinkle over cut fruit, curd or cereal.",
    "Traditional recipes — halwa, kheer and sherbet, without the sugar load.",
  ],
  origin:
    "Monk fruit (Luo Han Guo) has been cultivated in the Guangxi hills of southern China for over 800 years, first prized by Buddhist monks as a natural sweetener and remedy. Daily Origins sources the extract and pairs it with fermented erythritol to bring that centuries-old ingredient into the modern Indian kitchen.",
} as const;

export type Product = typeof PRODUCT;

export function formatINR(amount: number) {
  // Intl's `style: "currency"` inserts a space (or not) between the symbol and
  // the number depending on the ICU data version — Node and browsers disagree,
  // which causes SSR hydration mismatches. Format the number only and prefix
  // the symbol ourselves to keep server and client output identical.
  return `₹${new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(amount)}`;
}
