const searchbox = document.querySelector('.searchbox');
const searchbtn = document.querySelector('.searchbtn');
const recipecontainer = document.querySelector('.recipe-container');
const recipedetailscontent = document.querySelector('.recipedetailscontent');
const recipeCloseBtn = document.querySelector('.recipe-closebtn');

const fetchrecipes = async (query) => {
    recipecontainer.innerHTML = "<h2>Fetching Recipes.... </h2>";
    const data = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
    const response = await data.json();  

    recipecontainer.innerHTML = "";
    if (!response.meals) {
        recipecontainer.innerHTML = "<h2>No recipes found!</h2>";
        return;
    }

    response.meals.forEach(meal => {
        const recipediv = document.createElement('div');
        recipediv.classList.add('recipe');
        recipediv.innerHTML = `
            <img src ="${meal.strMealThumb}">
            <h3>${meal.strMeal}</h3>
            <p><span>${meal.strArea} </span>Dish</p>
            <p>Belongs to <span>${meal.strCategory}</span> Category</p>
        `;
        const button = document.createElement('button');
        button.textContent = "View Recipe";
        recipediv.appendChild(button);

        button.addEventListener('click', () => {
            openrecipepopup(meal);
        });

        recipecontainer.appendChild(recipediv);
    });
};

const fetchIngredients = (meal) => {
    let ingredientsList = ""; 
    for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`]; // FIXED key name
        if (ingredient && ingredient.trim() !== "") {
            const measure = meal[`strMeasure${i}`] || "";
            ingredientsList += `<li>${measure} ${ingredient}</li>`;
        } else {
            break;
        }
    }
    return ingredientsList;
};

const openrecipepopup = (meal) => {
    recipedetailscontent.innerHTML = `
        <h2 class= "recipeName">${meal.strMeal}</h2>
        <h3>Ingredients:</h3>
        <ul class= "ingredientsList">${fetchIngredients(meal)}</ul>
        <div class= "recipeInstructions">
            <h3>Instructions:</h3>
            <p>${meal.strInstructions}</p>
        </div>

    `
    
    recipedetailscontent.parentElement.style.display = "block"; // FIXED property name
};

// Close popup
recipeCloseBtn.addEventListener('click', () => {
    recipedetailscontent.parentElement.style.display = "none";
});

searchbtn.addEventListener('click', (e) => {
    e.preventDefault();
    const searchinput = searchbox.value.trim();
    if (searchinput) {
        fetchrecipes(searchinput);
    }
});
