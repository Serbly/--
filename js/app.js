const API_LOGIN = "http://localhost:8080/api/auth/signin";
const API_INFO  = "http://localhost:8080/api/app/user/info";

async function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const out = document.getElementById("output");

    try {
        const res = await fetch(API_LOGIN, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password })
        });

        if (!res.ok) {
            out.textContent = "Неверный логин или пароль!";
            return;
        }

        const data = await res.json();

        localStorage.setItem("token", data.token);

        localStorage.setItem("username", data.username);

        localStorage.setItem("roles", JSON.stringify(data.roles));

        const roles = data.roles;

        if (!roles || roles.length === 0) {
            out.textContent = "Ошибка: нет ролей!";
            return;
        }

        if (roles.includes("ROLE_ADMIN")) {
            window.location.href = "admin-users.html";
        } else {
            window.location.href = "profile.html";
        }

    } catch (e) {
        out.textContent = "Ошибка: " + e.message;
    }
}

async function loadUserInfo() {
    const token = localStorage.getItem("token");
    const out = document.getElementById("output");

    if (!token) {
        out.textContent = "Нет токена, сначала войдите!";
        return;
    }

    const res = await fetch(API_INFO, {
        headers: { "Authorization": "Bearer " + token }
    });

    if (!res.ok) {
        out.textContent = "Ошибка запроса: " + res.status;
        return;
    }

    const info = await res.json();
    out.textContent = JSON.stringify(info, null, 2);
}

function logout() {
    localStorage.clear();
    window.location.href = "index.html";
}

async function loadUserProfile() {
    const token = localStorage.getItem("token");
    const card = document.getElementById("profileCard");

    if (!token) {
        card.innerHTML = "<p>Ошибка: нет токена! Авторизуйтесь снова.</p>";
        return;
    }

    const res = await fetch(API_INFO, {
        headers: {
            "Authorization": "Bearer " + token
        }
    });

    if (!res.ok) {
        card.innerHTML = "<p>Ошибка загрузки профиля</p>";
        return;
    }

    const user = await res.json();

    card.innerHTML = `
        <div class="profile-card">
            <h3>${user.username}</h3>

            <p><strong>ID:</strong> ${user.id}</p>
            <p><strong>Роли:</strong> ${user.roles.join(", ")}</p>
            <p><strong>Удалён:</strong> ${user.deleted ? "Да" : "Нет"}</p>

           <button class="btn btn-secondary" onclick="goToEdit()">Редактировать профиль</button>
        </div>
    `;

}

function goToEdit() {
    window.location.href = "edit-profile.html";
}

function back() {
    window.location.href = "admin-users.html";
}