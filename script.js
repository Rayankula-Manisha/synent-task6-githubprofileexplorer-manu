
const searchBtn = document.getElementById("searchBtn");
const usernameInput = document.getElementById("username");
const profileDiv = document.getElementById("profile");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

// Search GitHub user
async function searchGitHubUser() {

    const username = usernameInput.value.trim();

    if (!username) {
        error.textContent = "Please enter a GitHub username.";
        profileDiv.innerHTML = "";
        loading.textContent = "";
        return;
    }

    error.textContent = "";
    profileDiv.innerHTML = "";
    loading.textContent = "Searching for developer...";

    searchBtn.disabled = true;
    searchBtn.textContent = "Searching...";

    try {

        const response = await fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}`
        );

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error("GitHub user not found. Please try another username.");
            }

            if (response.status === 403) {
                throw new Error("GitHub API rate limit reached. Please try again later.");
            }

            throw new Error("Something went wrong. Please try again.");
        }

        const user = await response.json();

        loading.textContent = "";

        // Create profile card safely
        const card = document.createElement("div");
        card.className = "profile-card";

        const avatar = document.createElement("img");
        avatar.src = user.avatar_url;
        avatar.alt = "GitHub profile picture";

        const name = document.createElement("h2");
        name.textContent = user.name || user.login;

        const login = document.createElement("p");
        login.className = "username";
        login.textContent = "@" + user.login;

        const bio = document.createElement("p");
        bio.className = "bio";
        bio.textContent = user.bio || "No bio available.";

        const location = document.createElement("p");
        location.className = "location";
        location.textContent = "📍 " + (user.location || "Location not available");

        const stats = document.createElement("div");
        stats.className = "stats";

        const values = [
            ["Repositories", user.public_repos],
            ["Followers", user.followers],
            ["Following", user.following]
        ];

        values.forEach(([label, value]) => {
            const item = document.createElement("div");

            const number = document.createElement("h3");
            number.textContent = value;

            const title = document.createElement("p");
            title.textContent = label;

            item.append(number, title);
            stats.appendChild(item);
        });

        const link = document.createElement("a");
        link.href = user.html_url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "View GitHub Profile";

        card.append(
            avatar,
            name,
            login,
            bio,
            location,
            stats,
            link
        );

        profileDiv.replaceChildren(card);

    } catch (err) {

        loading.textContent = "";
        error.textContent = err.message;

    } finally {

        searchBtn.disabled = false;
        searchBtn.textContent = "Search";

    }
}

// Search button
searchBtn.addEventListener("click", searchGitHubUser);

// Enter key
usernameInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchGitHubUser();
    }
});

// Example username buttons
document.querySelectorAll(".example-btn").forEach(button => {

    button.addEventListener("click", function() {
        usernameInput.value = this.dataset.user;
        searchGitHubUser();
    });

});
