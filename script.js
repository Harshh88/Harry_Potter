let hamBurger = document.querySelector(".nav-ham");
let hiddenNav = document.querySelector(".main-image ul");
let books = document.querySelectorAll(".books");


let imgChng = false;
hamBurger.addEventListener("click",()=>{
    let icon = document.querySelector(".nav-ham img");
    if(imgChng === false){
        icon.src = "/assests/icons8-close.svg";
        hiddenNav.style.display = "inline-block";
        imgChng = true;
    }else{
        icon.src = "/assests/icons8-menu.svg";
        hiddenNav.style.display = "none";
        imgChng = false;
    }
    
});

books.forEach((btn)=>{
    btn.addEventListener("click",()=>{
        setTimeout(()=>{
            window.location.href = "books.html";
        },3000)
    })
})
