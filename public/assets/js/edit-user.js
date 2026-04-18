document.addEventListener("DOMContentLoaded", function () {
    const urlParams = new URLSearchParams(window.location.search);
    const userId = urlParams.get("id");

    if (!userId) {
        window.location.href = "/admin/users";
        return;
    }

    initFormValidation("editUserForm");
    loadUserData(userId);

    const form = document.getElementById("editUserForm");
    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            if (validateForm("editUserForm")) {
                const password = document.getElementById("userPassword").value;
                const confirmPassword = document.getElementById("userConfirmPassword").value;

                if (password && password !== confirmPassword) {
                    showError(document.getElementById("userConfirmPassword"), "Passwords do not match.");
                    return;
                }

                console.log("Updating user...");

                const formData = {
                    id: userId,
                    name: document.getElementById("userName").value,
                    username: document.getElementById("userUsername").value,
                    email: document.getElementById("userEmail").value,
                    phone: document.getElementById("userPhone").value,
                    address: document.getElementById("userAddress").value,
                    role: document.getElementById("userRole").value,
                    status: document.getElementById("userStatus").value,
                    password: password || "unchanged",
                    sendEmail: document.getElementById("emailNotifications").checked,
                    notifyAdmin: document.getElementById("adminNotifications").checked,
                };

                console.log("Form data:", formData);
                showMessage("successMessage", "User has been updated successfully.", 3000);
                setTimeout(() => {
                    window.location.href = "/admin/users/" + userId;
                }, 2000);
            }
        });
    }

    const cancelBtn = document.getElementById("cancelBtn");
    if (cancelBtn) {
        cancelBtn.addEventListener("click", function () {
            window.location.href = "/admin/users/" + userId;
        });
    }

    const deleteBtn = document.getElementById("deleteUserBtn");
    if (deleteBtn) {
        deleteBtn.addEventListener("click", async function (e) {
            e.preventDefault();
            const userName = document.getElementById("userName").value;
            const deleteUserName = document.getElementById("deleteUserName");
            if (deleteUserName) {
                deleteUserName.textContent = userName;
            }
            const result = await showConfirmDialog("confirmDeleteModal");
            if (result) {
                console.log("Deleting user with ID:", userId);
                window.location.href = "/admin/users";
            }
        });
    }

    const confirmPw = document.getElementById("userConfirmPassword");
    if (confirmPw) {
        confirmPw.addEventListener("blur", function () {
            const password = document.getElementById("userPassword").value;
            if (password && password !== this.value) {
                showError(this, "Passwords do not match.");
            }
        });
    }
});

function loadUserData(userId) {
    const userData = {
        id: userId,
        name: "John Doe",
        username: "johndoe",
        email: "john.doe@example.com",
        phone: "+1 (555) 123-4567",
        address: "123 Main St, City, Country",
        role: "admin",
        status: "active",
        dateCreated: "2023-05-15",
        lastLogin: "Today, 09:45 AM",
        emailNotifications: true,
        adminNotifications: false,
    };

    document.title = `Edit User: ${userData.name} | Admin Dashboard`;

    document.getElementById("userName").value = userData.name;
    document.getElementById("userEmail").value = userData.email;
    document.getElementById("userPhone").value = userData.phone;
    document.getElementById("userAddress").value = userData.address;
    document.getElementById("userUsername").value = userData.username;
    document.getElementById("userRole").value = userData.role;
    document.getElementById("userStatus").value = userData.status;
    document.getElementById("dateCreated").value = formatDateLocal(userData.dateCreated);
    document.getElementById("lastLogin").value = userData.lastLogin;
    document.getElementById("emailNotifications").checked = userData.emailNotifications;
    document.getElementById("adminNotifications").checked = userData.adminNotifications;
}

function formatDateLocal(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
}
