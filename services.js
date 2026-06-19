function toggleMenu(){
  document.getElementById("navLinks").classList.toggle("active");
}

function selectPlan(planName){
  alert(planName + " plan selected successfully!");
}

function toggleFaq(element){
  let item = element.parentElement;
  item.classList.toggle("active");

  let icon = element.querySelector("i");

  if(item.classList.contains("active")){
    icon.classList.remove("fa-plus");
    icon.classList.add("fa-minus");
  }else{
    icon.classList.remove("fa-minus");
    icon.classList.add("fa-plus");
  }
}