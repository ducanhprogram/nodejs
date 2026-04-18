document.addEventListener("DOMContentLoaded", function () {
    initFormValidation("createPostForm");
    setupFileUpload("postFeaturedImage", "postFeaturedImagePreview", "postFeaturedImageUpload");

    const postTitle = document.getElementById("postTitle");
    if (postTitle) {
        postTitle.addEventListener("blur", function () {
            const slugInput = document.getElementById("postSlug");
            if (slugInput && !slugInput.value.trim()) {
                slugInput.value = this.value.trim().toLowerCase().replace(/[^a-z0-9\s]/g, "").replace(/\s+/g, "-");
            }
        });
    }

    const postStatus = document.getElementById("postStatus");
    if (postStatus) {
        postStatus.addEventListener("change", function () {
            const scheduledDateContainer = document.getElementById("scheduledDateContainer");
            const scheduledDateInput = document.getElementById("postScheduledDate");

            if (!scheduledDateContainer || !scheduledDateInput) {
                return;
            }

            if (this.value === "scheduled") {
                scheduledDateContainer.style.display = "block";
                scheduledDateInput.required = true;
            } else {
                scheduledDateContainer.style.display = "none";
                scheduledDateInput.required = false;
            }
        });
    }

    const createPostForm = document.getElementById("createPostForm");
    if (createPostForm) {
        createPostForm.addEventListener("submit", function (event) {
            event.preventDefault();

            if (validateForm("createPostForm")) {
                const status = document.getElementById("postStatus").value;
                if (status === "scheduled") {
                    const scheduledDateInput = document.getElementById("postScheduledDate");
                    const scheduledDate = scheduledDateInput.value;
                    if (!scheduledDate) {
                        showError(scheduledDateInput, "Please select a scheduled date.");
                        return;
                    }
                }

                const formData = {
                    title: document.getElementById("postTitle").value,
                    slug: document.getElementById("postSlug").value,
                    excerpt: document.getElementById("postExcerpt").value,
                    content: document.getElementById("postContent").value,
                    topic: document.getElementById("postTopic").value,
                    status: document.getElementById("postStatus").value,
                    tags: document.getElementById("postTags").value,
                    author: document.getElementById("postAuthor").value,
                    scheduledDate: document.getElementById("postScheduledDate").value || null,
                    metaTitle: document.getElementById("postMetaTitle").value,
                    metaDescription: document.getElementById("postMetaDescription").value,
                    allowComments: document.getElementById("allowComments").checked,
                    featuredPost: document.getElementById("featuredPost").checked,
                    notifySubscribers: document.getElementById("notifySubscribers").checked,
                };

                console.log("Creating new post...");
                console.log("Form data:", formData);
                showMessage("successMessage", "Post has been created successfully.", 3000);
                setTimeout(() => {
                    window.location.href = "posts.html";
                }, 2000);
            }
        });
    }

    const cancelBtn = document.getElementById("cancelBtn");
    if (cancelBtn) {
        cancelBtn.addEventListener("click", function () {
            window.location.href = "posts.html";
        });
    }
});
