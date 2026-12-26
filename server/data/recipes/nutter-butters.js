// const example1 = '../assets/Products/example-1.jpeg';

const {
    CATEGORIES,
    GENRES,
    INGREDIENT_UNITS,
    METHODS, PROTEIN,
    SECTIONS,
    STORAGE_CONTAINER,
    STORAGE_DURATION_UNIT,
    STORAGE_LOCATION,
    TIME_UNITS,
    TYPES,
    YIELD_UNITS
} = require('./constants');
const { ALL_PURPOSE_FLOUR, BAKING_POWDER, BAKING_SHEET, BAKING_SODA, COOLING_RACK, CORNSTARCH, EGG, FORK, MILK, OVEN, PARCHMENT_PAPER, PEANUT_BUTTER, POWDERED_SUGAR, REFRIGERATOR, SPOON, STAND_MIXER, UNSALTED_BUTTER, VANILLA_EXTRACT, WHITE_SUGAR } = require('./ingredients');

const PREP_COOKIE = 'Prep Cookie';

module.exports = {
    wip: true,
    cardName: 'Nutter Butters',
    name: 'Nutter Butters',
    img: '',
    available: true,
    recommended: false,
    createdAt: '2026-12-26 09:06:45',
    modifiedAt: '2026-12-26 09:06:45',
    category: [CATEGORIES.SNACK, CATEGORIES.DESSERT],
    genre: [GENRES.AMERICAN],
    method: [METHODS.BAKE, METHODS.CHILLED],
    protein: [PROTEIN.PEANUT],
    type: [TYPES.COOKIE],
    yields: { amount: 3, unit: YIELD_UNITS.DOZEN },
    prepTime: { amount: 30, unit: TIME_UNITS.MINUTE },
    cookTime: { amount: 15, unit: TIME_UNITS.MINUTE },
    waitTime: { amount: 1.25, unit: TIME_UNITS.HOUR },
    websites: [
        { label: 'Nutter Butters', link: 'https://www.crowdedkitchen.com/homemade-nutter-butters/?fbclid=IwdGRleAVWFyRleHRuA2FlbQIxMQBwZG9mBWZkaWQWURhrh9zpQLQwk-WQUW4iW_7nIx9Pv3NydGMGYXBwX2lkCjY2Mjg1NjgzNzkAAR9ps8d-tb7Y24oWewLjY_X8gVdKFfL8Im3luJecRLVFuYWg1FS0HcGKcpnOyA_aem_8Wlz1SFd8T5plVGgdSMQWQ', authors: ['Lexi Harrison'], finder: 'Kevin Ung' }
    ],
    ingredients: [
        { ...UNSALTED_BUTTER, amount: 1, unit: INGREDIENT_UNITS.CUP, additionalDetails: 'melted', section: SECTIONS.BUTTER },
        { ...WHITE_SUGAR, amount: 1, unit: INGREDIENT_UNITS.CUP, additionalDetails: '', section: SECTIONS.BUTTER },
        { ...PEANUT_BUTTER, amount: 1, unit: INGREDIENT_UNITS.CUP, additionalDetails: '', section: SECTIONS.BUTTER },

        { ...EGG, amount: 2, unit: '', additionalDetails: '', section: SECTIONS.WET_INGREDIENTS },
        { ...VANILLA_EXTRACT, amount: 2, unit: INGREDIENT_UNITS.TEASPOON, additionalDetails: '', section: SECTIONS.WET_INGREDIENTS },

        { ...ALL_PURPOSE_FLOUR, amount: 2, unit: INGREDIENT_UNITS.CUP, additionalDetails: '', section: SECTIONS.DRY_INGREDIENTS },
        { ...CORNSTARCH, amount: 2, unit: INGREDIENT_UNITS.TABLESPOON, additionalDetails: '', section: SECTIONS.DRY_INGREDIENTS },
        { ...BAKING_SODA, amount: 1, unit: INGREDIENT_UNITS.TEASPOON, additionalDetails: '', section: SECTIONS.DRY_INGREDIENTS },
        { ...BAKING_POWDER, amount: 1, unit: INGREDIENT_UNITS.TEASPOON, additionalDetails: '', section: SECTIONS.DRY_INGREDIENTS },

        { ...PEANUT_BUTTER, amount: 1 / 2, unit: INGREDIENT_UNITS.CUP, additionalDetails: '', section: SECTIONS.FILLING },
        { ...POWDERED_SUGAR, amount: 1, unit: INGREDIENT_UNITS.CUP, additionalDetails: '', section: SECTIONS.FILLING },
        { ...MILK, amount: 5, unit: INGREDIENT_UNITS.TABLESPOON, additionalDetails: '', section: SECTIONS.FILLING },
        { ...VANILLA_EXTRACT, amount: 1, unit: INGREDIENT_UNITS.TEASPOON, additionalDetails: '', section: SECTIONS.FILLING },
    ],
    appliances: [
        STAND_MIXER,
        REFRIGERATOR,
        OVEN,
    ],
    supplies: [
        SPOON,
        PARCHMENT_PAPER,
        BAKING_SHEET,
        FORK,
        COOLING_RACK,
    ],
    directions: [
        { step: `In a stand mixer, combine the "${SECTIONS.BUTTER}" section ingredients until smooth.`, section: SECTIONS.PREP_BATTER },
        { step: `Add in the "${SECTIONS.WET_INGREDIENTS}" section ingredients one at a time.`, section: SECTIONS.PREP_BATTER },
        { step: `Gradually add the "${SECTIONS.DRY_INGREDIENTS}" section ingredients.`, section: SECTIONS.PREP_BATTER },

        { step: `Cover and refrigerate the dough (about 1 hour).`, section: SECTIONS.PREP_BATTER },

        { step: `Preheat the oven to 325°F.`, section: SECTIONS.PREHEAT_OVEN },

        { step: `Line a baking sheet with parchment paper.`, section: SECTIONS.PREP_PAN },

        { step: `Roll the dough into 1 teaspoon size balls.`, section: PREP_COOKIE },
        { step: `Place two balls next to each other and with a fork, gently press down to create a crisscross pattern.`, section: PREP_COOKIE },
        { step: `Continue with the rest, spacing about 1.5 inches apart.`, section: PREP_COOKIE },

        { step: `Bake until golden brown (about 13 to 15 minutes).`, section: SECTIONS.BAKE },
        { step: `Let it cool on the baking sheets for a few minutes before transferring to a cooling rack.`, section: SECTIONS.BAKE },

        { step: `In a mixing bowl, combine the "${SECTIONS.FILLING}" section ingredients until smooth.`, section: SECTIONS.PREP_FILLING },

        { step: `Pipe or spread the filling onto the bottom side of half of the cookies.`, section: SECTIONS.ASSEMBLE },
        { step: `Top with the remaining cookies to form sandwiches.`, section: SECTIONS.ASSEMBLE },

        { step: `Eat these with a glass of milk or your favorite beverage.`, section: SECTIONS.SERVE },
    ],
    notes: [
        { note: `Wait for the cookies to cool before adding the filling.` },
    ],
    store: [
        {
            duration: { amount: 5, unit: STORAGE_DURATION_UNIT.DAY },
            location: STORAGE_LOCATION.ROOM_TEMPERATURE,
            container: STORAGE_CONTAINER.AIRTIGHT,
        },
    ],
    mealPrep: true,
};