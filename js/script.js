function showMessage() {
    alert("Welcome to MugguMitra!");
}

// Contact Form
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;

    alert("Thank you, " + name +
          "! Your enquiry has been received.");

    contactForm.reset();
});

// Image Preview
const modal = document.getElementById("imageModal");
const preview = document.getElementById("previewImage");
const closeModal = document.getElementById("closeModal");

const allImages = document.querySelectorAll(
    ".gallery img, .card img, .hero img"
);

allImages.forEach(function(img) {
    img.addEventListener("click", function() {
        modal.style.display = "flex";
        preview.src = img.src;
        preview.alt = img.alt;
    });
});

closeModal.addEventListener("click", function() {
    modal.style.display = "none";
});

modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});