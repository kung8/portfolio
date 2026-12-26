// const example1 = '../assets/Products/example-1.jpeg';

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
const { BEEF_SIRLOIN, BLACK_PEPPER, CHICKEN_BROTH, CHILI_POWDER, CILANTRO, CUMIN, FRYING_PAN, GARLIC_POWDER, JASMINE_RICE, MIXING_BOWL, OLIVE_OIL, ONION_POWDER, POT, SALT, STOVE, TOMATO_BOUILLON, TORTILLA, WHITE_QUESO, YELLOW_ONION } = require('./ingredients');

const VEGGIES_AND_BROTH = 'Veggies and Broth';

module.exports = {
    wip: true,
    cardName: 'Steak and Cheese Rice',
    name: 'Steak and Cheese Rice',
    img: '',
    available: true,
    recommended: false,
    createdAt: '2026-12-26 15:22:03',
    modifiedAt: '2026-12-26 15:22:03',
    category: [CATEGORIES.LUNCH, CATEGORIES.DINNER],
    genre: [GENRES.AMERICAN],
    method: [METHODS.PAN_FRY],
    protein: [PROTEIN.BEEF],
    type: [TYPES.RICE],
    yields: { amount: 6, unit: YIELD_UNITS.SERVING },
    prepTime: { amount: 5, unit: TIME_UNITS.MINUTE },
    cookTime: { amount: 25, unit: TIME_UNITS.MINUTE },
    waitTime: { amount: 0, unit: TIME_UNITS.MINUTE },
    websites: [
        { label: 'Steak Cheese and Rice', link: 'https://cookinginthemidwest.com/blog/steak-cheese-and-rice/?fbclid=IwdGRleAVXraRleHRuA2FlbQIxMQBwZG9mBWZkaWQWURmw3pHkn5VH1tqCTn2IureyzOJ2sXNydGMGYXBwX2lkCjY2Mjg1NjgzNzkAAR8-GE1fheluCvYTUsRTatTwaJPvZMZsRKij0AUN1kvknENZXHGXVmqOLKfllg_aem_KSL4wL0zdDXBrmRoBn0Syg', authors: ['Luke Brown'], finder: 'Kevin Ung' }
    ],
    ingredients: [
        { ...BEEF_SIRLOIN, amount: 1.5, unit: INGREDIENT_UNITS.POUND, additionalDetails: 'sliced thinly', section: SECTIONS.BEEF_MARINADE },
        { ...OLIVE_OIL, amount: 1, unit: INGREDIENT_UNITS.TABLESPOON, additionalDetails: '', section: SECTIONS.BEEF_MARINADE },
        { ...SALT, amount: 1 / 2, unit: INGREDIENT_UNITS.TEASPOON, additionalDetails: '', section: SECTIONS.BEEF_MARINADE },
        { ...BLACK_PEPPER, amount: 1 / 2, unit: INGREDIENT_UNITS.TEASPOON, additionalDetails: '', section: SECTIONS.BEEF_MARINADE },
        { ...CUMIN, amount: 1, unit: INGREDIENT_UNITS.TEASPOON, additionalDetails: '', section: SECTIONS.BEEF_MARINADE },
        { ...CILANTRO, amount: 1, unit: INGREDIENT_UNITS.TEASPOON, additionalDetails: '', section: SECTIONS.BEEF_MARINADE },
        { ...GARLIC_POWDER, amount: 1, unit: INGREDIENT_UNITS.TEASPOON, additionalDetails: '', section: SECTIONS.BEEF_MARINADE },
        { ...ONION_POWDER, amount: 1, unit: INGREDIENT_UNITS.TEASPOON, additionalDetails: '', section: SECTIONS.BEEF_MARINADE },
        { ...CHILI_POWDER, amount: 2, unit: INGREDIENT_UNITS.TEASPOON, additionalDetails: '', section: SECTIONS.BEEF_MARINADE },
        
        { ...JASMINE_RICE, amount: 2, unit: INGREDIENT_UNITS.CUP, additionalDetails: 'rinsed', section: SECTIONS.RICE },
        { ...OLIVE_OIL, amount: 1, unit: INGREDIENT_UNITS.TABLESPOON, additionalDetails: '', section: SECTIONS.RICE },
        
        { ...YELLOW_ONION, amount: 1, unit: '', additionalDetails: 'chopped', section: VEGGIES_AND_BROTH },
        { ...TOMATO_BOUILLON, amount: 1, unit: INGREDIENT_UNITS.TABLESPOON, additionalDetails: '', section: VEGGIES_AND_BROTH },
        { ...CHICKEN_BROTH, amount: 3, unit: INGREDIENT_UNITS.CUP, additionalDetails: '', section: VEGGIES_AND_BROTH },

        { ...WHITE_QUESO, amount: 1.5, unit: INGREDIENT_UNITS.CUP, additionalDetails: '', section: SECTIONS.SERVING },
        { ...CILANTRO, amount: 1, unit: INGREDIENT_UNITS.TABLESPOON, additionalDetails: 'chopped', section: SECTIONS.SERVING },
        { ...TORTILLA, amount: '', unit: '', additionalDetails: '', section: SECTIONS.SERVING },
    ],
    appliances: [
        STOVE,
    ],
    supplies: [
        MIXING_BOWL,
        POT,
        FRYING_PAN,
    ],
    directions: [
        { step: `In a mixing bowl, combine the "${SECTIONS.BEEF_MARINADE}" section ingredients.`, section: SECTIONS.MARINATE_BEEF },
        
        { step: `Over medium-high heat, add the "${SECTIONS.RICE}" section ingredients to a pot.`, section: SECTIONS.COOK_RICE },
        { step: `Toast the rice (about 4 to 5 minutes).`, section: SECTIONS.COOK_RICE },
        { step: `Add the "${VEGGIES_AND_BROTH}" section ingredients to the pot.`, section: SECTIONS.COOK_RICE },
        { step: `Mix until they are well combined and starts to boil.`, section: SECTIONS.COOK_RICE },
        { step: `Cover with a lid. Lower to medium-low heat and simmer until rice is tender (about 18 minutes).`, section: SECTIONS.COOK_RICE },
        
        { step: `Over medium-high heat, cook the steak until browned and cooked to your desired doneness (about 10 minutes).`, section: SECTIONS.COOK_BEEF },

        { step: `Enjoy this rice dish topped with steak, queso, and cilantro. Optionally serve in a tortilla.`, section: SECTIONS.SERVE },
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
            method: REHEAT_METHODS.PAN_FRY,
            instruction: 'Over medium heat, reheat the rice and steak until warmed through (about 5 to 10 minutes).',
        },
    ],
    mealPrep: true,
};