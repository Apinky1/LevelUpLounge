window.addEventListener("load", function () {
    const slides = [
        {
            src: "images/games/rocketleague.jpg",
            alt: "Rocket League game artwork",
            caption: "Rocket League — Watch the player who just took a shot rotate back to cover the goal."
        },
        {
            src: "images/games/league.png",
            alt: "League of Legends game artwork",
            caption: "League of Legends — Watch players leave their lanes to help secure a dragon."
        },
        {
            src: "images/games/valorant.png",
            alt: "Valorant game artwork",
            caption: "Valorant — Watch a controller block a sightline before teammates enter the site."
        }
    ];

    const image = document.getElementById("spotlight-image");
    const caption = document.getElementById("spotlight-caption");
    const button = document.getElementById("spotlight-toggle");

    let currentIndex = 0;
    let timerId = null;

    function rotateSpotlight() {
        const offset = 1 + Math.floor(Math.random() * (slides.length - 1));
        currentIndex = (currentIndex + offset) % slides.length;

        const slide = slides[currentIndex];
        image.src = slide.src;
        image.alt = slide.alt;
        caption.textContent = slide.caption;

        timerId = setTimeout(rotateSpotlight, 5000);
    }

    button.addEventListener("click", function () {
        if (timerId === null) {
            rotateSpotlight();
            button.textContent = "Pause rotation";
        } else {
            clearTimeout(timerId);
            timerId = null;
            button.textContent = "Start rotation";
        }
    });

    button.hidden = false;
});