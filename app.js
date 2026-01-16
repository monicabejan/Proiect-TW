function setupDarkMode() {
  const toggleBtn = document.getElementById("dark-mode-toggle");
  const body = document.body;

  const currentTheme = localStorage.getItem("theme");
  if (currentTheme === "dark") {
    body.classList.add("dark-mode");
    if (toggleBtn) toggleBtn.innerText = "☀️";
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      body.classList.toggle("dark-mode");

      let theme = "light";
      if (body.classList.contains("dark-mode")) {
        theme = "dark";
        toggleBtn.innerText = "☀️";
      } else {
        toggleBtn.innerText = "🌙";
      }

      localStorage.setItem("theme", theme);
    });
  }
}
function drawStar(ctx, x, y, radius, color) {
  ctx.beginPath();
  ctx.fillStyle = color;
  for (let i = 0; i < 10; i++) {
    let r = i % 2 === 0 ? radius : radius / 2;
    let angle = (i * Math.PI) / 5 - Math.PI / 2;
    ctx.lineTo(x + r * Math.cos(angle), y + r * Math.sin(angle));
  }
  ctx.closePath();
  ctx.fill();
}
function renderStars(rating) {
  const canvas = document.getElementById("star-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, 200, 40);
  for (let i = 0; i < 5; i++)
    drawStar(ctx, 25 + i * 40, 20, 15, i < rating ? "#ffcc00" : "#444");
}
function setupCanvasRating() {
  const canvas = document.getElementById("star-canvas");
  if (!canvas) return;
  canvas.onclick = (e) => {
    selectedRating = Math.ceil(
      (e.clientX - canvas.getBoundingClientRect().left) / 40
    );
    renderStars(selectedRating);
  };
  renderStars(0);
}
function setupComments() {
  const btn = document.getElementById("submit-comment");
  if (!btn) return;

  btn.onclick = () => {
    const nameField = document.getElementById("comment-username");
    const textField = document.getElementById("comment-text");

    if (!nameField || !textField) return;

    const userValue = nameField.value.trim();
    const msgValue = textField.value.trim();

    if (!userValue || !msgValue || selectedRating === 0) {
      alert("Completează numele, ratingul și comentariul!");
      return;
    }

    const comments = JSON.parse(localStorage.getItem("user_comments") || "[]");
    comments.push({
      id: Date.now(),
      user: userValue,
      msg: msgValue,
      stars: selectedRating,
      date: new Date().toLocaleDateString(),
    });
    localStorage.setItem("user_comments", JSON.stringify(comments));

    nameField.value = "";
    textField.value = "";
    selectedRating = 0;
    renderStars(0);

    renderComments();
  };
  renderComments();
}
function renderComments() {
  const container = document.getElementById("comments-display");
  const comments = JSON.parse(localStorage.getItem("user_comments") || "[]");
  container.innerHTML = comments
    .map(
      (c) => `
        <div class="comment-card">
            <b>${c.user}</b> - ${"★".repeat(c.stars)}
            <p>${c.msg}</p>
            <button class="delete-btn" onclick="deleteComment(${
              c.id
            })">Șterge</button>
        </div>
    `
    )
    .join("");
}
window.deleteComment = (id) => {
  let comments = JSON.parse(localStorage.getItem("user_comments") || "[]");
  localStorage.setItem(
    "user_comments",
    JSON.stringify(comments.filter((c) => c.id !== id))
  );
  renderComments();
};

let selectedRating = 0;
async function init() {
  try {
    const response = await fetch("games.json");
    const games = await response.json();

    const params = new URLSearchParams(window.location.search);
    const categoryType = params.get("type");
    if (categoryType) {
      renderCategoryPage(games, categoryType);
    } else {
      renderMainPage(games);
    }
    try {
      setupDarkMode();
      setupSearch(games);
      setupFormValidation();
      setupCanvasRating();
      setupComments();
    } catch (e) {
      console.warn("Eroare", e.message);
    }
  } catch (err) {
    console.error("Eroare la JSON:", err);
  }
}

function createCard(game) {
  return `
        <a class="game-card" href="${game.url}" target="_blank">
            <div class="thumb">
                <img src="${game.img}" alt="${game.title}" loading="lazy">
            </div>
            <div class="meta">
                <h3 class="title">${game.title}</h3>
            </div>
        </a>`;
}

function getGameCategories(game) {
  if (!game.category) return [];

  if (Array.isArray(game.category)) {
    return game.category;
  }

  return game.category.split(",").map((cat) => cat.trim());
}

function renderMainPage(games) {
  const main = document.getElementById("main-content");
  if (!main) return;

  const allCats = [];
  games.forEach((game) => {
    allCats.push(...getGameCategories(game));
  });
  const uniqueCategories = [...new Set(allCats)];

  main.innerHTML = uniqueCategories
    .map((cat) => {
      const filtered = games
        .filter((game) => getGameCategories(game).includes(cat))
        .slice(0, 7);

      return `
            <section>
                <h1 style="text-transform: uppercase; margin-top:30px;">${cat}</h1>
                <div class="scroll">
                    ${filtered.map(createCard).join("")}
                    <a href="category.html?type=${cat}" class="see-all-card">
                        <span>Vezi tot</span>
                    </a>
                </div>
            </section>
        `;
    })
    .join("");
}

function renderCategoryPage(games, type) {
  const grid = document.getElementById("category-grid");
  const title = document.getElementById("category-title");

  if (title) title.innerText = "Jocuri " + type;
  if (!grid) return;
  const filtered = games.filter((game) =>
    getGameCategories(game).includes(type)
  );

  if (filtered.length > 0) {
    grid.innerHTML = filtered.map(createCard).join("");
  } else {
    grid.innerHTML = "<p>Niciun joc găsit</p>";
  }
}
function setupSearch(games) {
  const searchInput = document.getElementById("game-search");
  const suggestionsBox = document.getElementById("search-suggestions");

  if (!searchInput) return;

  searchInput.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase();
    suggestionsBox.innerHTML = "";
    if (query.length < 1) return;
    const matches = games
      .filter((game) => game.title.toLowerCase().includes(query))
      .slice(0, 5);

    matches.forEach((match) => {
      const div = document.createElement("div");
      div.className = "suggestion-item";

      const cleanTitle = match.title.replace(/[^\w\s]/gi, "");
      div.innerText = cleanTitle;

      div.addEventListener("click", (event) => {
        event.stopPropagation();
        window.open(match.url, "_blank");
      });

      suggestionsBox.appendChild(div);
    });
  });

  setInterval(() => {
    const colors = ["#ff8484", "#84a7ff", "#8dff71"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    searchInput.style.boxShadow = `0 0 10px ${randomColor}`;
  }, 3000);

  document.addEventListener("click", () => {
    suggestionsBox.innerHTML = "";
  });
}

function setupFormValidation() {
  const form = document.getElementById("newsletter-form");
  const input = document.getElementById("email-input");
  const message = document.getElementById("form-message");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const emailValue = input.value.trim();

    if (emailRegex.test(emailValue)) {
      message.innerText = "Abonat!";
      message.style.color = "#8dff71";
      input.value = "";
    } else {
      message.innerText = "Introduce o adresă de email validă!";
      message.style.color = "#ff8484";
    }
  });
}
init();
