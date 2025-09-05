let cardCont = document.querySelector(".card-container");



let url = "https://api.potterdb.com/v1/books";
async function getData() {
    let res = await fetch(url);
    let data = await res.json();
    data.data.forEach((data)=>{
        let cardDiv = document.createElement("div");
        cardDiv.classList.add("card");
        let imgDiv = document.createElement("div");
        imgDiv.classList.add("card-img");
        let img = document.createElement("img");
        img.src = data.attributes.cover;
        img.alt = "sample img";
        imgDiv.appendChild(img);
        cardDiv.appendChild(imgDiv);
        cardCont.appendChild(cardDiv);
        let cardTitle = document.createElement("div");
        cardTitle.classList.add("card-title");
        let titleHead = document.createElement("h1");
        titleHead.innerText = data.attributes.slug.replace(/-/g," ")
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
        cardTitle.appendChild(titleHead);
        cardDiv.appendChild(cardTitle);

        let carNav = document.createElement("div");
        carNav.classList.add("card-nav");
        let navHead1 = document.createElement("h2");
        navHead1.innerText = data.attributes.release_date.replace(/-/g,"/");
        carNav.appendChild(navHead1);
        // cardDiv.appendChild(carNav);
        let navHead2 = document.createElement("h2");
        navHead2.innerText = data.attributes.pages;
        carNav.appendChild(navHead2);
        let navHead3 = document.createElement("h2");
        navHead3.innerText = data.attributes.author;
        carNav.appendChild(navHead3);
        cardDiv.appendChild(carNav);

        let cardBtn = document.createElement("div");
        cardBtn.classList.add("card-btn");
        let btnAnc = document.createElement("a");
        btnAnc.innerHTML = "View Book";
        cardBtn.appendChild(btnAnc);
        cardDiv.appendChild(cardBtn);

    })
}
getData();