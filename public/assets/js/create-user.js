document.addEventListener("DOMContentLoaded", function () {
    initFormValidation("createUserForm");

    const form = document.getElementById("createUserForm");
    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            if (validateForm("createUserForm")) {
                const password = document.getElementById("userPassword").value;
                const confirmPassword = document.getElementById("userConfirmPassword").value;

                if (password !== confirmPassword) {
                    showError(document.getElementById("userConfirmPassword"), "Passwords do not match.");
                    return;
                }

                console.log("Creating new user...");

                const formData = {
                    name: document.getElementById("userName").value,
                    username: document.getElementById("userUsername").value,
                    email: document.getElementById("userEmail").value,
                    phone: document.getElementById("userPhone").value,
                    address: document.getElementById("userAddress").value,
                    role: document.getElementById("userRole").value,
                    status: document.getElementById("userStatus").value,
                    sendEmail: document.getElementById("emailNotifications").checked,
                    notifyAdmin: document.getElementById("adminNotifications").checked,
                };

                console.log("Form data:", formData);
                showMessage("successMessage", "User has been created successfully.", 3000);
                setTimeout(() => {
                    window.location.href = "/admin/users";
                }, 2000);
            }
        });
    }

    const cancelBtn = document.getElementById("cancelBtn");
    if (cancelBtn) {
        cancelBtn.addEventListener("click", function () {
            window.location.href = "/admin/users";
        });
    }

    const confirmPw = document.getElementById("userConfirmPassword");
    if (confirmPw) {
        confirmPw.addEventListener("blur", function () {
            const password = document.getElementById("userPassword").value;
            if (password !== this.value) {
                showError(this, "Passwords do not match.");
            }
        });
    }
});
