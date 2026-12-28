const bleu1 = '../assets/Products/chicken-cordon-bleu-1.jpeg';
const bleu2 = '../assets/Products/chicken-cordon-bleu-2.jpeg';
const bleu3 = '../assets/Products/chicken-cordon-bleu-3.jpeg';
const bleu4 = '../assets/Products/chicken-cordon-bleu-4.jpeg';
const bleu5 = '../assets/Products/chicken-cordon-bleu-5.jpeg';

const {
    CATEGORIES,
    GENRES,
    INGREDIENT_UNITS,
    METHODS, PROTEIN,
    REHEAT_METHODS,
    SECTIONS,
    STORAGE_CONTAINER,
    STORAGE_DURATION_UNIT,
    STORAGE_LOCATION,
    TIME_UNITS,
    TYPES,
    YIELD_UNITS
} = require('./constants');
const { ALL_PURPOSE_FLOUR, BLACK_PEPPER, BREADCRUMBS, CHICKEN_BREAST, COOKED_HAM, CUTTING_BOARD, DEEP_FRYER, EGG, FREEZER, GRUYERE_CHEESE, JASMINE_RICE, KNIFE, LARGE_BOWL, MILK, NUTMEG, OVEN, PLASTIC_WRAP, SALT, SAUCEPAN, STOVE, THERMOMETER, UNSALTED_BUTTER, VEGETABLE_OIL, WHISK } = require('./ingredients');

module.exports = {
    cardName: 'Chicken Cordon Bleu',
    name: 'Chicken Cordon Bleu',
    img: bleu5,
    available: true,
    recommended: true,
    createdAt: '2026-12-26 09:53:25',
    modifiedAt: '2026-12-27 21:11:41',
    category: [CATEGORIES.LUNCH, CATEGORIES.DINNER],
    genre: [GENRES.FRENCH, GENRES.SWISS],
    method: [METHODS.BAKE, METHODS.DEEP_FRY],
    protein: [PROTEIN.CHICKEN, PROTEIN.PORK],
    type: [TYPES.MAIN_COURSE, TYPES.PROTEIN],
    yields: { amount: 1, unit: YIELD_UNITS.SERVING },
    prepTime: { amount: 20, unit: TIME_UNITS.MINUTE },
    cookTime: { amount: 1, unit: TIME_UNITS.HOUR },
    waitTime: { amount: 20, unit: TIME_UNITS.MINUTE },
    websites: [
        {
            label: 'Chicken Cordon Bleu',
            link: 'https://www.facebook.com/reel/1644302840081689',
            authors: ['Antonio Zavala'],
            finder: 'Kevin Ung'
        }
    ],
    ingredients: [
        { ...CHICKEN_BREAST, amount: 1, unit: '', additionalDetails: '', section: SECTIONS.CHICKEN },
        { ...SALT, amount: '', unit: '', additionalDetails: 'to taste', section: SECTIONS.CHICKEN },
        { ...BLACK_PEPPER, amount: '', unit: '', additionalDetails: 'to taste', section: SECTIONS.CHICKEN },
        { ...COOKED_HAM, amount: 3, unit: INGREDIENT_UNITS.SLICE, additionalDetails: '', section: SECTIONS.CHICKEN },
        { ...GRUYERE_CHEESE, amount: 3, unit: INGREDIENT_UNITS.SLICE, additionalDetails: '', section: SECTIONS.CHICKEN },

        { ...ALL_PURPOSE_FLOUR, amount: '', unit: '', additionalDetails: '', section: SECTIONS.DREDGING_STATION },
        { ...EGG, amount: 1, unit: '', additionalDetails: '', section: SECTIONS.DREDGING_STATION },
        { ...BREADCRUMBS, amount: '', unit: '', additionalDetails: '', section: SECTIONS.DREDGING_STATION },

        { ...VEGETABLE_OIL, amount: '', unit: '', additionalDetails: '', section: SECTIONS.OIL },

        { ...UNSALTED_BUTTER, amount: 3, unit: INGREDIENT_UNITS.TABLESPOON, additionalDetails: '', section: SECTIONS.BECHAMEL_SAUCE },
        { ...ALL_PURPOSE_FLOUR, amount: 3, unit: INGREDIENT_UNITS.TABLESPOON, additionalDetails: '', section: SECTIONS.BECHAMEL_SAUCE },
        { ...MILK, amount: 1, unit: INGREDIENT_UNITS.CUP, additionalDetails: '', section: SECTIONS.BECHAMEL_SAUCE },
        { ...SALT, amount: '', unit: '', additionalDetails: 'to taste', section: SECTIONS.BECHAMEL_SAUCE },
        { ...NUTMEG, amount: '', unit: '', additionalDetails: 'to taste', section: SECTIONS.BECHAMEL_SAUCE },

        { ...JASMINE_RICE, amount: '', unit: '', additionalDetails: 'cooked', section: SECTIONS.SERVING },
    ],
    appliances: [
        FREEZER,
        DEEP_FRYER,
        OVEN,
        STOVE,
    ],
    supplies: [
        PLASTIC_WRAP,
        CUTTING_BOARD,
        KNIFE,
        { ...LARGE_BOWL, amount: 3 },
        SAUCEPAN,
        WHISK,
        THERMOMETER,
    ],
    directions: [
        { step: `Butterfly the chicken.`, section: SECTIONS.PREP_CHICKEN },
        { step: `Pound the chicken until it is an even thickness.`, section: SECTIONS.PREP_CHICKEN },
        { step: `Season both sides with salt and pepper.`, section: SECTIONS.PREP_CHICKEN },
        { step: `Place slices of ham and cheese.`, section: SECTIONS.PREP_CHICKEN, img: bleu1 },
        { step: `Roll the chicken tightly to seal all the filling goodness.`, section: SECTIONS.PREP_CHICKEN, img: bleu2 },
        { step: `Wrap the chicken roll with plastic wrap to secure it. Twist the ends of the plastic wrap tightly.`, section: SECTIONS.PREP_CHICKEN, img: bleu3 },
        { step: `Place in the freezer for 30 minutes.`, section: SECTIONS.PREP_CHICKEN },

        { step: `Heat up oil in a deep fryer or a pot to 350ºF.`, section: SECTIONS.PREHEAT_OIL },
        { step: `Preheat the oven to 350ºF.`, section: SECTIONS.PREHEAT_OVEN },
        { step: `Dredge the chicken: (1) flour, (2) egg, (3) breadcrumbs.`, section: SECTIONS.DREDGE },
        { step: `Deep fry until golden brown.`, section: SECTIONS.DEEP_FRY },
        { step: `Bake until internal temperature reaches 165ºF (about 20 minutes).`, section: SECTIONS.BAKE, img: bleu4 },

        { step: `Over medium heat, add butter and flour to a saucepan.`, section: SECTIONS.COOK_SAUCE },
        { step: `Stir it constantly until it forms a smooth roux.`, section: SECTIONS.COOK_SAUCE },
        { step: `Gradually add milk while stirring continuously to avoid lumps.`, section: SECTIONS.COOK_SAUCE },
        { step: `Season with salt and nutmeg.`, section: SECTIONS.COOK_SAUCE },

        { step: `Slice the chicken roll.`, section: SECTIONS.SERVE },
        { step: `Serve the chicken cordon bleu with rice and the bechamel sauce.`, section: SECTIONS.SERVE },
    ],
    store: [
        {
            duration: { amount: 3, unit: STORAGE_DURATION_UNIT.DAY },
            location: STORAGE_LOCATION.FRIDGE,
            container: STORAGE_CONTAINER.AIRTIGHT,
            instructions: 'Store chicken cordon bleu and sauce and rice separately in the fridge.',
        },
    ],
    reheat: [
        {
            method: REHEAT_METHODS.AIR_FRY,
            instruction: 'Air fry at 350ºF until heated through (about 6 to 8 minutes).',
        },
        {
            method: REHEAT_METHODS.BAKE,
            instruction: 'Place a wire rack on a baking sheet. Place chicken cordon bleu on the rack and bake at 350ºF until heated through (about 12 to 15 minutes). Tent with foil if needed to prevent over-browning.',
        },
    ],
    mealPrep: true,
};