const API_USERS = "http://localhost:8080/api/app/admin/users";
const API_DELETE = "http://localhost:8080/api/app/admin/delete/";
const API_RESTORE = "http://localhost:8080/api/app/admin/restore/";
const API_GET = "http://localhost:8080/api/app/admin/get/";
const API_UPDATE = "http://localhost:8080/api/app/admin/update/";

function getToken() {
    return localStorage.getItem("token");
}

async function loadUsers() {
    const token = getToken();
    if (!token) {
        alert("Нет токена — авторизуйтесь как админ!");
        return;
    }

    const res = await fetch(API_USERS, {
        headers: {
            "Authorization": "Bearer " + token
        }
    });

    const users = await res.json();
    renderUsers(users);
}

function renderUsers(users) {
    const table = document.getElementById("usersTable");
    table.innerHTML = "";

    users.forEach(u => {
        table.innerHTML += `
            <tr>
                <td>${u.id}</td>
                <td>${u.username}</td>
                <td>${Array.from(u.roles).join(", ")}</td>
                <td>${u.deleted ? "Да" : "Нет"}</td>
                <td>
                    <button class="btn btn-warning btn-sm" onclick="editUser('${u.username}')">Редактировать</button>
                    
                    ${u.deleted
                        ? `<button class="btn btn-success btn-sm" onclick="restoreUser('${u.username}')">Восстановить</button>`
                        : `<button class="btn btn-danger btn-sm" onclick="deleteUser('${u.username}')">Удалить</button>`
                    }
                </td>
            </tr>
        `;
    });
}

async function deleteUser(username) {
    const token = getToken();

    if (!confirm("Удалить пользователя " + username + "?")) return;

    await fetch(API_DELETE + username, {
        method: "DELETE",
        headers: {
            "Authorization": "Bearer " + token
        }
    });

    loadUsers();
}

async function restoreUser(username) {
    const token = getToken();

    await fetch(API_RESTORE + username, {
        method: "PUT",
        headers: {
            "Authorization": "Bearer " + token
        }
    });

    loadUsers();
}

function editUser(username) {
    window.location.href = "edit-user-admin.html?username=" + username;
}

function goBack() {
    window.location.href = "index.html";
}

function goToProfile() {
    window.location.href = "admin-profile.html";
}

loadUsers();
