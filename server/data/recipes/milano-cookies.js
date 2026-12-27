// const example1 = '../assets/Products/example-1.jpeg';

const {
    CATEGORIES,
    GENRES,
    INGREDIENT_UNITS,
    METHODS,
    SECTIONS,
    STORAGE_CONTAINER,
    STORAGE_DURATION_UNIT,
    STORAGE_LOCATION,
    TIME_UNITS,
    TYPES,
    YIELD_UNITS
} = require('./constants');
const { ALL_PURPOSE_FLOUR, BAKING_SHEET, CORNSTARCH, DARK_COOKING_CHOCOLATE, EGG, HEAVY_CREAM, MIXING_BOWL, OVEN, PARCHMENT_PAPER, PIPING_BAG, POWDERED_SUGAR, SALT, SAUCEPAN, STAND_MIXER, UNSALTED_BUTTER, VANILLA_EXTRACT, WHITE_SUGAR } = require('./ingredients');

const BUTTER_SUGAR = 'Butter Sugar';
const PIPE_BATTER = 'Pipe Batter';
const MAKE_GANACHE = 'Make Ganache';

module.exports = {
    wip: true,
    cardName: 'Milano Cookies',
    name: 'Milano Cookies',
    img: '',
    available: true,
    recommended: false,
    createdAt: '2026-12-26 23:47:24',
    modifiedAt: '2026-12-26 23:47:24',
    category: [CATEGORIES.DESSERT],
    genre: [GENRES.AMERICAN],
    method: [METHODS.BAKE],
    type: [TYPES.COOKIE],
    yields: { amount: 15, unit: YIELD_UNITS.EACH },
    prepTime: { amount: 30, unit: TIME_UNITS.MINUTE },
    cookTime: { amount: 10, unit: TIME_UNITS.MINUTE },
    waitTime: { amount: 0, unit: TIME_UNITS.MINUTE },
    websites: [
        {
            label: 'Milano Cookies',
            link: 'https://www.crowdedkitchen.com/homemade-milano-cookies',
            authors: ['Lexi Harrison'],
            finder: 'Kevin Ung'
        }
    ],
    ingredients: [
        { ...UNSALTED_BUTTER, amount: 1 / 2, unit: INGREDIENT_UNITS.CUP, additionalDetails: 'room temperature', section: BUTTER_SUGAR },
        { ...POWDERED_SUGAR, amount: 3 / 4, unit: INGREDIENT_UNITS.CUP, additionalDetails: '', section: BUTTER_SUGAR },
        { ...WHITE_SUGAR, amount: 1 / 4, unit: INGREDIENT_UNITS.CUP, additionalDetails: '', section: BUTTER_SUGAR },
        { ...EGG, amount: 1, unit: '', additionalDetails: 'room temperature', section: SECTIONS.WET_INGREDIENTS },
        { ...VANILLA_EXTRACT, amount: 1, unit: INGREDIENT_UNITS.TEASPOON, additionalDetails: '', section: SECTIONS.WET_INGREDIENTS },
        { ...ALL_PURPOSE_FLOUR, amount: 1, unit: INGREDIENT_UNITS.CUP, additionalDetails: '', section: SECTIONS.DRY_INGREDIENTS },
        { ...CORNSTARCH, amount: 2, unit: INGREDIENT_UNITS.TABLESPOON, additionalDetails: '', section: SECTIONS.DRY_INGREDIENTS },
        { ...SALT, amount: 1, unit: INGREDIENT_UNITS.PINCH, additionalDetails: '', section: SECTIONS.DRY_INGREDIENTS },

        { ...DARK_COOKING_CHOCOLATE, amount: 2, unit: INGREDIENT_UNITS.OUNCE, additionalDetails: '', section: SECTIONS.FILLING },
        { ...HEAVY_CREAM, amount: 1 / 4, unit: INGREDIENT_UNITS.CUP, additionalDetails: '', section: SECTIONS.FILLING },
    ],
    appliances: [
        OVEN,
        STAND_MIXER,
    ],
    supplies: [
        { ...BAKING_SHEET, amount: 2 },
        PARCHMENT_PAPER,
        { ...MIXING_BOWL, amount: 2 },
        PIPING_BAG,
        SAUCEPAN,
    ],
    directions: [
        { step: `Preheat the oven to 350°F.`, section: SECTIONS.PREHEAT_OVEN },
        { step: `Line two baking sheets with parchment paper.`, section: SECTIONS.PREP_PAN },
        { step: `In a mixing bowl, cream together the "${BUTTER_SUGAR}" section ingredients.`, section: SECTIONS.PREP_BATTER },
        { step: `Add the "${SECTIONS.WET_INGREDIENTS}" section ingredients.`, section: SECTIONS.PREP_BATTER },
        { step: `In another mixing bowl, whisk the "${SECTIONS.DRY_INGREDIENTS}" section ingredients.`, section: SECTIONS.PREP_BATTER },
        { step: `Add the wet mixture to the dry ingredients.`, section: SECTIONS.PREP_BATTER },
        { step: `Transfer the dough to a piping bag with a 1/2 inch round tip.`, section: PIPE_BATTER },
        { step: `Pipe about 2 3/4 inches long lines, spacing them about 1.5 inches apart. Optionally draw the lines on the opposite side of the parchment paper to guide your piping.`, section: PIPE_BATTER },
        { step: `Bake until the edges are golden brown (about 10 to 13 minutes).`, section: SECTIONS.BAKE },
        { step: `Let the cookies cool on the baking sheet.`, section: SECTIONS.COOL },

        { step: `In a stand mixer, chop the dark cooking chocolate into small pieces.`, section: MAKE_GANACHE },
        { step: `In a saucepan, heat the heavy cream until it's hot but not boiling.`, section: MAKE_GANACHE },
        { step: `Pour the cream over the chopped chocolate.`, section: MAKE_GANACHE },
        { step: `Whisk until the chocolate is fully melted and the mixture is smooth.`, section: MAKE_GANACHE },
        { step: `Beat until the mixture is paler, airy and thicker.`, section: MAKE_GANACHE },

        { step: `Spread the filling in between the cooled cookies to form these cookie sandwiches.`, section: SECTIONS.ASSEMBLE },

        { step: `Chill until the chocolate filling is set.`, section: SECTIONS.CHILL },

        { step: `Serve and enjoy your homemade Milano cookies.`, section: SECTIONS.SERVE },
    ],
    store: [
        {
            duration: { amount: 2, unit: STORAGE_DURATION_UNIT.DAY },
            location: STORAGE_LOCATION.ROOM_TEMPERATURE,
            container: STORAGE_CONTAINER.AIRTIGHT,
        },
        {
            duration: { amount: 2, unit: STORAGE_DURATION_UNIT.WEEK },
            location: STORAGE_LOCATION.FRIDGE,
            container: STORAGE_CONTAINER.AIRTIGHT,
        },
    ],
    mealPrep: true,
};