function toggleMenu(){
  document.getElementById("navLinks").classList.toggle("active");
}

function filterGallery(category, btn){
  let cards = document.querySelectorAll(".gallery-card");
  let buttons = document.querySelectorAll(".filter-buttons button");

  buttons.forEach(button => button.classList.remove("active"));
  btn.classList.add("active");

  cards.forEach(card => {
    card.classList.remove("hide");
    card.style.animation = "none";

    if(category !== "all" && !card.classList.contains(category)){
      card.classList.add("hide");
    }else{
      setTimeout(() => {
        card.style.animation = "zoomIn .7s ease forwards";
      }, 50);
    }
  });
}

function openLightbox(button){
  let card = button.closest(".gallery-card");
  let img = card.querySelector("img").src;

  document.getElementById("lightboxImg").src = img;
  document.getElementById("lightbox").classList.add("active");
}

function closeLightbox(){
  document.getElementById("lightbox").classList.remove("active");
}

document.getElementById("lightbox").addEventListener("click", function(e){
  if(e.target.id === "lightbox"){
    closeLightbox();
  }
});