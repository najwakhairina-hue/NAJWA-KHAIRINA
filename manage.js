let recipes = JSON.parse(localStorage.getItem('recipes')) || [];

const addBtn = document.getElementById('add-btn');
const titleInput = document.getElementById('recipe-title');
const ingredientsInput = document.getElementById('recipe-ingredients');
const recipesContainer = document.getElementById('recipes-container');

function displayRecipes() {
    recipesContainer.innerHTML = '';
    recipes.forEach((recipe, index) => {
        const card = document.createElement('div');
        card.classList.add('recipe-card');

        card.innerHTML = `
            <h3>${recipe.title}</h3>
            <p>Ingredients: ${recipe.ingredients.join(', ')}</p>
            <button onclick="editRecipe(${index})">Edit</button>
            <button onclick="deleteRecipe(${index})">Delete</button>
        `;

        recipesContainer.appendChild(card);
    });
}

// Add Recipe
addBtn.addEventListener('click', () => {
    const title = titleInput.value.trim();
    const ingredients = ingredientsInput.value.split(',').map(i => i.trim());

    if (!title || ingredients.length === 0) {
        alert('Please enter title and ingredients');
        return;
    }

    recipes.push({ title, ingredients });
    localStorage.setItem('recipes', JSON.stringify(recipes));

    titleInput.value = '';
    ingredientsInput.value = '';
    displayRecipes();
});

// Edit Recipe
function editRecipe(index) {
    const newTitle = prompt('Edit Recipe Title:', recipes[index].title);
    const newIngredients = prompt('Edit Ingredients (comma separated):', recipes[index].ingredients.join(', '));

    if (newTitle && newIngredients) {
        recipes[index].title = newTitle;
        recipes[index].ingredients = newIngredients.split(',').map(i => i.trim());

        localStorage.setItem('recipes', JSON.stringify(recipes));
        displayRecipes();
    }
}

// Delete Recipe
function deleteRecipe(index) {
    if (confirm('Are you sure you want to delete this recipe?')) {
        recipes.splice(index, 1);
        localStorage.setItem('recipes', JSON.stringify(recipes));
        displayRecipes();
    }
}

// Initial display
displayRecipes();
