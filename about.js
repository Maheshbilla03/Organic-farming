function toggleMenu(){
  document.getElementById("navLinks").classList.toggle("active");
}

/* Counter Animation */
let counters = document.querySelectorAll(".count");
let started = false;

function startCounter(){
  counters.forEach(counter => {
    let target = +counter.getAttribute("data-count");
    let count = 0;
    let speed = target / 100;

    let update = setInterval(() => {
      count += speed;

      if(count >= target){
        counter.innerText = target + "+";
        clearInterval(update);
      }else{
        counter.innerText = Math.floor(count) + "+";
      }
    }, 20);
  });
}

window.addEventListener("scroll", () => {
  let stats = document.querySelector(".stats");

  if(stats){
    let statsTop = stats.offsetTop - window.innerHeight + 100;

    if(window.scrollY > statsTop && started === false){
      started = true;
      startCounter();
    }
  }
});