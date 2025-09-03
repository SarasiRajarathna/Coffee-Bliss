function displayMessage() {
    alert("Thank you for visiting Coffee Bliss!");
}

function openLightbox(img) {
    document.getElementById('lightbox').style.display = "flex";
    document.getElementById('lightbox-img').src = img.src;
}

function closeLightbox() {
    document.getElementById('lightbox').style.display = "none";
}

