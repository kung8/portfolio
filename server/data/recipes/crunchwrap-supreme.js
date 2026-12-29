const wrap1 = '../assets/Products/crunchwrap-supreme-1.jpeg';
const wrap2 = '../assets/Products/crunchwrap-supreme-2.jpeg';
const wrap3 = '../assets/Products/crunchwrap-supreme-3.jpeg';
const wrap4 = '../assets/Products/crunchwrap-supreme-4.jpeg';

const {
    CATEGORIES,
    GENRES,
    INGREDIENT_UNITS,
    METHODS,
    PROTEIN,
    REHEAT_METHODS,
    SECTIONS,
    STORAGE_CONTAINER,
    STORAGE_DURATION_UNIT,
    STORAGE_LOCATION,
    TIME_UNITS,
    TYPES,
    YIELD_UNITS
} = require('./constants');
const { COLANDER, FRITO_JALAPENO_CHEESE_DIP, FRITO_MILD_CHEESE_DIP, FRYING_PAN, GROUND_BEEF, ICEBERG_LETTUCE, ROMA_TOMATO, SAUCEPAN, SOUR_CREAM, STOVE, TACO_SEASONING, TORTILLA, TOSTADA } = require('./ingredients');

const WARM_CHEESE = 'Warm Cheese';
const TOAST_WRAP = 'Toast Wrap';

module.exports = {
    cardName: 'Crunchwrap Supreme',
    name: 'Crunchwrap Supreme',
    img: wrap4,
    available: true,
    recommended: true,
    createdAt: '2026-12-23 23:40:02',
    modifiedAt: '2026-12-28 20:33:53',
    category: [CATEGORIES.LUNCH, CATEGORIES.DINNER],
    genre: [GENRES.AMERICAN, GENRES.MEXICAN],
    method: [METHODS.PAN_FRY],
    protein: [PROTEIN.BEEF],
    type: [TYPES.TACO, TYPES.WRAP],
    yields: { amount: 4, unit: YIELD_UNITS.SERVING },
    prepTime: { amount: 5, unit: TIME_UNITS.MINUTE },
    cookTime: { amount: 15, unit: TIME_UNITS.MINUTE },
    waitTime: { amount: 0, unit: TIME_UNITS.MINUTE },
    websites: [
        { label: 'https://www.facebook.com/reel/1799079017787562', link: 'Crunchwrap Supreme', authors: ['Dollar Tree Dinners'], finder: 'Kevin Ung' }
    ],
    ingredients: [
        { ...GROUND_BEEF, amount: 1, unit: INGREDIENT_UNITS.POUND, additionalDetails: '', section: SECTIONS.BEEF },
        { ...TACO_SEASONING, amount: 1, unit: INGREDIENT_UNITS.PACKET, additionalDetails: 'your preferred brand', section: SECTIONS.BEEF },
        { ...FRITO_MILD_CHEESE_DIP, amount: 9, unit: INGREDIENT_UNITS.OUNCE, additionalDetails: '', section: SECTIONS.CHEESE },
        { ...FRITO_JALAPENO_CHEESE_DIP, amount: 9, unit: INGREDIENT_UNITS.OUNCE, additionalDetails: '', section: SECTIONS.CHEESE },
        { ...TOSTADA, amount: 4, unit: '', additionalDetails: '', section: SECTIONS.ASSEMBLY },
        { ...SOUR_CREAM, amount: '', unit: '', additionalDetails: '', section: SECTIONS.ASSEMBLY },
        { ...ICEBERG_LETTUCE, amount: 8, unit: INGREDIENT_UNITS.OUNCE, additionalDetails: 'shredded', section: SECTIONS.ASSEMBLY },
        { ...ROMA_TOMATO, amount: 2, unit: '', additionalDetails: 'diced', section: SECTIONS.ASSEMBLY },
        { ...TORTILLA, amount: 4, unit: '', additionalDetails: '', section: SECTIONS.ASSEMBLY },
    ],
    appliances: [
        STOVE,
    ],
    supplies: [
        { ...FRYING_PAN, amount: 2 },
        SAUCEPAN,
        COLANDER,
    ],
    directions: [
        { step: `In a pan, spread the ground beef and cover with water.`, section: SECTIONS.COOK_BEEF },
        { step: `Add your preferred taco seasoning and stir until well combined.`, section: SECTIONS.COOK_BEEF },
        { step: `Over medium-high heat, cook the beef until browned and the water has reduced a bit. It won't be completely dry.`, section: SECTIONS.COOK_BEEF },
        { step: `Drain.`, section: SECTIONS.COOK_BEEF },

        { step: `In a saucepan, combine the "${SECTIONS.CHEESE}" section ingredients. Warm the sauces.`, section: WARM_CHEESE },

        { step: `In a clean dry pan, warm the tortillas over medium heat until pliable.`, section: SECTIONS.ASSEMBLY },
        { step: `On a clean surface, lay out the warmed tortilla.`, section: SECTIONS.ASSEMBLY },
        { step: `In the center of the tortilla layer: beef, cheese, tostada, sour cream, lettuce, and tomato.`, section: SECTIONS.ASSEMBLY, img: wrap1 },
        { step: `Fold the edges over the center and hold the layers in place as you overlap each edge.`, section: SECTIONS.ASSEMBLY, img: wrap2 },

        { step: `In a hot pan, place a wrap with the folded side down and sear for 10 to 15 seconds.`, section: TOAST_WRAP },
        { step: `Flip and sear the other side.`, section: TOAST_WRAP, img: wrap3 },

        { step: `Enjoy the homemade Crunchwrap Supreme immediately served with your favorite toppings!`, section: SECTIONS.SERVE },
    ],
    store: [
        {
            duration: { amount: 3, unit: STORAGE_DURATION_UNIT.DAY },
            location: STORAGE_LOCATION.FRIDGE,
            container: STORAGE_CONTAINER.AIRTIGHT,
        },
    ],
    reheat: [
        {
            method: REHEAT_METHODS.AIR_FRY,
            instruction: 'Air fry at 350°F for 4-6 minutes until heated through. Flip halfway.',
        },
    ],
    mealPrep: false,
};