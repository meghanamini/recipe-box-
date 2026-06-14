// --- Data layer -----------------------------------------------------

const STORAGE_KEY = "recipe-box-cards";

const TAB_COLORS = [
  "var(--mustard)",
  "var(--rust)",
  "var(--sage)",
  "var(--dusty-blue)",
];

const SAMPLE_RECIPES = [
  {
    id: "sample-pancakes",
    title: "Sunday Morning Pancakes",
    time: "25 min",
    servings: "4",
    tags: ["breakfast", "sweet", "family"],
    ingredients: [
      "1 1/2 cups flour",
      "2 tbsp sugar",
      "2 tsp baking powder",
      "1/2 tsp salt",
      "1 1/4 cups milk",
      "1 egg",
      "3 tbsp melted butter",
    ],
    steps: [
      "Whisk together flour, sugar, baking powder, and salt in a large bowl.",
      "In a separate bowl, beat the egg, then stir in milk and melted butter.",
      "Pour the wet ingredients into the dry ingredients and stir until just combined — a few lumps are fine.",
      "Heat a lightly greased pan or griddle over medium heat. Pour 1/4 cup batter per pancake.",
      "Cook until bubbles form on the surface, then flip and cook until golden on the other side.",
      "Serve warm with butter and maple syrup.",
    ],
    notes: "Add a handful of blueberries to the batter for a fruity version. Leftover batter keeps in the fridge overnight.",
  },
  {
    id: "sample-pasta",
    title: "Weeknight Garlic Butter Pasta",
    time: "20 min",
    servings: "2",
    tags: ["dinner", "quick", "vegetarian"],
    ingredients: [
      "200g spaghetti",
      "4 tbsp butter",
      "4 cloves garlic, minced",
      "1/2 tsp chili flakes",
      "1/4 cup parmesan, grated",
      "Fresh parsley, chopped",
      "Salt and pepper",
    ],
    steps: [
      "Cook spaghetti in salted boiling water until al dente. Reserve 1/2 cup of pasta water before draining.",
      "Melt butter in a large pan over medium-low heat. Add garlic and chili flakes, cook until fragrant (about 1 minute).",
      "Add the drained pasta to the pan along with a splash of pasta water. Toss to coat.",
      "Stir in parmesan and parsley. Season with salt and pepper to taste.",
      "Serve immediately with extra parmesan on top.",
    ],
    notes: "Great base recipe — add grilled chicken, shrimp, or roasted veggies to make it a full meal.",
  },
];

function loadRecipes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_RECIPES));
      return [...SAMPLE_RECIPES];
    }
    return JSON.parse(raw);
  } catch (e) {
    console.error("Failed to load recipes, starting fresh.", e);
    return [...SAMPLE_RECIPES];
  }
}

function saveRecipes(recipes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes));
}

// --- State ------------------------------------------------------------

let recipes = loadRecipes();
let selectedId = recipes[0] ? recipes[0].id : null;
let editingId = null; // null = adding new, otherwise editing existing
let searchTerm = "";

// --- Elements -----------------------------------------------------------

const recipeListEl = document.getElementById("recipeList");
const searchInput = document.getElementById("searchInput");
const addBtn = document.getElementById("addBtn");

const emptyState = document.getElementById("emptyState");
const recipeCard = document.getElementById("recipeCard");
const cardTab = document.getElementById("cardTab");
const cardTitle = document.getElementById("cardTitle");
const cardTime = document.getElementById("cardTime");
const cardServings = document.getElementById("cardServings");
const cardTags = document.getElementById("cardTags");
const cardIngredients = document.getElementById("cardIngredients");
const cardSteps = document.getElementById("cardSteps");
const cardNotes = document.getElementById("cardNotes");
const cardNotesText = document.getElementById("cardNotesText");
const editBtn = document.getElementById("editBtn");
const deleteBtn = document.getElementById("deleteBtn");

const formOverlay = document.getElementById("formOverlay");
const recipeForm = document.getElementById("recipeForm");
const formTitle = document.getElementById("formTitle");
const cancelBtn = document.getElementById("cancelBtn");

const fTitle = document.getElementById("fTitle");
const fTime = document.getElementById("fTime");
const fServings = document.getElementById("fServings");
const fTags = document.getElementById("fTags");
const fIngredients = document.getElementById("fIngredients");
const fSteps = document.getElementById("fSteps");
const fNotes = document.getElementById("fNotes");

// --- Helpers ------------------------------------------------------------

function tabColorFor(id) {
  // Stable color per recipe, based on id hash
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  return TAB_COLORS[hash % TAB_COLORS.length];
}

function filteredRecipes() {
  const term = searchTerm.trim().toLowerCase();
  if (!term) return recipes;
  return recipes.filter((r) => {
    const haystack = [
      r.title,
      ...(r.tags || []),
      ...(r.ingredients || []),
    ].join(" ").toLowerCase();
    return haystack.includes(term);
  });
}

// --- Rendering ------------------------------------------------------------

function renderList() {
  const list = filteredRecipes();
  recipeListEl.innerHTML = "";

  if (list.length === 0) {
    const li = document.createElement("li");
    li.className = "empty-msg";
    li.textContent = searchTerm
      ? "No cards match your search."
      : "Your box is empty. Add your first recipe card.";
    recipeListEl.appendChild(li);
    return;
  }

  list.forEach((r) => {
    const li = document.createElement("li");
    li.style.setProperty("--tab-color", tabColorFor(r.id));
    if (r.id === selectedId) li.classList.add("active");

    const titleEl = document.createElement("span");
    titleEl.className = "r-title";
    titleEl.textContent = r.title;

    const subEl = document.createElement("span");
    subEl.className = "r-sub";
    subEl.textContent = (r.tags && r.tags.length) ? r.tags.join(" · ") : "untagged";

    li.appendChild(titleEl);
    li.appendChild(subEl);

    li.addEventListener("click", () => {
      selectedId = r.id;
      renderList();
      renderCard();
    });

    recipeListEl.appendChild(li);
  });
}

function renderCard() {
  const recipe = recipes.find((r) => r.id === selectedId);

  if (!recipe) {
    emptyState.classList.remove("hidden");
    recipeCard.classList.add("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  recipeCard.classList.remove("hidden");

  const color = tabColorFor(recipe.id);
  recipeCard.style.setProperty("--tab-color", color);

  cardTab.textContent = (recipe.tags && recipe.tags[0]) || "";
  cardTitle.textContent = recipe.title;
  cardTime.textContent = recipe.time || "";
  cardServings.textContent = recipe.servings ? `serves ${recipe.servings}` : "";

  cardTags.innerHTML = "";
  (recipe.tags || []).forEach((tag) => {
    const span = document.createElement("span");
    span.textContent = tag;
    cardTags.appendChild(span);
  });

  cardIngredients.innerHTML = "";
  (recipe.ingredients || []).forEach((ing) => {
    const li = document.createElement("li");
    li.textContent = ing;
    cardIngredients.appendChild(li);
  });

  cardSteps.innerHTML = "";
  (recipe.steps || []).forEach((step) => {
    const li = document.createElement("li");
    li.textContent = step;
    cardSteps.appendChild(li);
  });

  if (recipe.notes && recipe.notes.trim()) {
    cardNotes.classList.remove("hidden");
    cardNotesText.textContent = recipe.notes;
  } else {
    cardNotes.classList.add("hidden");
  }
}

// --- Form handling ------------------------------------------------------------

function openForm(recipe = null) {
  editingId = recipe ? recipe.id : null;
  formTitle.textContent = recipe ? "Edit recipe card" : "New recipe card";

  fTitle.value = recipe ? recipe.title : "";
  fTime.value = recipe ? recipe.time || "" : "";
  fServings.value = recipe ? recipe.servings || "" : "";
  fTags.value = recipe ? (recipe.tags || []).join(", ") : "";
  fIngredients.value = recipe ? (recipe.ingredients || []).join("\n") : "";
  fSteps.value = recipe ? (recipe.steps || []).join("\n") : "";
  fNotes.value = recipe ? recipe.notes || "" : "";

  formOverlay.classList.remove("hidden");
  fTitle.focus();
}

function closeForm() {
  formOverlay.classList.add("hidden");
  recipeForm.reset();
  editingId = null;
}

function linesToArray(text) {
  return text
    .split("\n")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

function tagsToArray(text) {
  return text
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter((s) => s.length > 0);
}

recipeForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = {
    title: fTitle.value.trim(),
    time: fTime.value.trim(),
    servings: fServings.value.trim(),
    tags: tagsToArray(fTags.value),
    ingredients: linesToArray(fIngredients.value),
    steps: linesToArray(fSteps.value),
    notes: fNotes.value.trim(),
  };

  if (!data.title) return;

  if (editingId) {
    const idx = recipes.findIndex((r) => r.id === editingId);
    if (idx !== -1) recipes[idx] = { ...recipes[idx], ...data };
    selectedId = editingId;
  } else {
    const id = "recipe-" + Date.now();
    recipes.push({ id, ...data });
    selectedId = id;
  }

  saveRecipes(recipes);
  closeForm();
  renderList();
  renderCard();
});

cancelBtn.addEventListener("click", closeForm);
formOverlay.addEventListener("click", (e) => {
  if (e.target === formOverlay) closeForm();
});

// --- Top-level actions ------------------------------------------------------------

addBtn.addEventListener("click", () => openForm(null));

editBtn.addEventListener("click", () => {
  const recipe = recipes.find((r) => r.id === selectedId);
  if (recipe) openForm(recipe);
});

deleteBtn.addEventListener("click", () => {
  const recipe = recipes.find((r) => r.id === selectedId);
  if (!recipe) return;
  const confirmed = confirm(`Delete "${recipe.title}"? This can't be undone.`);
  if (!confirmed) return;

  recipes = recipes.filter((r) => r.id !== selectedId);
  saveRecipes(recipes);
  selectedId = recipes[0] ? recipes[0].id : null;
  renderList();
  renderCard();
});

searchInput.addEventListener("input", (e) => {
  searchTerm = e.target.value;
  renderList();
  // If the currently selected recipe is filtered out, select first visible
  const visible = filteredRecipes();
  if (!visible.find((r) => r.id === selectedId)) {
    selectedId = visible[0] ? visible[0].id : null;
    renderCard();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !formOverlay.classList.contains("hidden")) {
    closeForm();
  }
});

// --- Init ------------------------------------------------------------

renderList();
renderCard();
