let auto = document.getElementById("auto")


let images=[
    "https://c8.alamy.com/comp/2M2H8X6/christmas-pudding-smoothie-or-milkshake-sweet-aromatic-creamy-smoothie-with-custard-vanilla-creme-anglaise-english-pudding-cake-crumble-dried-fruit-2M2H8X6.jpg",
    "https://images.stockcake.com/public/1/0/4/10476de6-a07d-42b8-a3e8-82a30431a77d_large/colorful-smoothie-selection-stockcake.jpg",
    "https://www.healthyfood.com/wp-content/uploads/2016/11/Carrot-cake-smoothie-bowl2800x1800-1024x658.jpg",
    "https://recipes.timesofindia.com/thumb/53205522.cms?width=1200&height=900",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxxxubkmTvtOIImr0DmyT5RuwzOxZuKKv6qQ&s",
    "https://www.allrecipes.com/thmb/NOwRnS7ruJqEi6JHJ1C1-jzEOCw=/364x242/filters:no_upscale():max_bytes(150000):strip_icc()/230537-cape-cod-cocktail-meatballs-VAT-001-4x3-43ba832b61174766bb917286334c8417.jpg"

]

let index=0

function update(){
    index++

    if(index>images.length-1){
        index=0
    }
    auto.src=images[index]
}
update()

setInterval(update,1000)



// let img  = document.querySelector("img")






document.addEventListener("DOMContentLoaded", () => {
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  document.querySelectorAll(".fav-icon").forEach(icon => {
    const id = icon.dataset.id;

    // Restore active state
    if (favorites.find(item => item.id === id)) {
      icon.classList.add("active");
      icon.classList.replace("bi-heart", "bi-heart-fill");
    }

    icon.addEventListener("click", () => {
      const item = {
        id: icon.dataset.id,
        name: icon.dataset.name,
        img: icon.dataset.img
      };

      if (favorites.find(f => f.id === item.id)) {
        // Remove favorite
        favorites = favorites.filter(f => f.id !== item.id);
        icon.classList.remove("active");
        icon.classList.replace("bi-heart-fill", "bi-heart");
      } else {
        // Add favorite
        favorites.push(item);
        icon.classList.add("active");
        icon.classList.replace("bi-heart", "bi-heart-fill");
      }

      localStorage.setItem("favorites", JSON.stringify(favorites));
    });
  });
});




















// ---------- LOCAL STORAGE KEY ----------
const STORAGE_KEY = "favourites";

// ---------- GET FAVOURITES ----------
function getFavourites() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

// ---------- SAVE FAVOURITES ----------
function saveFavourites(favs) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favs));
}

// ---------- TOGGLE FAVOURITE ----------
function toggleFavourite(icon) {
  // Find closest card (any parent div)
  const card = icon.closest("div");

  // Create unique ID using image + text
  const img = card.querySelector("img")?.src || "";
  const text = card.innerText.trim();

  const id = img + text;

  let favourites = getFavourites();

  if (favourites.includes(id)) {
    // Remove favourite
    favourites = favourites.filter(item => item !== id);
    icon.classList.remove("bi-heart-fill");
    icon.classList.add("bi-heart");
    icon.style.color = "";
  } else {
    // Add favourite
    favourites.push(id);
    icon.classList.remove("bi-heart");
    icon.classList.add("bi-heart-fill");
    icon.style.color = "red";
  }

  saveFavourites(favourites);
}

// ---------- LOAD FAVOURITES ON PAGE LOAD ----------
document.addEventListener("DOMContentLoaded", () => {
  const favourites = getFavourites();

  document.querySelectorAll(".fav-btn").forEach(icon => {
    const card = icon.closest("div");
    const img = card.querySelector("img")?.src || "";
    const text = card.innerText.trim();
    const id = img + text;

    if (favourites.includes(id)) {
      icon.classList.remove("bi-heart");
      icon.classList.add("bi-heart-fill");
      icon.style.color = "red";
    }
  });
});












// Search box Elements





// const searchBox = document.getElementById("searchBox");

// searchBox.addEventListener("keyup", function () {
//     const searchValue = searchBox.value.toLowerCase();

//     // select ALL recipe cards
//     const recipes = document.querySelectorAll(
//         ".cart2, .cart3, .cart4, .cart5, .cart6, .cart7, .chicken-card, .smoothie-card"
//     );

//     recipes.forEach(recipe => {
//         const recipeName = recipe.getAttribute("data-name");

//         if (recipeName && recipeName.toLowerCase().includes(searchValue)) {
//             recipe.style.display = "block";
//         } else {
//             recipe.style.display = "none";
//         }
//     });
// });











// Under Search box










const searchBox = document.getElementById("searchBox");
const searchResults = document.getElementById("searchResults");

const recipes = document.querySelectorAll(
    ".cart2, .cart3, .cart4, .cart5, .cart6, .cart7, .chicken-card, .smoothie-card"
);

searchBox.addEventListener("input", () => {
    const value = searchBox.value.toLowerCase();
    searchResults.innerHTML = "";

    if (value === "") {
        searchResults.style.display = "none";
        return;
    }

    let found = false;

    recipes.forEach(recipe => {
        const name = recipe.dataset.name;
        const link = recipe.dataset.link;

        if (name && name.toLowerCase().includes(value)) {
            found = true;

            const div = document.createElement("div");
            div.className = "search-item";
            div.textContent = name;

            div.onclick = () => {
                window.location.href = link;
            };

            searchResults.appendChild(div);
        }
    });

    searchResults.style.display = found ? "block" : "none";
});






