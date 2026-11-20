"use strict";

let avatar = document.getElementById("avatar");
let name = document.getElementById("name");
let toggle = document.getElementById("toggle-btn");
let description = document.getElementById("description");

toggle.addEventListener("click", function () {

    let isHero = document.body.classList.contains("hero");

    if (isHero) {

        document.body.classList.replace("hero", "villain");

        name.textContent = "Shadow Villain";
        description.textContent = "Tryb: Villain";
        avatar.src = "https://api.dicebear.com/9.x/adventurer/svg?seed=lady gaga";

    } else {

        document.body.classList.replace("villain", "hero");

        name.textContent = "Shadow hero";
        description.textContent = "Tryb: hero";
        avatar.src = "https://api.dicebear.com/9.x/adventurer/svg?seed=PRZEMEK";

    }

});