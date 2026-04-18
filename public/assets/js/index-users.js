document.addEventListener("DOMContentLoaded", function () {
    initFormValidation("filterForm");

    const filterForm = document.getElementById("filterForm");
    if (filterForm) {
        filterForm.addEventListener("submit", function (event) {
            event.preventDefault();

            if (validateForm("filterForm")) {
                const name = document.getElementById("filterName").value;
                const category = document.getElementById("filterCategory").value;
                const status = document.getElementById("filterStatus").value;

                console.log("Filtering with:", { name, category, status });
                showMessage(
                    "filterSuccess",
                    `Applied filters: Name="${name}", Category="${category}", Status="${status}"`,
                    3000,
                );
            }
        });
    }

    const resetFiltersBtn = document.getElementById("resetFilters");
    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener("click", function () {
            resetForm("filterForm");
        });
    }

    const filterName = document.getElementById("filterName");
    if (filterName) {
        filterName.addEventListener(
            "input",
            debounce(function () {
                const value = this.value.trim();
                const errorEl = document.getElementById("filterNameError");
                if (!errorEl) {
                    return;
                }

                if (value !== "" && !/^[a-zA-Z0-9\s]+$/.test(value)) {
                    errorEl.style.display = "block";
                    errorEl.textContent = "Name can only contain letters, numbers, and spaces.";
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

            paginationLinks.forEach((l) => l.parentElement.classList.remove("active"));
            this.parentElement.classList.add("active");

            const page = this.getAttribute("data-page");
            const info = document.querySelector(".pagination-info");
            if (info) {
                info.textContent = `Showing ${(page - 1) * 10 + 1}-${Math.min(page * 10, 42)} of 42 users`;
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
                console.log(`Deleting user with ID: ${itemId}`);
                const row = document.querySelector(`tr[data-id="${itemId}"]`);
                if (row) {
                    row.remove();
                }
            }
        });
    });
});
