function toggleMenu(){
  document.getElementById("navLinks").classList.toggle("active");
}

function sendMessage(event){
  event.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let service = document.getElementById("service").value;
  let message = document.getElementById("message").value.trim();

  if(name === "" || email === "" || phone === "" || service === "" || message === ""){
    alert("Please fill all fields");
    return;
  }

  alert("Thank you " + name + "! Your message has been sent successfully.");

  document.querySelector(".contact-form").reset();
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