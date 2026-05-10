/* =========================================================
   ALMERIA RP MDT SYSTEM
========================================================= */

const articles = [

/* =========================================================
   CAPITULO IV
========================================================= */

{
    id: "4.0",
    title: "Artículo 4.0",
    description: "Posesión de arma ilegal",
    fine: 500,
    jail: 1,
    points: 0,
    icon: "fa-gun"
},

{
    id: "4.0.1",
    title: "Artículo 4.0.1",
    description: "Posesión de armas sin licencia",
    fine: 1350,
    jail: 3,
    points: 0,
    icon: "fa-shield"
},

{
    id: "4.1",
    title: "Artículo 4.1",
    description: "Uso indebido de armas sin licencia",
    fine: 6500,
    jail: 12,
    points: 0,
    icon: "fa-burst"
},

{
    id: "4.1.1",
    title: "Artículo 4.1.1",
    description: "Uso indebido de armas",
    fine: 7500,
    jail: 15,
    points: 0,
    icon: "fa-crosshairs"
},

{
    id: "4.2",
    title: "Artículo 4.2",
    description: "Posesión de armas con intenciones de contrabando",
    fine: 10000,
    jail: 36,
    points: 0,
    icon: "fa-box"
},

{
    id: "4.2.1",
    title: "Artículo 4.2.1",
    description: "Contrabando de armas",
    fine: 250575,
    jail: 60,
    points: 0,
    icon: "fa-truck-fast"
},

{
    id: "4.2.1.1",
    title: "Artículo 4.2.1.1",
    description: "Compra de armas de contrabando",
    fine: 4500,
    jail: 5,
    points: 0,
    icon: "fa-cart-shopping"
},

{
    id: "4.3",
    title: "Artículo 4.3",
    description: "Iniciar un tiroteo con algún arma",
    fine: 55675,
    jail: 48,
    points: 0,
    icon: "fa-fire"
},

{
    id: "4.4",
    title: "Artículo 4.4",
    description: "Iniciar un disturbio con un arma",
    fine: 1250,
    jail: 4,
    points: 0,
    icon: "fa-triangle-exclamation"
},

{
    id: "4.5",
    title: "Artículo 4.5",
    description: "Posesión de estupefacientes",
    fine: 5000,
    jail: 24,
    points: 0,
    icon: "fa-capsules"
},

{
    id: "4.5.1",
    title: "Artículo 4.5.1",
    description: "Posesión de estupefacientes con intenciones de contrabando",
    fine: 15000,
    jail: 84,
    points: 0,
    icon: "fa-suitcase"
},

{
    id: "4.5.2",
    title: "Artículo 4.5.2",
    description: "Contrabando de estupefacientes",
    fine: 50000,
    jail: 120,
    points: 0,
    icon: "fa-warehouse"
},

{
    id: "4.5.3",
    title: "Artículo 4.5.3",
    description: "Compra de estupefacientes",
    fine: 15000,
    jail: 24,
    points: 0,
    icon: "fa-money-bill"
},

{
    id: "4.5.4",
    title: "Artículo 4.5.4",
    description: "Consumición de estupefacientes",
    fine: 1500,
    jail: 12,
    points: 0,
    icon: "fa-smoking"
},

{
    id: "4.5.5",
    title: "Artículo 4.5.5",
    description: "Ir bajo efectos de estupefacientes",
    fine: 1500,
    jail: 6,
    points: 0,
    icon: "fa-skull"
},

{
    id: "4.6",
    title: "Artículo 4.6",
    description: "Consumición de bebidas alcohólicas en vía pública",
    fine: 400,
    jail: 24,
    points: 0,
    icon: "fa-beer-mug-empty"
},

{
    id: "4.6.1",
    title: "Artículo 4.6.1",
    description: "Consumición de bebidas alcohólicas siendo menor",
    fine: 650,
    jail: 24,
    points: 0,
    icon: "fa-wine-glass"
},

{
    id: "4.6.2",
    title: "Artículo 4.6.2",
    description: "Ir bajo efectos de bebidas alcohólicas",
    fine: 500,
    jail: 24,
    points: 0,
    icon: "fa-champagne-glasses"
}

];

/* =========================================================
   STATE
========================================================= */

let selectedArticles = [];
let totalFine = 0;
let totalJail = 0;
let totalPoints = 0;

/* =========================================================
   DOM
========================================================= */

const articlesContainer =
document.getElementById("articlesContainer");

const selectedContainer =
document.getElementById("selectedArticles");

const totalFineElement =
document.getElementById("totalFine");

const totalJailElement =
document.getElementById("totalJail");

const licensePoints =
document.getElementById("licensePoints");

const searchInput =
document.getElementById("searchInput");

/* =========================================================
   INITIALIZE
========================================================= */

window.addEventListener(
    "DOMContentLoaded",
    () => {

        renderArticles(articles);

        startClock();

        initializeButtons();

        animateEntrance();
    }
);

/* =========================================================
   CLOCK
========================================================= */

function startClock(){

    updateClock();

    setInterval(updateClock,1000);
}

function updateClock(){

    const now = new Date();

    const date =
    now.toLocaleDateString("es-ES");

    const time =
    now.toLocaleTimeString("es-ES");

    document.getElementById("currentDate")
    .innerText = date;

    document.getElementById("currentTime")
    .innerText = time;
}

/* =========================================================
   RENDER ARTICLES
========================================================= */

function renderArticles(data){

    articlesContainer.innerHTML = "";

    data.forEach(article => {

        const card =
        document.createElement("div");

        card.className =
        "article-card";

        card.innerHTML = `

        <div class="article-left">

            <div class="article-icon">
                <i class="fa-solid ${article.icon}"></i>
            </div>

            <div class="article-info">

                <h3>${article.title}</h3>

                <p>${article.description}</p>

                <div class="article-stats">

                    <div class="stat-pill">
                        <i class="fa-solid fa-euro-sign"></i>
                        €${formatNumber(article.fine)}
                    </div>

                    <div class="stat-pill">
                        <i class="fa-solid fa-handcuffs"></i>
                        ${article.jail} meses
                    </div>

                </div>

            </div>

        </div>

        <button
            class="add-btn"
            onclick="addArticle('${article.id}')"
        >

            <i class="fa-solid fa-plus"></i>
            Añadir

        </button>

        `;

        articlesContainer.appendChild(card);

    });

}

/* =========================================================
   ADD ARTICLE
========================================================= */

function addArticle(id){

    const article =
    articles.find(a => a.id === id);

    if(!article) return;

    selectedArticles.push(article);

    totalFine += article.fine;
    totalJail += article.jail;
    totalPoints += article.points;

    updateSummary();

    playClick();

    showNotification(
        `${article.title} añadido`
    );
}

/* =========================================================
   REMOVE ARTICLE
========================================================= */

function removeArticle(index){

    const article =
    selectedArticles[index];

    totalFine -= article.fine;
    totalJail -= article.jail;
    totalPoints -= article.points;

    selectedArticles.splice(index,1);

    updateSummary();

    playClick();
}

/* =========================================================
   UPDATE SUMMARY
========================================================= */

function updateSummary(){

    selectedContainer.innerHTML = "";

    selectedArticles.forEach((article,index)=>{

        const card =
        document.createElement("div");

        card.className =
        "selected-card";

        card.innerHTML = `

        <div class="selected-top">

            <h3>${article.title}</h3>

            <button
                class="remove-btn"
                onclick="removeArticle(${index})"
            >
                <i class="fa-solid fa-xmark"></i>
            </button>

        </div>

        <p>${article.description}</p>

        <div class="selected-stats">

            <span>
                <i class="fa-solid fa-euro-sign"></i>
                €${formatNumber(article.fine)}
            </span>

            <span>
                <i class="fa-solid fa-handcuffs"></i>
                ${article.jail} meses
            </span>

        </div>

        `;

        selectedContainer.appendChild(card);

    });

    totalFineElement.innerText =
    `€${formatNumber(totalFine)}`;

    totalJailElement.innerText =
    `${totalJail}M`;

    updateLicensePoints();
}

/* =========================================================
   LICENSE POINTS
========================================================= */

function updateLicensePoints(){

    const remaining =
    Math.max(0,15 - totalPoints);

    licensePoints.innerText =
    `${remaining} / 15`;
}

/* =========================================================
   CLEAR ALL
========================================================= */

function clearAll(){

    selectedArticles = [];

    totalFine = 0;
    totalJail = 0;
    totalPoints = 0;

    updateSummary();

    showNotification(
        "Condena reiniciada"
    );
}

/* =========================================================
   SEARCH
========================================================= */

searchInput.addEventListener(
    "input",
    e => {

        const value =
        e.target.value.toLowerCase();

        const filtered =
        articles.filter(article =>

            article.title
            .toLowerCase()
            .includes(value)

            ||

            article.description
            .toLowerCase()
            .includes(value)
        );

        renderArticles(filtered);
    }
);

/* =========================================================
   FORMAT NUMBER
========================================================= */

function formatNumber(num){

    return num.toLocaleString("es-ES");
}

/* =========================================================
   APPLY CONDEMN
========================================================= */

function applySentence(){

    showNotification(
        "Condena aplicada correctamente"
    );

    playSuccess();

    console.log({

        articles:selectedArticles,

        fine:totalFine,

        jail:totalJail,

        points:totalPoints
    });

}

/* =========================================================
   BUTTONS
========================================================= */

function initializeButtons(){

    const applyBtn =
    document.getElementById("applyBtn");

    const clearBtn =
    document.getElementById("clearBtn");

    applyBtn.addEventListener(
        "click",
        applySentence
    );

    clearBtn.addEventListener(
        "click",
        clearAll
    );
}

/* =========================================================
   ENTRANCE ANIMATION
========================================================= */

function animateEntrance(){

    const cards =
    document.querySelectorAll(
        ".glass"
    );

    cards.forEach((card,index)=>{

        card.style.opacity = "0";

        card.style.transform =
        "translateY(20px)";

        setTimeout(()=>{

            card.style.transition =
            ".6s ease";

            card.style.opacity = "1";

            card.style.transform =
            "translateY(0px)";

        },index * 120);

    });

}

/* =========================================================
   NOTIFICATION
========================================================= */

function showNotification(text){

    const notification =
    document.createElement("div");

    notification.className =
    "notification";

    notification.innerHTML = `

        <i class="fa-solid fa-shield"></i>
        ${text}

    `;

    document.body.appendChild(notification);

    setTimeout(()=>{

        notification.classList.add(
            "show"
        );

    },50);

    setTimeout(()=>{

        notification.classList.remove(
            "show"
        );

        setTimeout(()=>{

            notification.remove();

        },300);

    },3000);
}

/* =========================================================
   AUDIO
========================================================= */

function playClick(){

    const audio =
    new Audio(
        "./sounds/click.mp3"
    );

    audio.volume = 0.2;

    audio.play();
}

function playSuccess(){

    const audio =
    new Audio(
        "./sounds/success.mp3"
    );

    audio.volume = 0.25;

    audio.play();
}/* =========================================================
   MOUSE GLOW
========================================================= */

const glow =
document.createElement("div");

glow.className =
"mouse-glow";

document.body.appendChild(glow);

document.addEventListener(
    "mousemove",
    e => {

        glow.style.left =
        e.clientX + "px";

        glow.style.top =
        e.clientY + "px";
    }
);

/* =========================================================
   NUI EVENTS
========================================================= */

window.addEventListener(

    "message",

    event => {

        const data =
        event.data;

        if(data.action === "open"){

            document.body.style.display =
            "block";
        }

        if(data.action === "close"){

            document.body.style.display =
            "none";
        }

    }
);

/* =========================================================
   ESC CLOSE
========================================================= */

document.addEventListener(

    "keydown",

    e => {

        if(e.key === "Escape"){

            fetch(

                `https://${GetParentResourceName()}/close`,

                {

                    method:"POST",

                    headers:{

                        "Content-Type":
                        "application/json"
                    },

                    body:JSON.stringify({})
                }
            );
        }

    }
);

/* =========================================================
   APPLY SENTENCE TO FIVEM
========================================================= */

function applySentence(){

    fetch(

        `https://${GetParentResourceName()}/applySentence`,

        {

            method:"POST",

            headers:{

                "Content-Type":
                "application/json"
            },

            body:JSON.stringify({

                articles:selectedArticles,

                totalFine,

                totalJail,

                totalPoints
            })
        }
    );

    showNotification(
        "Condena aplicada correctamente"
    );

    playSuccess();
}