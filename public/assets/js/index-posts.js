document.addEventListener("DOMContentLoaded", function () {
    initFormValidation("filterForm");

    const filterForm = document.getElementById("filterForm");
    if (filterForm) {
        filterForm.addEventListener("submit", function (event) {
            event.preventDefault();

            if (validateForm("filterForm")) {
                const title = document.getElementById("filterTitle").value;
                const topic = document.getElementById("filterTopic").value;
                const status = document.getElementById("filterStatus").value;

                console.log("Filtering with:", { title, topic, status });
                showMessage("filterSuccess", `Applied filters: Title="${title}", Topic="${topic}", Status="${status}"`, 3000);
            }
        });
    }

    const resetFiltersBtn = document.getElementById("resetFilters");
    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener("click", function () {
            resetForm("filterForm");
        });
    }

    const filterTitle = document.getElementById("filterTitle");
    if (filterTitle) {
        filterTitle.addEventListener(
            "input",
            debounce(function () {
                const value = this.value.trim();
                const errorEl = document.getElementById("filterTitleError");
                if (!errorEl) {
                    return;
                }

                if (value !== "" && !/^[a-zA-Z0-9\s]+$/.test(value)) {
                    errorEl.style.display = "block";
                    errorEl.textContent = "Title can only contain letters, numbers, and spaces.";
                    this.classList.add("error");
                } else {
                    errorEl.style.display = "none";
                    this.classList.remove("error");
                }
            }, 300),
        );
    }

    const paginationLinks = document.querySelectorAll(".pagination li a");
    paginationLinks.forEach((link) => {
        link.addEventListener("click", function (e) {
            e.preventDefault();

            paginationLinks.forEach((item) => item.parentElement.classList.remove("active"));
            this.parentElement.classList.add("active");

            const page = this.getAttribute("data-page");
            const info = document.querySelector(".pagination-info");
            if (info) {
                info.textContent = `Showing ${(page - 1) * 10 + 1}-${Math.min(page * 10, 32)} of 32 posts`;
            }
        });
    });

    const deleteButtons = document.querySelectorAll(".delete-item");
    deleteButtons.forEach((button) => {
        button.addEventListener("click", async function (e) {
            e.preventDefault();

            const itemId = this.getAttribute("data-id");
            const itemName = this.getAttribute("data-name");

            const deleteItemName = document.getElementById("deleteItemName");
            if (deleteItemName) {
                deleteItemName.textContent = itemName;
            }

            const result = await showConfirmDialog("confirmDeleteModal", {
                title: "Confirm Delete",
                message: `Are you sure you want to delete "${itemName}"? This action cannot be undone.`,
            });

            if (result) {
                console.log(`Deleting post with ID: ${itemId}`);
                const row = document.querySelector(`tr[data-id="${itemId}"]`);
                if (row) {
                    row.remove();
                }
            }
        });
    });
});
