
function myMenuFunction(){
    var menuBth = document.getElementById("myNavMenu");

    if (menuBth.className ==="nav-menu") {
        myMenuFunctionBth.className += "responsive";
    } else {
        menuBth.className = "nav-menu";
           }
    }

    /*------ Dark Mode ------*/
const body = document.querySelector("body"),
  toggleSwitch = document.getElementById("toggle-switch"),
  moonIcon = document.getElementById("moon"),
  sunIcon = document.getElementById("sun");

toggleSwitch.addEventListener("click", () => {
  body.classList.toggle("dark");

  if (body.classList.contains("dark")) {
    moonIcon.style.display = "none";
    sunIcon.style.display = "inline";
  } else {
    moonIcon.style.display = "inline";
    sunIcon.style.display = "none";
  }
});

    /*---TypingEffect----*/
    var typingEffect = new Typed(".multiText", {
        strings: ["Designer...", "Coder...", "Devoloper..."],
        loop: true,
        typeSpeed: 100,
        backSpeed: 80,
        backDelay: 2000,
      });
      



