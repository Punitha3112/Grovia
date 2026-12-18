export const SUGGESTED_QUESTIONS = [
  {
    id: 'weekly-groceries',
    title: 'Weekly Essentials',
    subtitle: 'Balanced produce, grains & daily staples',
    prompt: 'Suggest groceries for this week.',
  },
  {
    id: 'budget-1000',
    title: 'Budget Planner',
    subtitle: 'Smart everyday basket with price estimates',
    prompt: 'Create a grocery list under ₹1000.',
  },
  {
    id: 'biryani-ingredients',
    title: 'Recipe Ingredients',
    subtitle: 'Whole spices, rice, herbs & protein',
    prompt: 'What ingredients do I need for biryani?',
  },
  {
    id: 'healthy-breakfast',
    title: 'Morning Nutrition',
    subtitle: 'Quick, wholesome breakfast ideas',
    prompt: 'Suggest healthy breakfast options.',
  },
]

export function getSampleResponse(userMessage) {
  const normalized = userMessage.trim().toLowerCase()

  if (
    normalized.includes('this week') ||
    normalized.includes('weekly') ||
    normalized.includes('suggest groceries')
  ) {
    return [
      'Here is a balanced grocery list for the week across fresh produce, pantry staples, and dairy:',
      '',
      '**Fresh Produce**',
      '- Spinach or palak (1 bunch)',
      '- Tomatoes (1 kg) & onions (1.5 kg)',
      '- Bell peppers (2) & cucumbers (3)',
      '- Bananas (6) & seasonal apples or oranges (4)',
      '',
      '**Grains & Pantry Staples**',
      '- Whole wheat atta (2 kg) or brown rice (1 kg)',
      '- Toor dal & moong dal (500 g each)',
      '- Rolled oats (500 g)',
      '- Cold-pressed cooking oil (1 L)',
      '',
      '**Dairy & Protein**',
      '- Milk (2 L) & plain curd (400 g)',
      '- Paneer (200 g) or eggs (12 pack)',
      '- Roasted peanuts or almonds (200 g)',
      '',
      'Would you like me to adjust this list for a vegetarian, vegan, or family-sized meal plan?',
    ].join('\n')
  }

  if (normalized.includes('1000') || normalized.includes('budget') || normalized.includes('₹')) {
    return [
      'Here is a practical weekly grocery list designed to stay comfortably under **₹1000**:',
      '',
      '**Staples & Grains (~₹410)**',
      '- Whole wheat atta (2 kg) — ₹110',
      '- Basmati or sona masoori rice (1 kg) — ₹95',
      '- Toor dal (500 g) — ₹85',
      '- Moong dal (500 g) — ₹75',
      '- Poha (500 g) — ₹45',
      '',
      '**Fresh Vegetables & Fruits (~₹320)**',
      '- Onions (1 kg) — ₹45',
      '- Tomatoes (1 kg) — ₹50',
      '- Potatoes (1 kg) — ₹40',
      '- Spinach & coriander (1 bunch each) — ₹35',
      '- Carrots (500 g) & green beans (250 g) — ₹70',
      '- Bananas (6) — ₹80',
      '',
      '**Dairy & Essentials (~₹235)**',
      '- Milk (2 L) — ₹130',
      '- Curd (400 g) — ₹45',
      '- Eggs (6 pack) or seasonal paneer (150 g) — ₹60',
      '',
      '**Estimated Total: ₹965** (leaves ~₹35 buffer for local price variations).',
    ].join('\n')
  }

  if (normalized.includes('biryani')) {
    return [
      'Here are the essential ingredients for a fragrant **Classic Biryani** (serves 4):',
      '',
      '**Rice & Base**',
      '- Aged long-grain basmati rice (500 g)',
      '- Ghee (3 tbsp) & cooking oil (2 tbsp)',
      '- Thinly sliced onions (3 large, for birista/fried onions)',
      '- Tomatoes (2 medium, finely chopped)',
      '',
      '**Whole Spices (Khada Masala)**',
      '- Bay leaves (2), green cardamom (4), cloves (4)',
      '- Cinnamon stick (1 inch), star anise (1), shahi jeera (1 tsp)',
      '',
      '**Marinade & Aromatics**',
      '- Thick curd / yogurt (1 cup)',
      '- Ginger-garlic paste (2 tbsp)',
      '- Fresh mint leaves & coriander leaves (1/2 cup each)',
      '- Green chillies (2–3), turmeric (1/2 tsp), red chilli powder (1 tsp)',
      '- Biryani masala (1.5 tbsp) & saffron strands soaked in warm milk (2 tbsp)',
      '',
      '**Protein or Vegetables (Choose One)**',
      '- Chicken (600 g, bone-in) OR Paneer & mixed vegetables (carrots, beans, peas, cauliflower — 500 g)',
    ].join('\n')
  }

  if (normalized.includes('breakfast') || normalized.includes('healthy')) {
    return [
      'Here are **5 quick, healthy breakfast options** along with the key groceries needed:',
      '',
      '**1. Vegetable Oats Upma**',
      '- Rolled oats, carrots, green peas, mustard seeds, curry leaves',
      '',
      '**2. Moong Dal Chilla with Mint Chutney**',
      '- Yellow moong dal, ginger, green chilli, spinach, fresh coriander',
      '',
      '**3. Overnight Chia & Fruit Oats**',
      '- Rolled oats, milk or almond milk, chia seeds, bananas, seasonal berries or apple',
      '',
      '**4. Paneer & Spinach Whole-Wheat Toast**',
      '- Whole-grain bread, crumbled paneer, baby spinach, black pepper',
      '',
      '**5. Poha with Peanuts & Lemon**',
      '- Thick poha, roasted peanuts, onion, turmeric, lemon',
      '',
      'Tell me which 2 or 3 options you prefer, and I can build a combined shopping list.',
    ].join('\n')
  }

  return [
    `Here is a helpful grocery suggestion for **"${userMessage.trim()}"**:`,
    '',
    '**Recommended Staples to Check**',
    '- Fresh seasonal vegetables (spinach, tomatoes, onions, carrots)',
    '- Whole grains & pulses (basmati rice, whole wheat flour, lentils)',
    '- Everyday protein & dairy (milk, curd, paneer, eggs, or chickpeas)',
    '- Fresh fruits & healthy snacks (bananas, apples, roasted nuts)',
    '',
    'This is a sample response in the Grovia UI prototype. Try asking about a budget list under ₹1000, weekly groceries, biryani ingredients, or healthy breakfast ideas.',
  ].join('\n')
}
