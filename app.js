
// ================== Recipe Data (IMMUTABLE) ==================
const recipes = [
  {
    id: 1,
    title: "Classic Spaghetti Carbonara",
    time: 25,
    difficulty: "easy",
    description: "A creamy Italian pasta dish made with eggs, cheese, pancetta, and black pepper.",
    category: "pasta"
  },
  {
    id: 2,
    title: "Chicken Tikka Masala",
    time: 45,
    difficulty: "medium",
    description: "Tender chicken pieces in a creamy, spiced tomato sauce.",
    category: "curry"
  },
  {
    id: 3,
    title: "Homemade Croissants",
    time: 180,
    difficulty: "hard",
    description: "Buttery, flaky French pastries that require patience but deliver amazing results.",
    category: "baking"
  },
  {
    id: 4,
    title: "Greek Salad",
    time: 15,
    difficulty: "easy",
    description: "Fresh vegetables, feta cheese, and olives tossed in olive oil and herbs.",
    category: "salad"
  },
  {
    id: 5,
    title: "Beef Wellington",
    time: 120,
    difficulty: "hard",
    description: "Tender beef fillet coated with mushroom duxelles and wrapped in puff pastry.",
    category: "meat"
  },
  {
    id: 6,
    title: "Vegetable Stir Fry",
    time: 20,
    difficulty: "easy",
    description: "Colorful mixed vegetables cooked quickly in a savory sauce.",
    category: "vegetarian"
  },
  {
    id: 7,
    title: "Pad Thai",
    time: 30,
    difficulty: "medium",
    description: "Thai stir-fried noodles with shrimp, peanuts, and tangy tamarind sauce.",
    category: "noodles"
  },
  {
    id: 8,
    title: "Margherita Pizza",
    time: 60,
    difficulty: "medium",
    description: "Classic Italian pizza with fresh mozzarella, tomatoes, and basil.",
    category: "pizza"
  }
];

// ================== DOM Elements ==================
const recipeContainer = document.querySelector("#recipe-container");
const filterButtons = document.querySelectorAll(".filters button");
const sortButtons = document.querySelectorAll(".sorts button");

// ================== App State ==================
let currentFilter = "all";
let currentSort = "none";

// ================== Pure Functions ==================

// Create ONE recipe card
const createRecipeCard = (recipe) => `
  <div class="recipe-card" data-id="${recipe.id}">
    <h3>${recipe.title}</h3>

    <div class="recipe-meta">
      <span>⏱️ ${recipe.time} min</span>
      <span class="difficulty ${recipe.difficulty}">
        ${recipe.difficulty}
      </span>
    </div>

    <p>${recipe.description}</p>
  </div>
`;

// Filter logic
const filterRecipes = (recipes, filter) => {
  if (filter === "all") return recipes;

  if (filter === "quick") {
    return recipes.filter(r => r.time <= 30);
  }

  return recipes.filter(r => r.difficulty === filter);
};

// Sort logic
const sortRecipes = (recipes, sortType) => {
  if (sortType === "name") {
    return [...recipes].sort((a, b) =>
      a.title.localeCompare(b.title)
    );
  }

  if (sortType === "time") {
    return [...recipes].sort((a, b) => a.time - b.time);
  }

  return recipes;
};

// ================== Render ==================
const renderRecipes = (recipesToRender) => {
  recipeContainer.innerHTML = recipesToRender
    .map(createRecipeCard)
    .join("");
};

// ================== Update Display ==================
const updateDisplay = () => {
  const filtered = filterRecipes(recipes, currentFilter);
  const sorted = sortRecipes(filtered, currentSort);
  renderRecipes(sorted);
};

// ================== Event Listeners ==================

// Filters
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    button.classList.add("active");

    currentFilter = button.dataset.filter;
    updateDisplay();
  });
});

// Sorting
sortButtons.forEach(button => {
  button.addEventListener("click", () => {
    sortButtons.forEach(b => b.classList.remove("active"));
    button.classList.add("active");

    currentSort = button.dataset.sort;
    updateDisplay();
  });
});

// ================== Initial Render ==================
updateDisplay();
