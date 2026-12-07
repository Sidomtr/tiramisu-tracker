const mongoose = require('mongoose');
require('dotenv').config();
const ingredients = require('./models/ingredients');

mongoose.connect(process.env.MONGODB_URI)
    .then(() =>{
        console.log('connected to MongoDB');
    })
    .catch((error) =>{
        console.log('error to coonect MangoDB', error);
    });

    const ClassicIngredients = [{
        recipeName: 'Classic Tiramisu',
        itemName: 'Mascarpone',
        unit: 'kg',
        recipeQuantity: 6,
        cost: 70
    },
    {
        recipeName: 'Classic Tiramisu',
        itemName: 'Eggs',
        unit: 'pcs',
        recipeQuantity: 45,
        cost: 16
    },
    {
        recipeName: 'Classic Tiramisu',
        itemName: 'Madagascan Vanilla',
        unit: 'g',
        recipeQuantity: 55,
        cost: 14
    },
    {
        recipeName: 'Classic Tiramisu',
        itemName: 'Muscovado Sugar',
        unit: 'g',
        recipeQuantity: 550,
        cost: 5
    },
    {
        recipeName: 'Classic Tiramisu',
        itemName: 'Rum',
        unit: 'ml',
        recipeQuantity: 200,
        cost: 10
    },
    {
        recipeName: 'Classic Tiramisu',
        itemName: 'Instant Coffee Decaf',
        unit: 'cups',
        recipeQuantity: 20,
        cost: 12
    },
    {
        recipeName: 'Classic Tiramisu',
        itemName: 'Ladyfingers',
        unit: 'packs',
        recipeQuantity: 11,
        cost: 24
    }

    ];

    const AlcFreeIngredients = [{
        recipeName: 'Alcohol-Free Tiramisu',
        itemName: 'Mascarpone',
        unit: 'kg',
        recipeQuantity: 3,
        cost: 35
    },
    {
        recipeName: 'Alcohol-Free Tiramisu',
        itemName: 'Eggs',
        unit: 'pcs',
        recipeQuantity: 22,
        cost: 7
    },
    {
        recipeName: 'Alcohol-Free Tiramisu',
        itemName: 'Madagascan Vanilla',
        unit: 'g',
        recipeQuantity: 27.5,
        cost: 7
    },
    {
        recipeName: 'Alcohol-Free Tiramisu',
        itemName: 'Muscovado Sugar',
        unit: 'g',
        recipeQuantity: 225,
        cost: 2.5
    },
    {
        recipeName: 'Alcohol-Free Tiramisu',
        itemName: 'Instant Coffee Decaf',
        unit: 'cups',
        recipeQuantity: 10,
        cost: 6
    },
    {
        recipeName: 'Alcohol-Free Tiramisu',
        itemName: 'Ladyfingers',
        unit: 'packs',
        recipeQuantity: 5,
        cost: 12
    }

    ];

    const classicTotalCost = ClassicIngredients.reduce((total, item)=>{
        return total + item.cost;
    }, 0);

    const alcFreeTotalCost = AlcFreeIngredients.reduce((total, item)=>{
        return total +item.cost;
    }, 0);

    console.log('1 batch of Classic Tiramisu cost: €' +classicTotalCost);
    console.log('1 batch of Alcohol-Free tiramisu cost: €' +alcFreeTotalCost);

    const allIngredients = ClassicIngredients.concat(AlcFreeIngredients);

    ingredients.insertMany(allIngredients)
        .then(() =>{
            console.log('Ingredients saved successfulle!');
            mongoose.connection.close();
        })
        .catch((error) =>{
            console.log('Error saving ingredients', error);
            mongoose.connection.close();
        });