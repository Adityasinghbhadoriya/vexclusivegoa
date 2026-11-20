/**
 * Meal-category assignments.
 * Values: "breakfast" | "lunch" | "brunch"
 */
import { COMMUNITY_BAR_RESTAURANT_IDS } from "./nightlifeCategories";

export const MEAL_CATEGORIES = [
  {
    id: "breakfast",
    label: "Breakfast",
    emoji: "🍳",
    subtitle: "Morning tables & fresh starts",
    accent: "from-yellow-400 to-amber-500",
    glow: "rgba(250, 204, 21, 0.38)",
  },
  {
    id: "brunch",
    label: "Brunch",
    emoji: "🥐",
    subtitle: "Leisurely late-morning plates",
    accent: "from-sky-400 to-blue-600",
    glow: "rgba(56, 189, 248, 0.35)",
  },
  {
    id: "lunch",
    label: "Lunch",
    emoji: "🍽️",
    subtitle: "Midday dining favorites",
    accent: "from-lime-400 to-green-600",
    glow: "rgba(132, 204, 22, 0.35)",
  },
];

/**
 * Keys are restaurant `id` values from Data/restaurant.js.
 * @type {Record<number, Array<"breakfast"|"lunch"|"brunch">>}
 */
export const restaurantMealCategoryMap = {
  // Breakfast
  7: ["breakfast"], // Babka Goa
  9: ["breakfast"], // Coco Moga Bakehouse
  17: ["breakfast"], // Ruby’s Coffee
  18: ["breakfast", "brunch"], // NINETY 7
  21: ["breakfast", "brunch"], // Artjuna Café

  // Brunch
  8: ["brunch"], // Nova Sandwich Shop
  4: ["brunch"], // Thalassa
  3: ["brunch"], // Elephant Beach Cafe & Bar
  2: ["brunch"], // Piccola Roma Pizza
  20: ["brunch", "lunch"], // SlowTide
  22: ["brunch"], // Baba Au Rhum

  // Lunch
  1: ["lunch"], // Da Luna Restaurant
  6: ["lunch"], // Burger Factory
  5: ["lunch"], // Sakana Japanese Restaurant
  10: ["lunch"], // Pincode Bungalow
  15: ["lunch"], // Anand Sea Food Bar & Restaurant
  16: ["lunch"], // The Fisherman's Wharf
  19: ["lunch"], // Petisco – Bar & Restaurant
  23: ["lunch"], // Nook
};

export const getMealCategoryById = (categoryId) =>
  MEAL_CATEGORIES.find((category) => category.id === categoryId) || null;

export const restaurantBelongsToMealCategory = (restaurant, categoryId) => {
  if (COMMUNITY_BAR_RESTAURANT_IDS.includes(restaurant.id)) return false;
  if (!categoryId) return true;
  const assigned = restaurantMealCategoryMap[restaurant.id] || [];
  return assigned.includes(categoryId);
};

export const filterRestaurantsByMealCategory = (restaurants, categoryId) => {
  return restaurants.filter((restaurant) => {
    if (COMMUNITY_BAR_RESTAURANT_IDS.includes(restaurant.id)) return false;
    return !categoryId || restaurantBelongsToMealCategory(restaurant, categoryId);
  });
};
