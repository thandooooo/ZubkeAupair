document.addEventListener("DOMContentLoaded", function() {
    const searchBtn = document.querySelector(".search-btn");
    const headerActions = document.querySelector(".header-actions");

    searchBtn.addEventListener("click", function() {
        headerActions.classList.toggle("active");
    });
});

document.addEventListener("DOMContentLoaded", function() {
    var swiper = new Swiper(".mySwiper", {
      loop: true, // Enables infinite loop
      autoplay: {
        delay: 3000, // Auto-slide every 3 seconds
        disableOnInteraction: false,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      effect: "slide", // Change to "fade", "cube", "coverflow", etc.
    });
  });

  document.addEventListener("DOMContentLoaded", function () {
    const cards = document.querySelectorAll(".feature-card");

    cards.forEach((card) => {
        card.addEventListener("click", function () {
            this.classList.toggle("flipped");
        }); 
    });
});
 
/* FAQ Toggle Functionality */
document.querySelectorAll(".faq-title").forEach(button => {
  button.addEventListener("click", () => {
      const faqItem = button.parentElement;
      faqItem.classList.toggle("active");
  });
});