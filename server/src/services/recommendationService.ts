export interface QuizInput {
  occasion: string;
  fragranceStyle: string;
  intensity: string;
  shoppingFor: string;
  budget: string;
}

export interface ProductLike {
  _id: string;
  name: string;
  slug: string;
  shortDescription: string;
  primaryImage: string;
  verificationStatus?: string;
  fragranceFamily?: string;
  occasion?: string[];
  intensity?: string;
  variants?: Array<{ pricePaise: number | null; isAvailable: boolean; stock?: number; verificationStatus?: string }>;
  isPublished?: boolean;
  isArchived?: boolean;
}

export interface RecommendationMatch {
  product: ProductLike;
  score: number;
  reasons: string[];
}

export interface RecommendationResult {
  hasVerifiedMatches: boolean;
  matches: RecommendationMatch[];
  summary: string;
  consultationRecommended: boolean;
}

const WEIGHTS = {
  fragranceFamily: 0.35,
  occasion: 0.25,
  intensity: 0.2,
  budget: 0.15,
  other: 0.05,
};

function matchesBudget(product: ProductLike, budget: string): boolean | null {
  const prices = (product.variants || [])
    .filter((v) => v.isAvailable && v.stock !== 0 && v.verificationStatus === 'verified' && typeof v.pricePaise === 'number' && v.pricePaise > 0)
    .map((v) => (v.pricePaise as number) / 100);

  if (prices.length === 0 || budget === 'Flexible') return null;


  if (budget === 'Under ₹500') return prices.some(p=>p<500);
  if (budget === '₹500–₹1,000') return prices.some(p=>p>=500 && p<=1000);
  if (budget === '₹1,000–₹2,000') return prices.some(p=>p>1000 && p<=2000);
  if (budget === 'Above ₹2,000') return prices.some(p=>p>2000);
  return null;
}

/**
 * Deterministic recommendation engine using verified product metadata only.
 * Ignores unavailable attributes and normalises remaining weights.
 * Never recommends a product based on missing evidence.
 */
export function computeFragranceRecommendations(
  products: ProductLike[],
  input: QuizInput
): RecommendationResult {
  const active = products.filter((p) => p.isPublished !== false && !p.isArchived &&
    p.verificationStatus === 'verified' && p.variants?.some(v=>v.isAvailable && v.stock!==0 && v.verificationStatus==='verified'));
  const scored: RecommendationMatch[] = [];

  for (const product of active) {
    let availableWeight = 0;
    let earnedScore = 0;
    const reasons: string[] = [];

    // 1. Fragrance family (35%)
    if (product.fragranceFamily && input.fragranceStyle && input.fragranceStyle !== 'Unsure') {
      availableWeight += WEIGHTS.fragranceFamily;
      if (product.fragranceFamily.toLowerCase().includes(input.fragranceStyle.toLowerCase())) {
        earnedScore += WEIGHTS.fragranceFamily;
        reasons.push(`Matches your ${input.fragranceStyle} preference`);
      }
    }

    // 2. Occasion (25%)
    if (product.occasion && product.occasion.length > 0 && input.occasion) {
      availableWeight += WEIGHTS.occasion;
      if (product.occasion.some((o) => o.toLowerCase() === input.occasion.toLowerCase())) {
        earnedScore += WEIGHTS.occasion;
        reasons.push(`Suited for ${input.occasion}`);
      }
    }

    // 3. Intensity (20%)
    if (product.intensity && input.intensity && input.intensity !== 'Unsure') {
      availableWeight += WEIGHTS.intensity;
      if (product.intensity.toLowerCase() === input.intensity.toLowerCase()) {
        earnedScore += WEIGHTS.intensity;
        reasons.push(`${product.intensity} intensity profile`);
      }
    }

    // 4. Budget (15%)
    const budgetOk = matchesBudget(product, input.budget);
    if (budgetOk !== null) {
      availableWeight += WEIGHTS.budget;
      if (budgetOk) {
        earnedScore += WEIGHTS.budget;
        reasons.push(`Within ${input.budget}`);
      }
    }

    // Require at least 2 verified matching signals or >= 40% normalised confidence
    if (availableWeight >= 0.35 && reasons.length > 0) {
      const normalised = Math.round((earnedScore / availableWeight) * 100);
      if (normalised >= 40) {
        scored.push({ product, score: normalised, reasons });
      }
    }
  }

  scored.sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    return {
      hasVerifiedMatches: false,
      matches: [],
      consultationRecommended: true,
      summary:
        'Full fragrance notes and INR pricing are confirmed directly by our Surat team. Send your preferences on WhatsApp for a tailored recommendation.',
    };
  }

  return {
    hasVerifiedMatches: true,
    matches: scored.slice(0, 3),
    consultationRecommended: true,
    summary: `Found ${scored.length} matching fragrance(s) based on verified product attributes.`,
  };
}
