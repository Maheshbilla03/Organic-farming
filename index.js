function toggleMenu(){
  document.getElementById("navLinks").classList.toggle("active");
}

function orderNow(productName){
  alert("Thank you! Your order for " + productName + " has been received.");
}

function sendMessage(event){
  event.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let phone = document.getElementById("phone").value;
  let message = document.getElementById("message").value;

  if(name === "" || email === "" || phone === "" || message === ""){
    alert("Please fill all fields");
    return;
  }

  alert("Thank you " + name + "! Your message has been sent successfully.");

  event.target.reset();
}

window.addEventListener("scroll", function(){
  const navbar = document.querySelector(".navbar");

  if(window.scrollY > 60){
    navbar.style.background = "#09381a";
  }else{
    navbar.style.background = "rgba(9,56,26,0.95)";
  }
});