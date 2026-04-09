document.addEventListener("DOMContentLoaded", function () {
    const safeDebounce =
        typeof debounce === "function"
            ? debounce
            : (fn) => {
                  return fn;
              };

    if (typeof initFormValidation === "function") {
        initFormValidation("filterForm");
    }

    const filterForm = document.getElementById("filterForm");
    if (filterForm) {
        filterForm.addEventListener("submit", function (event) {
            event.preventDefault();

            if (typeof validateForm === "function" && !validateForm("filterForm")) return;

            const name = document.getElementById("filterName")?.value || "";
            const category = document.getElementById("filterCategory")?.value || "";
            const status = document.getElementById("filterStatus")?.value || "";

            console.log("Filtering with:", { name, category, status });

            if (typeof showMessage === "function") {
                showMessage(
                    "filterSuccess",
                    `Applied filters: Name="${name}", Category="${category}", Status="${status}"`,
                    3000,
                );
            }
        });
    }

    const resetButton = document.getElementById("resetFilters");
    if (resetButton) {
        resetButton.addEventListener("click", function () {
            if (typeof resetForm === "function") {
                resetForm("filterForm");
            }
        });
    }

    const filterNameInput = document.getElementById("filterName");
    if (filterNameInput) {
        filterNameInput.addEventListener(
            "input",
            safeDebounce(function () {
                const value = this.value.trim();
                const errorElement = document.getElementById("filterNameError");
                if (!errorElement) return;

                if (value !== "" && !/^[a-zA-Z0-9\s]+$/.test(value)) {
                    errorElement.style.display = "block";
                    errorElement.textContent = "Name can only contain letters, numbers, and spaces.";
                    this.classList.add("error");
                } else {
                    errorElement.style.display = "none";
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

            const page = Number(this.getAttribute("data-page"));
            const paginationInfo = document.querySelector(".pagination-info");
            if (paginationInfo) {
                paginationInfo.textContent = `Showing ${(page - 1) * 10 + 1}-${Math.min(page * 10, 56)} of 56 items`;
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
                deleteItemName.textContent = itemName || "";
            }

            if (typeof showConfirmDialog !== "function") return;

            const result = await showConfirmDialog("confirmDeleteModal", {
                title: "Confirm Delete",
                message: `Are you sure you want to delete "${itemName}"? This action cannot be undone.`,
            });

            if (result) {
                console.log(`Deleting item with ID: ${itemId}`);
                const itemRow = document.querySelector(`tr[data-id="${itemId}"]`);
                if (itemRow) itemRow.remove();
            }
        });
    });
});
