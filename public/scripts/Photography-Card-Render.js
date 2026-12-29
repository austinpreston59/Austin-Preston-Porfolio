// Card Generation
let carouselCounter = 0;

// Function to create a card with a carousel of images
function createCard({ title, description, images, link }) {
    carouselCounter++;
    const carouselId = "carousel" + carouselCounter;

    let slides = "";
    images.forEach((img, index) => {
        slides += `
        <div class="carousel-item ${index === 0 ? "active" : ""}">
            <img src="${img}"
                class="d-block w-100 card-img-top"
                loading="lazy"
                data-bs-toggle="modal"
                data-bs-target="#imageModal"
                onclick="setModalImage(this.src)">
        </div>`;
    });

    const cardHTML = `
    <div class="col">
        <div class="card bg-dark text-white">

            <div id="${carouselId}" class="carousel slide" data-bs-ride="carousel">
                <div class="carousel-inner">
                    ${slides}
                </div>

                <button class="carousel-control-prev" type="button" data-bs-target="#${carouselId}" data-bs-slide="prev">
                    <span class="carousel-control-prev-icon"></span>
                </button>

                <button class="carousel-control-next" type="button" data-bs-target="#${carouselId}" data-bs-slide="next">
                    <span class="carousel-control-next-icon"></span>
                </button>
            </div>

            <div class="card-body">
                <h5 class="card-title">${title}</h5>
                <p class="card-text">${description}</p>
                <a href="${link}" class="btn btn-light text-dark">View all Images</a>
            </div>

        </div>
    </div>
    `;

    document.getElementById("cardContainer").insertAdjacentHTML("beforeend", cardHTML);
}

// Function to set the image
function setModalImage(src) {
    document.getElementById("modalImage").src = src;
}

document.addEventListener('slide.bs.carousel', function (e) {
    const imgs = e.target.querySelectorAll('.lazy-carousel');
    imgs.forEach(img => {
        if (img.dataset.src && !img.src) {
            img.src = img.dataset.src;
        }
    });
})

// Scroll Animation
document.addEventListener("DOMContentLoaded", () => {

    // Create cards
    createCard({
        title: "PLXGUE - Skate Park Shoot",
        description: "Vancouver, BC",
        images: [
            "images/PLXGUE Skate Park/Skate Park - 00000004.jpg",
            "images/PLXGUE Skate Park/Skate Park - 00000005.jpg",
            "images/PLXGUE Skate Park/Skate Park - 00000003.jpg"
        ],
        link: "PLXGUE-Skate-Park.html"
    });

    createCard({
        title: "Super Kawaii - Wolf Claws In 11/28/2026",
        description: "Maple Ridge, BC",
        images: [
            "images/Super Kawaii Wolf Claws/SUPER KAWAII - WOLF BAR - 11282026 - 00000018.jpg",
            "images/Super Kawaii Wolf Claws/SUPER KAWAII - WOLF BAR - 11282026 - 00000016.jpg",
            "images/Super Kawaii Wolf Claws/SUPER KAWAII - WOLF BAR - 11282026 - 00000012.jpg"
        ],
        link: "https://drive.google.com/drive/folders/14v6AcmcrKxx3yDC6RN1GlNSLkwOuttXQ?usp=sharing"
    });

    createCard({
        title: "PLXGUE - Wolf Claws In 11/28/2026",
        description: "Maple Ridge, BC",
        images: [
            "images/PLXGUE WOLF CLAWS/WOLF BAR 11282026 - 00000006.jpg",
            "images/PLXGUE WOLF CLAWS/WOLF BAR 11282026 - 00000014.jpg",
            "images/PLXGUE WOLF CLAWS/WOLF BAR 11282026 - 00000015.jpg"
        ],
        link: "https://drive.google.com/drive/folders/1HMNvTEN04d8KOHzruZeC7UH6WlVu0sgU?usp=sharing"
    });

    createCard({
        title: "PLXGUE - Motorbike Shoot",
        description: "Vancouver, BC",
        images: [
            "images/PLXGUE Motorbike/Motorbike - 00000001.jpg",
            "images/PLXGUE Motorbike/Motorbike - 00000002.jpg",
            "images/PLXGUE Motorbike/Motorbike - 00000004.jpg"
        ],
        link: "PLXGUE-Motorbike.html"
    });

    createCard({
        title: "Science World Light Drag",
        description: "Vancouver, BC",
        images: [
            "images/Science World/ScienceWorld-03.webp",
            "images/Science World/ScienceWorld-02.webp"
        ],
        link: "https://drive.google.com/drive/folders/1VDb_ouWnt832isyc3qxrmAZ9z3lGMcfI?usp=sharing"
    });

    createCard({
        title: "FateXY - Live at Tree's Coffee 07/31/26",
        description: "Vancouver, BC",
        images: [
            "images/FateXY-Trees/FateXY-Trees - (14).jpg",
            "images/FateXY-Trees/FateXY-Trees - (13).jpg",
            "images/FateXY-Trees/FateXY-Trees - (8).jpg"
        ],
        link: "FateXY-Trees.html"
    });

    createCard({
        title: "Eamon Daly - Live at Tree's Coffee 07/31/26",
        description: "Vancouver, BC",
        images: [
            "images/Eamon/Eamon-Trees- (1).jpg",
            "images/Eamon/Eamon-Trees- (3).jpg",
            "images/Eamon/Eamon-Trees- (2).jpg"
        ],
        link: "Eamon-Trees.html"
    });

    createCard({
        title: "Father's Day Car Show 2026",
        description: "Qualicum Beach, BC",
        images: [
            "images/Car Show/Fathers_Day_26_-_00000003.webp",
            "images/Car Show/Fathers_Day_26_-_00000009.webp",
            "images/Car Show/Fathers_Day_26_-_00000010.webp"
        ],
        link: "Car Show.html"
    });

    createCard({
        title: "FateXY - Live at The Coda 04/18/26",
        description: "Victoria, BC",
        images: [
            "images/FateXY Coda/FateXY Coda 04182026 (19).png",
            "images/FateXY Coda/FateXY Coda 04182026 (15).png",
            "images/FateXY Coda/FateXY Coda 04182026 (21).png"
        ],
        link: "FateXY-Coda.html"
    });

    createCard({
        title: "Ferry",
        description: "Between Nanaimo and Vancouver",
        images: [
            "images/Ferry/Ferry_00_00_25_00.jpg",
            "images/Ferry/Ferry_00_00_30_00.jpg",
            "images/Ferry/Ferry_00_01_10_00.jpg"
        ],
        link: "Ferry-Photography.html"
    });

    createCard({
        title: "Granville / Gastown",
        description: "Vancouver, BC",
        images: [
            "images/Granville Gastown/Timeline 5_00_00_00_00.jpg",
            "images/Granville Gastown/Timeline 5_00_00_05_00.jpg",
            "images/Granville Gastown/Timeline 5_00_00_21_08.jpg"
        ],
        link: "Granville-Gastown-Photography.html"
    });

    createCard({
        title: "FateXY - Live at Take Your Time Back 01/30/26",
        description: "Vancouver, BC",
        images: [
            "images/FateXY/FateXY 01-30-26 (10).jpg",
            "images/FateXY/FateXY 01-30-26 (20).jpg",
            "images/FateXY/FateXY 01-30-26 (15).jpg"
        ],
        link: "FateXY-Take-Your-Time-Back-Photography.html"
    });

     createCard({
        title: "Roxy Rollers - Live at The Roxy Cabarnet 01/13/26",
        description: "Vancouver, BC",
        images: [
            "images/Roxy Rollers 01-13-26/RoxyRollers_01-13-26 (18).jpg",
            "images/Roxy Rollers 01-13-26/RoxyRollers_01-13-26 (23).jpg",
            "images/Roxy Rollers 01-13-26/RoxyRollers_01-13-26 (35).jpg"
        ],
        link: "Roxy-Rollers-01-13-26-Photography.html"
    });

        createCard({
        title: "New Years Eve 2025",
        description: "Vancouver, BC",
        images: [
            "images/New Years Eve 2025/DSC00002 (103).HIF Render_00000360.jpg",
            "images/New Years Eve 2025/Timeline 2_00_00_25_00.jpg",
            "images/New Years Eve 2025/Timeline 2_00_00_27_14.jpg"
        ],
        link: "New-Years-Eve-2025-Photography.html"
    });

    // Check scroll position
    setTimeout(() => {
        checkScroll();
    }, 0);
});

// Function to check if an element is in the viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return rect.top < window.innerHeight && rect.bottom > 0;
}

// Function to check scroll position and add 'visible' class to cards in viewport
function checkScroll() {
    const cards = document.querySelectorAll('.card');
    cards.forEach((card) => {
        if (isInViewport(card)) {
            card.classList.add('visible');
        }
    });
}

let scrollTimeout;
window.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(checkScroll, 100);
});

window.addEventListener('load', checkScroll);