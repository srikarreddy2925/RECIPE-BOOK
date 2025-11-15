let currentCategory = "all";
let currentRating = "all";

// Sample recipe data with images
const recipes = [
  {
    title: "Spaghetti Bolognese",
    category: "non-vegetarian",
    ingredients: "Spaghetti, minced beef, tomato sauce, garlic, onion, herbs",
    instructions: "Cook spaghetti. Sauté garlic and onion, add minced beef, cook, add tomato sauce. Simmer and serve.",
    rating: 5,
    comments: [],
    image: "images/recipe-1.jpg"  // Recipe image
  },
  {
    title: "Chicken Curry",
    category: "non-vegetarian",
    ingredients: "Chicken, curry paste, coconut milk, onions, garlic, spices",
    instructions: "Sauté onion and garlic. Add chicken and brown it. Stir in curry paste and coconut milk. Simmer until done.",
    rating: 4,
    comments: [],
    image: "images/recipe-2.jpg"  // Recipe image
  }
];

// Display the recipe grid based on filters
function displayRecipes(filtered = recipes) {
  const grid = document.getElementById("recipeGrid");
  const noResultsMessage = document.getElementById("noResultsMessage");
  grid.innerHTML = "";
  noResultsMessage.style.display = "none";

  filtered.forEach(recipe => {
    const card = document.createElement("div");
    card.className = "recipe-card";
    card.innerHTML = `
      <img src="${recipe.image}" alt="${recipe.title}">
      <h3>${recipe.title}</h3>
      <p>Category: ${recipe.category}</p>
      <p>Rating: ${'⭐'.repeat(recipe.rating)}</p>
    `;
    card.addEventListener("click", () => openModal(recipe));
    grid.appendChild(card);
  });

  if (filtered.length === 0) {
    noResultsMessage.style.display = "block";
  }
}

// Recipe modal display
function openModal(recipe) {
  document.getElementById("modalTitle").textContent = recipe.title;
  document.getElementById("modalImage").src = recipe.image;
  document.getElementById("modalIngredients").innerHTML = `<strong>Ingredients:</strong> ${recipe.ingredients}`;
  document.getElementById("modalInstructions").innerHTML = `<strong>Instructions:</strong> ${recipe.instructions}`;
  document.getElementById("modalRating").textContent = '⭐'.repeat(recipe.rating);
  document.getElementById("recipeModal").style.display = "block";
  displayComments(recipe.comments);
}
