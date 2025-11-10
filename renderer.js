const searchBtn = document.getElementById('search-btn');
const ingredientInput = document.getElementById('ingredient-input');
const recipesContainer = document.getElementById('recipes-container');

// Your Spoonacular API Key
const API_KEY = 'b3e979b3246648ef98d9e5c3866facc5';

searchBtn.addEventListener('click', async () => {
  const ingredients = ingredientInput.value.trim();
  if (!ingredients) {
    alert("Please enter some ingredients!");
    return;
  }

  recipesContainer.innerHTML = "<p>Loading recipes...</p>";

  try {
    // Fetch recipes from Spoonacular API
    const response = await fetch(
      `https://api.spoonacular.com/recipes/findByIngredients?ingredients=${encodeURIComponent(ingredients)}&number=5&apiKey=${API_KEY}`
    );
    const data = await response.json();

    recipesContainer.innerHTML = "";

    if (data.length === 0) {
      recipesContainer.innerHTML = "<p>No recipes found.</p>";
      return;
    }

    // Display each recipe card
    data.forEach(recipe => {
      const card = document.createElement('div');
      card.classList.add('recipe-card');

      // Extract used and missed ingredients
      const used = recipe.usedIngredients.map(i => i.name).join(', ');
      const missed = recipe.missedIngredients.map(i => i.name).join(', ');

      card.innerHTML = `
        <img src="${recipe.image}" alt="${recipe.title}">
        <h3>${recipe.title}</h3>
        <p><strong>Used Ingredients:</strong> ${used}</p>
        <p><strong>Missing Ingredients:</strong> ${missed}</p>
        <button class="save-btn">Save Recipe</button>
      `;

      // Add save button functionality
      const saveBtn = card.querySelector('.save-btn');
      saveBtn.addEventListener('click', () => {
        saveRecipe(recipe, used, missed);
      });

      recipesContainer.appendChild(card);
    });

  } catch (error) {
    console.error(error);
    recipesContainer.innerHTML = "<p>Error fetching recipes.</p>";
  }
});

// Function to save recipe to localStorage
function saveRecipe(recipe, used, missed) {
  let savedRecipes = JSON.parse(localStorage.getItem('savedRecipes')) || [];

  // Prevent duplicate saves
  const alreadySaved = savedRecipes.some(r => r.id === recipe.id);
  if (alreadySaved) {
    alert("This recipe is already saved!");
    return;
  }

  // Save selected recipe
  const recipeData = {
    id: recipe.id,
    title: recipe.title,
    image: recipe.image,
    usedIngredients: used,
    missedIngredients: missed
  };

  savedRecipes.push(recipeData);
  localStorage.setItem('savedRecipes', JSON.stringify(savedRecipes));
  alert("Recipe saved successfully!");
}
