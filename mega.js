// More info about enabling, testing, and submitting mods: https://R74ncom.github.io/InfiniteChef-Mods/

// Add a basic ingredient using the 'fruit' ingredient as a base
addIngredient("apple",{
    color:"#ff1f40", //red
    type:"fruit" //will inherit all properties of the 'fruit' ingredient
});

// Add a detailed ingredient with custom Shape and other properties
// All Shape IDs can be found here: https://R74n.com/shapes/
// A list of properties can be found at the top of: https://R74n.com/cook/foodData.js
addIngredient("finished_apple",{ //ID should be lowercase with underscores
    color:"#ff1f40", //red
    innerColor:"#ffeda4", //beige
    type:"apple", ///type can be any other ingredient
    shape:"fruit_bipod_stem"
});

// Add ingredient with reactions
addIngredient("water",{
    type:"liquid",
    color:"#bfd8df",
    reactions: {
        meat: { set1:"broth" },
        vegetable: { set1:"broth", tempMin:60 }
    }
});

// Change attributes of existing ingredients
editIngredient("apple",{
    color:"#06b000" //green
});

// Add a simple recipe
addRecipe("batter+sugar","cake");

// Add a recipe only in Stack Mode
addRecipe("&stack:batter+sugar","pancake");

// Add a recipe that can't have any other ingredients
addRecipe("=bread+bread","nothing sandwich");

// Add a recipe with an optional ingredient
addRecipe("cake+sprinkles?+chocolate","chocolate cake");

// Add a simple tool to interact with ingredients
addTool("red_dyer", {
    func: function(placed) { placed.h = 0; },
    shape:"liquid"
})

// Add a tool with more properties
addTool("red_dyer", {
    func: function(placed) { placed.h = 0; },
    onSelect: function() { alert("Use on an ingredient to dye it red!"); },
    whileOn: function() { console.log("Dyer selected."); },
    onDeselect: function() { alert("Goodbye!"); },
    onClick: function(x,y) { console.log(x,y) },
    shape:"liquid",
    spin: true
})

(() => {
  // 1. Generates all 3-character alphanumeric combinations (0-9, a-z)
  function getAll3CharAlphanumeric() {
    const chars = "0123456789abcdefghijklmnopqrstuvwxyz";
    const combinations = [];

    for (let i = 0; i < chars.length; i++) {
      for (let j = 0; j < chars.length; j++) {
        for (let k = 0; k < chars.length; k++) {
          combinations.push(chars[i] + chars[j] + chars[k]);
        }
      }
    }

    return combinations.join("");
  }

  // 2. Define the "Mega" ingredient (adapt properties to your game's schema)
  const megaIngredient = {
    id: "mega",
    name: "Mega",
    type: "ingredient"
  };

  // Register into the game's global ingredient list/object if it exists
  window.ingredients = window.ingredients || [];
  window.ingredients.push(megaIngredient);

  // 3. Hook into the Submit button click
  function bindSubmitHandler() {
    // Matches a submit button by ID, type, or button text
    const submitBtn =
      document.querySelector('#submit, button[type="submit"], input[type="submit"]') ||
      Array.from(document.querySelectorAll("button")).find(
        (btn) => btn.textContent.trim().toLowerCase() === "submit"
      );

    if (!submitBtn) {
      console.warn("[Mega Mod] Submit button not found yet.");
      return;
    }

    submitBtn.addEventListener("click", () => {
      megaIngredient.name = getAll3CharAlphanumeric();
      console.log("[Mega Mod] Updated Mega name length:", megaIngredient.name.length);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindSubmitHandler);
  } else {
    bindSubmitHandler();
  }
})();
