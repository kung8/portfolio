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
const { ALL_PURPOSE_FLOUR, BAKING_SHEET, COOKIE_CUTTERS, COOLING_RACK, KOSHER_SALT, MIXING_BOWL, OVEN, PARCHMENT_PAPER, PLASTIC_WRAP, POWDERED_SUGAR, REFRIGERATOR, ROLLING_PIN, SEMI_SWEET_CHOCOLATE_CHIPS, UNSALTED_BUTTER, VANILLA_EXTRACT } = require('./ingredients');

const BUTTER_SUGAR = 'Butter Sugar';
const VANILLA_SECTION = 'Vanilla';
const FORM_COOKIES = 'Form Cookies';
const MELT_CHOCOLATE = 'Melt Chocolate';

module.exports = {
    wip: true,
    cardName: 'Fudge Stripes',
    name: 'Fudge Stripes',
    img: '',
    available: true,
    recommended: false,
    createdAt: '2026-12-26 23:03:57',
    modifiedAt: '2026-12-26 23:47:24',
    category: [CATEGORIES.DESSERT],
    genre: [GENRES.AMERICAN],
    method: [METHODS.BAKE],
    type: [TYPES.COOKIE],
    yields: { amount: 3, unit: YIELD_UNITS.DOZEN },
    prepTime: { amount: 45, unit: TIME_UNITS.MINUTE },
    cookTime: { amount: 15, unit: TIME_UNITS.MINUTE },
    waitTime: { amount: 90, unit: TIME_UNITS.MINUTE },
    websites: [
        {
            label: 'Fudge Stripes',
            link: 'https://www.crowdedkitchen.com/homemade-fudge-stripes',
            authors: ['Lexi Harrison'],
            finder: 'Kevin Ung'
        }
    ],
    ingredients: [
        { ...UNSALTED_BUTTER, amount: 1, unit: INGREDIENT_UNITS.CUP, additionalDetails: 'room temperature', section: BUTTER_SUGAR },
        { ...POWDERED_SUGAR, amount: 3 / 4, unit: INGREDIENT_UNITS.CUP, additionalDetails: '', section: BUTTER_SUGAR },
        { ...VANILLA_EXTRACT, amount: 1, unit: INGREDIENT_UNITS.TEASPOON, additionalDetails: '', section: VANILLA_SECTION },
        { ...ALL_PURPOSE_FLOUR, amount: 2, unit: INGREDIENT_UNITS.CUP, additionalDetails: '', section: SECTIONS.DRY_INGREDIENTS },
        { ...KOSHER_SALT, amount: 1 / 4, unit: INGREDIENT_UNITS.TEASPOON, additionalDetails: '', section: SECTIONS.DRY_INGREDIENTS },
        { ...SEMI_SWEET_CHOCOLATE_CHIPS, amount: 7, unit: INGREDIENT_UNITS.OUNCE, additionalDetails: '', section: SECTIONS.DECORATION },
    ],
    appliances: [
        OVEN,
        REFRIGERATOR,
    ],
    supplies: [
        MIXING_BOWL,
        PLASTIC_WRAP,
        { ...BAKING_SHEET, amount: 2 },
        PARCHMENT_PAPER,
        ROLLING_PIN,
        { ...COOKIE_CUTTERS, additionalDetails: '2 or 2.5 inch' },
        { ...COOKIE_CUTTERS, additionalDetails: '3/4 inch' },
        COOLING_RACK,
    ],
    directions: [
        { step: `In a mixing bowl, cream the "${BUTTER_SUGAR}" section ingredients.`, section: SECTIONS.PREP_BATTER },
        { step: `Add in the vanilla. Mix.`, section: SECTIONS.PREP_BATTER },
        { step: `Add in the "${SECTIONS.DRY_INGREDIENTS}" section ingredients. Mix until the dough comes together. It will be soft and sticky.`, section: SECTIONS.PREP_BATTER },
        { step: `Transfer to a piece of plastic wrap.`, section: SECTIONS.PREP_BATTER },
        { step: `Flatten to a rectangle.`, section: SECTIONS.PREP_BATTER },
        { step: `Chill for about 1 hour.`, section: SECTIONS.PREP_BATTER },

        { step: `Preheat the oven to 325ºF.`, section: SECTIONS.PREHEAT_OVEN },

        { step: `Line two baking sheets with parchment paper.`, section: SECTIONS.PREP_PAN },

        { step: `On a floured surface, roll out the dough to about 1/4 inch thickness.`, section: FORM_COOKIES },
        { step: `Cut the cookies using a 2 or 2.5 inch cookie cutter.`, section: FORM_COOKIES },
        { step: `With a 3/4 inch circle cookie cutter (or similar), cut out the center of each cookie.`, section: FORM_COOKIES },
        { step: `Transfer the cookies to the prepared baking sheets. If the dough is very soft, freeze for about 5 to 10 minutes before transferring or working.`, section: FORM_COOKIES },
        { step: `Chill the cookies for 15 to 30 minutes.`, section: FORM_COOKIES },

        { step: `Bake until lightly browned on the bottoms (about 12 to 14 minutes).`, section: SECTIONS.BAKE },
        { step: `Allow the cookies to cool on the baking sheet for 5 minutes before transferring to a cooling rack to cool completely.`, section: SECTIONS.COOL },

        { step: `Melt chocolate chips in a microwave-safe bowl in 30 second intervals, stirring in between, or use a double boiler until smooth.`, section: MELT_CHOCOLATE },

        { step: `Using the parchment paper that the cookies were baked on, spread the melted chocolate over the imprint of the cookies.`, section: SECTIONS.DECORATE },
        { step: `Place the cookies on top of the melted chocolate. Gently move the cookie around to make sure the cookie is evenly coated.`, section: SECTIONS.DECORATE },
        { step: `Drizzle the remaining melted chocolate over the top of the cookies to form the stripes.`, section: SECTIONS.DECORATE },

        { step: `Chill until the chocolate is set (about 30 minutes).`, section: SECTIONS.CHILL },

        { step: `Serve and enjoy your fudge stripe cookies!`, section: SECTIONS.SERVE },
    ],
    store: [
        {
            duration: { amount: 1, unit: STORAGE_DURATION_UNIT.WEEK },
            location: STORAGE_LOCATION.COOL_DRY_PLACE,
            container: STORAGE_CONTAINER.AIRTIGHT,
            instructions: 'Optionally separate the cookies with parchment paper to prevent them from sticking together.'
        },
    ],
    mealPrep: true,
};