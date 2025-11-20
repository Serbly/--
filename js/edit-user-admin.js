const API_GET = "http://localhost:8080/api/app/admin/get/";
const API_UPDATE = "http://localhost:8080/api/app/admin/update/";

function getToken() {
    return localStorage.getItem("token");
}

const params = new URLSearchParams(window.location.search);
const usernameParam = params.get("username");

async function loadUser() {
    const token = getToken();

    const res = await fetch(API_GET + usernameParam, {
        headers: { "Authorization": "Bearer " + token }
    });

    const user = await res.json();

    // заполнить чекбоксы ролей
    if (user.roles.includes("ROLE_ADMIN")) {
        document.getElementById("roleAdmin").checked = true;
    }
    if (user.roles.includes("ROLE_USER")) {
        document.getElementById("roleUser").checked = true;
    }

    document.getElementById("newUsername").value = user.username;

    // обработчик сохранения
    document.getElementById("editForm").addEventListener("submit", async (e) => {
        e.preventDefault();

        const newUsername = document.getElementById("newUsername").value;
        const newPassword = document.getElementById("newPassword").value;

        const roles = [];
        if (document.getElementById("roleAdmin").checked) roles.push("ROLE_ADMIN");
        if (document.getElementById("roleUser").checked) roles.push("ROLE_USER");

        const body = {
            username: newUsername,
            password: newPassword || null,
            roles: roles
        };

        const updateRes = await fetch(API_UPDATE + user.id, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify(body)
        });

        const result = await updateRes.json();
        document.getElementById("message").textContent = result.message;
    });
}

function goBack() {
    window.location.href = "admin-users.html";
}

loadUser();
