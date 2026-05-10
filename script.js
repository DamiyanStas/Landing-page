const tabsButton = document.querySelectorAll(".tabs_nav button");
const tabsItems = document.querySelectorAll(".tabs_item");

function hideTabs() {
    tabsItems.forEach(item => item.classList.add("hide"));
    tabsButton.forEach(item => item.classList.remove("active"));
}

function showTab(index) {
    tabsItems[index].classList.remove("hide");
    tabsButton[index].classList.add("active");
}

hideTabs();
showTab(0);

tabsButton.forEach((btn, index) => btn.addEventListener("click", () => {
    hideTabs();
    showTab(index);
}));

// ---------------- ЯКОРНЫЕ ССЫЛКИ (Anchor Links) с плавной анимацией ----------------

// Для меню навигации

const anchors = document.querySelectorAll(".nav a");

anchors.forEach(anc => {
    anc.addEventListener("click", function (event) {
        event.preventDefault();
        const id = anc.getAttribute("href");
        const elem = document.querySelector(id);

        window.scroll({
            top: elem.offsetTop - 150,
            behavior: 'smooth'
        });
    });
});

// Для логотипа

const logo = document.querySelectorAll(".logo a");

logo.forEach(anc => {
    anc.addEventListener("click", function (event) {
        event.preventDefault();
        const id = anc.getAttribute("href");
        const elem = document.querySelector(id);

        window.scroll({
            top: elem.offsetTop - 150,
            behavior: 'smooth'
        });
    });
});
