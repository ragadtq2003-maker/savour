
// =================================
// 1. Mobile Navigation
// =================================

const menuToggle = document.querySelector(".menu-toggle");

const navigation = document.querySelector("#navigation");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navigation.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close menu" : "Open menu"
        );

    });

}


// =================================
// 2. Daily Coffee Selection
// =================================

const dailyDrinks = [

    {
        name: "Cappuccino",
        description: "Espresso topped with creamy milk foam.",
        price: "$4.00",
        image: "Cappuccino.jpg"
    },

    {
        name: "Espresso",
        description: "A small cup with a bold, rich flavour.",
        price: "$3.00",
        image: "espresso.webp"
    },

    {
        name: "Iced Latte",
        description: "Chilled espresso with silky milk.",
        price: "$4.50",
        image: "iced-latte.jpg"
    },

    {
        name: "Flat White",
        description: "A smooth balance of espresso and milk.",
        price: "$4.00",
        image: "flat-white.jpg"
    },

    {
        name: "Iced Mocha",
        description: "A refreshing blend of coffee and chocolate.",
        price: "$5.50",
        image: "iced-mocha.jpeg"
    }

];

const dailyImage = document.getElementById("daily-image");

if (dailyImage) {

    const today = new Date();

    const day = Math.floor(
        Date.UTC(
            today.getFullYear(),
            today.getMonth(),
            today.getDate()
        ) / 86400000
    );

    const index = day % dailyDrinks.length;

    const drink = dailyDrinks[index];

    dailyImage.src = "images/" + drink.image;

    dailyImage.alt = drink.name;

    document.getElementById("daily-name").textContent =
        drink.name;

    document.getElementById("daily-description").textContent =
        drink.description;

    document.getElementById("daily-price").textContent =
        drink.price;

}


// =================================
// 3. Contact Form Validation
// =================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const message = document.getElementById("message").value.trim();

        const formMessage = document.getElementById("formMessage");

        if (name === "" || message === "") {

            formMessage.textContent =
                "Please complete all required fields.";

            return;

        }

        formMessage.textContent =
            "Thank you, " + name +
            "! Your demo form has been validated successfully.";

        contactForm.reset();

    });

}
