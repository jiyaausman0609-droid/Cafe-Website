// ================= MENU FILTER =================

const filterButtons = document.querySelectorAll(".filter-btn");
const menuItems = document.querySelectorAll(".menu-item");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        // Remove active class from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Add active class to clicked button
        button.classList.add("active");

        // Get selected category
        const filterValue = button.getAttribute("data-filter");

        // Show or hide menu items
        menuItems.forEach(item => {

            const itemCategory = item.getAttribute("data-category");

            if (filterValue === "all" || filterValue === itemCategory) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }

        });
    });
});

// ================= CONTACT FORM =================

const contactForm = document.querySelector(".contact-form form");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        alert("Thank you for contacting Bean & Bliss Café. We will get back to you soon.");

        contactForm.reset();

    });

}