/* ===== Shared Data ===== */

const games = [
  { title: "The Witcher 3", studio: "RPG • 2015", genre: "RPG", year: "2015", rating: "9.5", art: "witcher" },
  { title: "Elden Ring", studio: "Action RPG • 2022", genre: "RPG", year: "2022", rating: "9.3", art: "elden" },
  { title: "Hades", studio: "Roguelike • 2020", genre: "Action", year: "2020", rating: "9.1", art: "hades" },
  { title: "Hollow Knight", studio: "Metroidvania • 2017", genre: "Indie", year: "2017", rating: "9.0", art: "hollow" },
  { title: "Dark Souls III", studio: "Action RPG • 2016", genre: "Action", year: "2016", rating: "8.9", art: "witcher" },
  { title: "Cyberpunk 2077", studio: "RPG • 2020", genre: "RPG", year: "2020", rating: "8.6", art: "hades" },
  { title: "Sekiro", studio: "Adventure • 2019", genre: "Adventure", year: "2019", rating: "9.0", art: "elden" }
];

const developerGamesData = [
  { title: "Earthfall", genre: "Action", status: "Published", year: "2024", rating: "4.8", art: "hollow" },
  { title: "SCP-42", genre: "Horror", status: "Draft", year: "2025", rating: "3.4", art: "witcher" },
  { title: "Roadside Spirit World", genre: "Adventure", status: "Review", year: "2026", rating: "4.1", art: "elden" }
];

const adminReviews = [
  { user: "moran_paul", game: "Elden Ring", review: "A massive world with unforgettable bosses.", rating: "★★★★★", status: "Flagged" },
  { user: "selena_gamer", game: "Hades", review: "Fast combat and brilliant characters.", rating: "★★★★★", status: "Approved" },
  { user: "pixelhero", game: "Cyberpunk 2077", review: "Great city, but uneven pacing.", rating: "★★★★☆", status: "Pending" },
  { user: "knight_77", game: "Hollow Knight", review: "Beautiful, difficult, and atmospheric.", rating: "★★★★★", status: "Flagged" }
];

const comments = [
  { user: "user10", rating: "★★★★☆", text: "Comment of the user 10..." },
  { user: "user20", rating: "★★★★☆", text: "Comment of the user 10..." }
];

/* ===== Navigation (page-to-page) ===== */

const viewToPage = {
  homeView: "index.html",
  browseView: "browse.html",
  detailView: "detail.html",
  searchView: "search.html",
  dashboardView: "dashboard.html",
  profileView: "profile.html",
  loginView: "login.html",
  developerLoginView: "developer-login.html",
  adminLoginView: "admin-login.html",
  developerDashboardView: "developer-dashboard.html",
  developerAddGameView: "developer-add-game.html",
  adminPanelView: "admin-panel.html",
  adminReviewsView: "admin-reviews.html",
  adminDevelopersView: "admin-developers.html",
  adminLogsView: "admin-logs.html",
  registerView: "register.html"
};

function showView(viewId) {
  if (viewToPage[viewId]) {
    window.location.href = viewToPage[viewId];
  }
}

/* Wire every nav-action button on whatever page we're on */
document.querySelectorAll(".nav-action").forEach(function (button) {
  button.addEventListener("click", function () {
    if (button.dataset.view) {
      showView(button.dataset.view);
    }
  });
});

/* Update auth nav everywhere if logged in */
document.addEventListener("DOMContentLoaded", function () {
  var role = localStorage.getItem("gamelog_user");
  if (!role) return;
  document.querySelectorAll(".header-actions").forEach(function (nav) {
    nav.innerHTML = `
      <div class="profile-dropdown-container">
        <button class="avatar-button" title="Open profile menu">
          <div class="avatar"></div>
        </button>
        <div class="profile-dropdown-menu" style="display:none;">
          <div class="dropdown-header">
            <div class="avatar"></div>
            <div class="dropdown-header-info">
              <strong>${role === 'admin' ? 'Admin User' : (role === 'developer' ? 'Dev Team' : 'User')}</strong>
              <span>${role === 'admin' ? '@admin' : (role === 'developer' ? '@developer' : '@user')}</span>
              <button class="dropdown-view-channel">View profile</button>
            </div>
          </div>
          <button class="dropdown-item nav-action" data-view="profileView">Account</button>
          <button class="dropdown-item nav-action" data-view="profileView">Lists</button>
          <button class="dropdown-item nav-action" data-view="profileView">Reviews</button>
          <button class="dropdown-item nav-action" data-view="profileView">Settings</button>
          <div class="dropdown-divider"></div>
          ${role === "admin" ? '<button class="dropdown-item nav-action" data-view="adminPanelView">Admin Dashboard</button><button class="dropdown-item nav-action" data-view="adminLogsView">Logs</button>' : ''}
          ${role === "developer" ? '<button class="dropdown-item nav-action" data-view="developerDashboardView">Dev Dashboard</button>' : ''}
          <button class="dropdown-item" id="globalLogoutBtn">Logout</button>
        </div>
      </div>
    `;

    var btn = nav.querySelector(".avatar-button");
    var menu = nav.querySelector(".profile-dropdown-menu");
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      menu.style.display = menu.style.display === "none" ? "flex" : "none";
    });

    document.addEventListener("click", function (e) {
      if (!nav.contains(e.target)) menu.style.display = "none";
    });

    nav.querySelectorAll(".nav-action").forEach(function (a) {
      a.addEventListener("click", function () {
        if (this.dataset.view) showView(this.dataset.view);
      });
    });

    var logoutBtn = nav.querySelector("#globalLogoutBtn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", function () {
        localStorage.removeItem("gamelog_user");
        window.location.href = "index.html";
      });
    }
  });
});

/* ===== Shared Helpers ===== */

function renderGameCards(list, container) {
  if (!container) return;
  container.innerHTML = "";

  list.forEach(function (game) {
    var card = document.createElement("button");
    card.className = "game-card";
    card.type = "button";
    card.innerHTML =
      '<div class="game-poster art ' + game.art + '">' + game.title + '</div>' +
      '<h3>' + game.title + '</h3>' +
      '<p>' + game.studio + '</p>' +
      '<strong>★ ' + game.rating + '</strong>';
    card.addEventListener("click", function () {
      showView("detailView");
    });
    container.appendChild(card);
  });
}

function setFieldError(input, message) {
  var group = input.closest(".form-group");
  if (!group) return;
  var error = group.querySelector(".error-message");
  group.classList.add("error");
  input.setAttribute("aria-invalid", "true");
  if (error) error.textContent = message;
}

function clearFieldError(input) {
  var group = input.closest(".form-group");
  if (!group) return;
  var error = group.querySelector(".error-message");
  group.classList.remove("error");
  input.removeAttribute("aria-invalid");
  if (error) error.textContent = "";
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function validateEmailPassword(emailInput, passwordInput) {
  var isValid = true;
  var email = emailInput.value.trim();
  var password = passwordInput.value.trim();

  clearFieldError(emailInput);
  clearFieldError(passwordInput);

  if (!email) {
    setFieldError(emailInput, "Email address is required.");
    isValid = false;
  } else if (!isValidEmail(email)) {
    setFieldError(emailInput, "Enter a valid email address.");
    isValid = false;
  }

  if (!password) {
    setFieldError(passwordInput, "Password is required.");
    isValid = false;
  } else if (password.length < 6) {
    setFieldError(passwordInput, "Password must be at least 6 characters.");
    isValid = false;
  }

  return isValid;
}

function handleSubmit(button, status, loadingText, successText, form) {
  button.disabled = true;
  button.textContent = loadingText;
  status.textContent = "Please wait...";
  status.classList.remove("success");

  window.setTimeout(function () {
    button.disabled = false;
    button.textContent = successText.button;
    status.textContent = successText.message;
    status.classList.add("success");
    form.reset();
  }, 1000);
}

/* Wire clear-on-input for every form-group input on the current page */
document.querySelectorAll(".form-group input").forEach(function (input) {
  input.addEventListener("input", function () {
    clearFieldError(input);
  });
});

/* Wire search-control (header search bars) on every page */
document.querySelectorAll(".search-control").forEach(function (input) {
  input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      event.preventDefault();
      var query = input.value.trim();
      window.location.href = "search.html?q=" + encodeURIComponent(query);
    }
  });
});

/* ===== HOME PAGE (index.html) ===== */

(function () {
  var gamesGrid = document.querySelector("#gamesGrid");
  var homeLoading = document.querySelector("#homeLoading");
  var emptyGames = document.querySelector("#emptyGames");
  var exploreButton = document.querySelector("#exploreButton");

  if (!gamesGrid) return; // not on index page

  window.setTimeout(function () {
    if (homeLoading) homeLoading.hidden = true;
    if (emptyGames) emptyGames.hidden = games.length > 0;
    renderGameCards(games.slice(0, 4), gamesGrid);
  }, 700);

  if (exploreButton) {
    exploreButton.addEventListener("click", function () {
      var target = document.querySelector("#topRatedTitle");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  }
})();

/* ===== BROWSE PAGE (browse.html) ===== */

(function () {
  var browseGrid = document.querySelector("#browseGrid");
  var browseSearch = document.querySelector("#browseSearch");
  var browseEmpty = document.querySelector("#browseEmpty");

  if (!browseGrid) return; // not on browse page

  function applyBrowseFilters() {
    var query = browseSearch ? browseSearch.value.trim().toLowerCase() : "";
    var genres = Array.from(document.querySelectorAll(".genre-filter:checked")).map(function (input) { return input.value; });
    var activeRating = document.querySelector(".filter-chip.active[data-min-rating]");
    var activeYear = document.querySelector(".year-chip.active");
    var minRating = activeRating ? Number(activeRating.dataset.minRating) : 0;
    var year = activeYear ? activeYear.dataset.year : "all";

    var filtered = games.filter(function (game) {
      var matchesQuery = game.title.toLowerCase().includes(query);
      var matchesGenre = genres.length === 0 || genres.includes(game.genre);
      var matchesRating = Number(game.rating) >= minRating;
      var matchesYear = year === "all" || game.year === year;
      return matchesQuery && matchesGenre && matchesRating && matchesYear;
    });

    browseGrid.innerHTML = "";
    if (browseEmpty) browseEmpty.hidden = filtered.length > 0;
    renderGameCards(filtered, browseGrid);
  }

  /* Initial render */
  renderGameCards(games, browseGrid);

  if (browseSearch) {
    browseSearch.addEventListener("input", applyBrowseFilters);
  }

  document.querySelectorAll(".genre-filter").forEach(function (input) {
    input.addEventListener("change", applyBrowseFilters);
  });

  document.querySelectorAll(".filter-chip[data-min-rating]").forEach(function (chip) {
    chip.addEventListener("click", function () {
      document.querySelectorAll(".filter-chip[data-min-rating]").forEach(function (item) {
        item.classList.remove("active");
      });
      chip.classList.add("active");
      applyBrowseFilters();
    });
  });

  document.querySelectorAll(".year-chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      document.querySelectorAll(".year-chip").forEach(function (item) {
        item.classList.remove("active");
      });
      chip.classList.add("active");
      applyBrowseFilters();
    });
  });
})();

/* ===== SEARCH PAGE (search.html) ===== */

(function () {
  var searchGrid = document.querySelector("#searchGrid");
  var searchSummary = document.querySelector("#searchSummary");

  if (!searchGrid) return; // not on search page

  var params = new URLSearchParams(window.location.search);
  var query = (params.get("q") || "").trim().toLowerCase();

  var filteredGames = query
    ? games.filter(function (game) { return game.title.toLowerCase().includes(query); })
    : games;

  if (searchSummary) {
    searchSummary.textContent = query
      ? 'Showing results for "' + params.get("q").trim() + '".'
      : "Showing popular games.";
  }

  renderGameCards(filteredGames, searchGrid);
})();

/* ===== DETAIL PAGE (detail.html) ===== */

(function () {
  var commentsList = document.querySelector("#commentsList");
  var commentForm = document.querySelector("#commentForm");

  if (!commentsList) return; // not on detail page

  function renderComments() {
    commentsList.innerHTML = "";
    comments.forEach(function (comment) {
      var item = document.createElement("article");
      item.className = "comment-card";
      item.innerHTML =
        '<div class="avatar" aria-hidden="true"></div>' +
        '<div>' +
        '<h3>' + comment.user + '</h3>' +
        '<p class="stars">' + comment.rating + '</p>' +
        '<p>' + comment.text + '</p>' +
        '</div>';
      commentsList.appendChild(item);
    });
  }

  renderComments();

  if (commentForm) {
    commentForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var ratingNode = document.querySelector('input[name="commentRating"]:checked');
      var ratingValue = ratingNode ? ratingNode.value : null;
      var text = document.querySelector("#commentText");
      var ratingError = document.querySelector("#ratingError");
      var commentError = document.querySelector("#commentError");
      var status = document.querySelector("#commentStatus");
      var isValid = true;

      // Reset standard error styling on the interactive wrapper if any
      var starsContainer = document.querySelector(".interactive-stars");
      if (starsContainer) starsContainer.style.opacity = "1";
      if (text) text.classList.remove("field-error");
      if (ratingError) ratingError.textContent = "";
      if (commentError) commentError.textContent = "";
      if (status) { status.textContent = ""; status.classList.remove("success"); }

      if (!ratingValue) {
        if (starsContainer) starsContainer.style.opacity = "0.7";
        if (ratingError) ratingError.textContent = "Please choose a rating.";
        isValid = false;
      }

      if (!text.value.trim()) {
        text.classList.add("field-error");
        if (commentError) commentError.textContent = "Comment is required.";
        isValid = false;
      }

      if (!isValid) {
        if (status) status.textContent = "Please complete the comment form.";
        return;
      }

      comments.push({
        user: "you",
        rating: "★".repeat(Number(ratingValue)) + "☆".repeat(5 - Number(ratingValue)),
        text: text.value.trim()
      });
      renderComments();
      commentForm.reset();
      if (status) { status.textContent = "Comment added successfully."; status.classList.add("success"); }
    });
  }
})();

/* ===== DASHBOARD PAGE (dashboard.html) ===== */

(function () {
  var dashboardGames = document.querySelector("#dashboardGames");
  if (!dashboardGames) return;
  renderGameCards(games.slice(0, 3), dashboardGames);
})();

/* ===== PROFILE PAGE (profile.html) ===== */

(function () {
  var profileGames = document.querySelector("#profileGames");
  if (!profileGames) return;
  renderGameCards(games, profileGames);
})();

/* ===== LOGIN PAGE (login.html) ===== */

(function () {
  var loginForm = document.querySelector("#loginForm");
  if (!loginForm) return;

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var form = event.currentTarget;
    var email = document.querySelector("#loginEmail");
    var password = document.querySelector("#loginPassword");
    var status = document.querySelector("#loginStatus");
    var button = document.querySelector("#loginSubmit");

    status.textContent = "";
    status.classList.remove("success");

    if (!validateEmailPassword(email, password)) {
      status.textContent = "Please fix the highlighted fields.";
      return;
    }

    var role = "gamer";
    var emailValue = email.value.toLowerCase().trim();
    if (emailValue.startsWith("admin@")) role = "admin";
    else if (emailValue.startsWith("dev@") || emailValue.startsWith("developer@")) role = "developer";

    localStorage.setItem("gamelog_user", role);

    handleSubmit(button, status, "Signing in...", {
      button: "Sign in",
      message: "Success! Logged in as " + role + "."
    }, form);

    var targetView = "dashboardView";
    if (role === "admin") targetView = "adminPanelView";
    else if (role === "developer") targetView = "developerDashboardView";

    window.setTimeout(function () { showView(targetView); }, 1200);
  });
})();

/* ===== REGISTER PAGE (register.html) ===== */

(function () {
  var registerForm = document.querySelector("#registerForm");
  if (!registerForm) return;

  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var form = event.currentTarget;
    var username = document.querySelector("#username");
    var email = document.querySelector("#registerEmail");
    var password = document.querySelector("#registerPassword");
    var accountType = document.querySelector("input[name='accountType']:checked");
    var accountTypeGroup = document.querySelector(".account-type");
    var accountTypeError = document.querySelector("#accountTypeError");
    var status = document.querySelector("#registerStatus");
    var button = document.querySelector("#registerSubmit");
    var isValid = validateEmailPassword(email, password);

    clearFieldError(username);
    if (accountTypeGroup) accountTypeGroup.classList.remove("error");
    if (accountTypeError) accountTypeError.textContent = "";
    status.textContent = "";
    status.classList.remove("success");

    if (!username.value.trim()) {
      setFieldError(username, "Username is required.");
      isValid = false;
    }

    if (!accountType) {
      if (accountTypeGroup) accountTypeGroup.classList.add("error");
      if (accountTypeError) accountTypeError.textContent = "Please choose an account type.";
      isValid = false;
    }

    if (!isValid) {
      status.textContent = "Please fix the highlighted fields.";
      return;
    }

    handleSubmit(button, status, "Creating account...", {
      button: "Create Account",
      message: "Success! Account validated for this demo."
    }, form);
  });

  document.querySelectorAll("input[name='accountType']").forEach(function (input) {
    input.addEventListener("change", function () {
      var group = document.querySelector(".account-type");
      var error = document.querySelector("#accountTypeError");
      if (group) group.classList.remove("error");
      if (error) error.textContent = "";
    });
  });
})();

/* ===== DEVELOPER DASHBOARD PAGE (developer-dashboard.html) ===== */

(function () {
  var container = document.querySelector("#developerGames");
  if (!container) return;

  function renderDeveloperGames() {
    container.innerHTML = "";
    developerGamesData.forEach(function (game) {
      var row = document.createElement("article");
      row.className = "data-row";
      row.innerHTML =
        '<div class="thumb art ' + game.art + '"></div>' +
        '<div>' +
        '<h3>' + game.title + '</h3>' +
        '<p>' + game.genre + ' • ' + game.year + '</p>' +
        '</div>' +
        '<span class="pill">' + game.status + '</span>' +
        '<span>★ ' + game.rating + '</span>';
      container.appendChild(row);
    });
  }

  renderDeveloperGames();
})();

/* ===== DEVELOPER ADD GAME PAGE (developer-add-game.html) ===== */

(function () {
  var addGameForm = document.querySelector("#addGameForm");
  if (!addGameForm) return;

  addGameForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var title = document.querySelector("#newGameTitle");
    var description = document.querySelector("#newGameDescription");
    var genre = document.querySelector("#newGameGenre");
    var status = document.querySelector("#addGameStatus");
    var isValid = true;

    [
      [title, "#newGameTitleError", "Game title is required."],
      [description, "#newGameDescriptionError", "Description is required."],
      [genre, "#newGameGenreError", "Genre is required."]
    ].forEach(function (entry) {
      var field = entry[0];
      var errorSelector = entry[1];
      var message = entry[2];
      field.classList.remove("field-error");
      var errEl = document.querySelector(errorSelector);
      if (errEl) errEl.textContent = "";
      if (!field.value.trim()) {
        field.classList.add("field-error");
        if (errEl) errEl.textContent = message;
        isValid = false;
      }
    });

    if (!isValid) {
      if (status) status.textContent = "Please complete all required fields.";
      return;
    }

    developerGamesData.unshift({
      title: title.value.trim(),
      genre: genre.value.trim(),
      status: "Review",
      year: "2026",
      rating: "New",
      art: "hades"
    });

    addGameForm.reset();
    if (status) { status.textContent = "Game submitted for review."; status.classList.add("success"); }
  });
})();

/* ===== ADMIN PANEL PAGE (admin-panel.html) ===== */

(function () {
  var activityList = document.querySelector("#activityList");
  if (!activityList) return;

  var activities = [
    { user: "moran_paul", action: "reviewed Elden Ring" },
    { user: "selena_gamer", action: "created a new list" },
    { user: "pixelhero", action: "reported a review" },
    { user: "dev_bob", action: "submitted a new game" }
  ];

  activityList.innerHTML = "";
  activities.forEach(function (activity) {
    var row = document.createElement("article");
    row.className = "activity-row";
    row.innerHTML =
      '<div class="avatar" aria-hidden="true"></div>' +
      '<h3><a href="#" style="color:inherit">' + activity.user + '</a></h3>' +
      '<p>' + activity.action + '</p>' +
      '<p>Just now</p>' +
      '<span class="pill">Live</span>';
    activityList.appendChild(row);
  });
})();

/* ===== ADMIN REVIEWS PAGE (admin-reviews.html) ===== */

(function () {
  var reviewTable = document.querySelector("#reviewTable");
  if (!reviewTable) return;

  function renderReviews(list) {
    reviewTable.innerHTML = "";
    list.forEach(function (review, index) {
      var row = document.createElement("article");
      row.className = "review-row";
      row.innerHTML =
        '<div class="avatar" aria-hidden="true"></div>' +
        '<div>' +
        '<h3>' + review.user + '</h3>' +
        '</div>' +
        '<span class="pill">' + review.game + '</span>' +
        '<span class="stars">' + review.rating + '</span>' +
        '<div class="row-actions">' +
        '<button class="secondary-button expand-button" type="button" onclick="this.parentElement.parentElement.classList.toggle(\'expanded\'); var content = this.parentElement.nextElementSibling; if (content) content.classList.toggle(\'open\')">Read</button>' +
        '<button class="warn-button" type="button" data-ban="' + index + '">Ban</button>' +
        '<button class="danger-button" type="button" data-delete="' + index + '">Delete</button>' +
        '</div>' +
        '<div class="review-content">' + review.review + '</div>';
      reviewTable.appendChild(row);
    });
  }

  renderReviews(adminReviews);

  var adminReviewSearch = document.querySelector("#adminReviewSearch");
  if (adminReviewSearch) {
    adminReviewSearch.addEventListener("input", function (event) {
      var query = event.target.value.trim().toLowerCase();
      var filtered = adminReviews.filter(function (review) {
        return review.user.toLowerCase().includes(query) ||
          review.game.toLowerCase().includes(query) ||
          review.review.toLowerCase().includes(query);
      });
      renderReviews(filtered);
    });
  }

  reviewTable.addEventListener("click", function (event) {
    var deleteIndex = event.target.dataset.delete;
    var banIndex = event.target.dataset.ban;
    var status = document.querySelector("#adminReviewStatus");

    if (deleteIndex !== undefined) {
      adminReviews.splice(Number(deleteIndex), 1);
      renderReviews(adminReviews);
      if (status) { status.textContent = "Review deleted for this demo."; status.classList.add("success"); }
    }

    if (banIndex !== undefined) {
      if (status) {
        status.textContent = adminReviews[Number(banIndex)].user + " marked as banned for this demo.";
        status.classList.add("success");
      }
    }
  });
})();
