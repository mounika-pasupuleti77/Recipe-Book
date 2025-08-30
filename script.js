const recipes = [
{ name: "Paneer Butter Masala", category: "veg", process: "1. Fry onions and tomatoes. 2. Blend into gravy. 3. Add paneer cubes and spices. 4. Cook for 5 mins and serve hot." },
{ name: "Veg Biryani", category: "veg", process: "1. Cook rice till 70%. 2. Fry vegetables with spices. 3. Layer rice and veggies. 4. Cook on low flame for 15 mins." },
{ name: "Chicken Curry", category: "nonveg", process: "1. Marinate chicken with spices. 2. Fry onions and tomatoes. 3. Add chicken and water. 4. Cook until tender." },
{ name: "Fish Fry", category: "nonveg", process: "1. Marinate fish with turmeric, chili, and salt. 2. Heat oil. 3. Shallow fry fish on medium flame. 4. Serve with lemon." },
{ name: "Dal Tadka", category: "veg", process: "1. Boil dal with turmeric. 2. Fry garlic, chili, and cumin in ghee. 3. Mix tadka with dal. 4. Serve with rice." },
{ name: "Chole Bhature", category: "veg", process: "1. Soak chickpeas overnight. 2. Cook with onions, tomatoes, and masalas. 3. Make bhature dough, roll and deep fry. 4. Serve hot." },
{ name: "Egg Curry", category: "nonveg", process: "1. Boil eggs. 2. Prepare onion-tomato gravy. 3. Add boiled eggs and cook for 5 mins. 4. Garnish with coriander." },
{ name: "Pasta Alfredo", category: "veg", process: "1. Boil pasta. 2. Make sauce with butter, garlic, cream, and cheese. 3. Mix pasta with sauce. 4. Serve warm." },
];


// Render recipes with filter
function renderRecipes() {
const category = document.getElementById('filterCategory').value;
const recipeList = document.getElementById('recipeList');
recipeList.innerHTML = '';


recipes.filter(r => category === 'all' || r.category === category)
.forEach(r => {
const card = document.createElement('div');
card.className = 'card';
card.innerHTML = `<h3>${r.name}</h3><p><strong>Category:</strong> ${r.category}</p><p><strong>Process:</strong> ${r.process}</p><button onclick="addFavorite('${r.name}')">❤️ Add to Favorites</button>`;
recipeList.appendChild(card);
});
}
// ===== Add to Favorites =====
function addFavorite(name) {
  let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

  // get full recipe object
  const recipe = recipes.find(r => r.name === name);

  // only add if not already present
  if (!favorites.some(f => f.name === recipe.name)) {
    favorites.push(recipe);
    localStorage.setItem('favorites', JSON.stringify(favorites));
    alert(`${name} added to favorites!`);
  } else {
    alert(`${name} is already in favorites.`);
  }
}

// ===== Load Favorites =====
function loadFavorites() {
  const favList = document.getElementById('favList');
  if (!favList) return; // run only on favorites.html

  favList.innerHTML = '';

  let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

  if (favorites.length === 0) {
    favList.innerHTML = "<p>No favorites yet. Go add some recipes!</p>";
    return;
  }

  favorites.forEach((f, index) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <h3>${f.name}</h3>
      <p><strong>Category:</strong> ${f.category}</p>
      <p><strong>Process:</strong> ${f.process}</p>
      <button onclick="removeFavorite(${index})">❌ Remove</button>
    `;
    favList.appendChild(card);
  });
}

// ===== Remove from Favorites =====
function removeFavorite(index) {
  let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
  favorites.splice(index, 1); // remove one item
  localStorage.setItem('favorites', JSON.stringify(favorites));
  loadFavorites(); // refresh UI
}

// ===== Auto-run on Favorites Page =====
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById('favList')) {
    loadFavorites();
  }
});
