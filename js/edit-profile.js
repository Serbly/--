const PROFILE_INFO_API = "http://localhost:8080/api/app/user/info";
const UPDATE_API = "http://localhost:8080/api/app/user/update";

document.getElementById("editForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const newUsername = document.getElementById("newUsername").value;
    const newPassword = document.getElementById("newPassword").value;
    const token = localStorage.getItem("token");

    const body = {
        username: newUsername,
        password: newPassword
    };

    const res = await fetch(UPDATE_API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },
        body: JSON.stringify(body)
    });

    const data = await res.json();

    document.getElementById("updateMessage").textContent = data.message;
});

function goBack() {
    window.history.back();
}
