function toggleMenu(){
  document.getElementById("sidebar").classList.toggle("active");
}

const menuLinks = document.querySelectorAll(".sidebar a");

menuLinks.forEach(link => {
  link.addEventListener("click", function(e){

    if(this.getAttribute("href") === "index.html"){
      return;
    }

    e.preventDefault();

    menuLinks.forEach(item => item.classList.remove("active"));
    this.classList.add("active");

    let pageName = this.innerText.trim();

    document.querySelector(".topbar h1").innerText = pageName;

    if(pageName === "Dashboard"){
      document.querySelector(".topbar p").innerText = "Organic farming management dashboard";
    }
    else if(pageName === "Products"){
      document.querySelector(".topbar p").innerText = "Manage all organic products";
    }
    else if(pageName === "Orders"){
      document.querySelector(".topbar p").innerText = "View and track customer orders";
    }
    else if(pageName === "Delivery"){
      document.querySelector(".topbar p").innerText = "Manage delivery cities and drivers";
    }
    else if(pageName === "Customers"){
      document.querySelector(".topbar p").innerText = "View happy customer details";
    }
    else if(pageName === "Settings"){
      document.querySelector(".topbar p").innerText = "Update dashboard settings";
    }

    document.getElementById("sidebar").classList.remove("active");
  });
});