interface RecipeDetails {
    name: string;
    calories_kcal: number;
    protein_g: number;
    ingredients: string[];
    steps: string[];
}

export interface SmoothieRecipe extends RecipeDetails {
    id: string;
    servings: number;
    note: string;
}

interface RecipeBase extends RecipeDetails {
    cuisine: string;
    total_time: number;
    active_time: number;
    equipment: string[];
    sauce?: string | null;
}

export type QuickRecipe = RecipeBase;

export interface BatchRecipe extends RecipeBase {
    batch_servings: number;
    fridge_days: number;
    freezes_well: boolean;
    reheat: string;
}

export interface Sauce {
  name: string
  technique: 'blend' | 'simmer' | 'pan' | 'no-cook'
  flavor: string
  ingredients: string
  notes: string
  regions: string[]
  profile: string
}

export interface RecipesData {
  quick: QuickRecipe[]
  batch: BatchRecipe[]
  smoothie_base: string[]
  smoothies: SmoothieRecipe[]
  smoothie_notes: {
    dry_mix: string[]
  }
}

export interface Protein {
  name: string
  label: string
  cuts: string[]
}

export interface Accessory {
  name: string
  regions: string[]
  type: string
}

export interface Build {
  id: number
  formFactor: string
  protein: string
  cut: string
  technique: string
  accessories: string[]
  sauce: string | null
  savedAt: string
}
