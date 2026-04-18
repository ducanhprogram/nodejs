document.addEventListener("DOMContentLoaded", function () {
    const urlParams = new URLSearchParams(window.location.search);
    const postId = urlParams.get("id");

    const editButton = document.getElementById("editButton");
    if (editButton) {
        editButton.href = `edit-post.html?id=${postId}`;
    }

    loadPostDetails(postId);
    loadActivityHistory(postId);
});

function loadPostDetails(postId) {
    const postData = {
        id: postId,
        title: "10 Tips for Better Productivity",
        slug: "10-tips-for-better-productivity",
        author: "John Doe",
        topic: "Productivity",
        status: "Published",
        publishDate: "2023-07-15",
        content:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
        excerpt: "Discover the top 10 habits that can dramatically improve your daily productivity and help you achieve more in less time.",
        featuredImage: "https://via.placeholder.com/800x400",
        tags: ["productivity", "work", "time-management"],
        comments: 15,
        views: 1250,
    };

    document.title = `Post: ${postData.title} | Admin Dashboard`;
    document.getElementById("itemTitle").textContent = postData.title;

    const postHTML = `
        <div class="detail-header">
            <img src="${postData.featuredImage}" alt="${postData.title}" class="post-featured-image">
            <div>
                <h2 class="post-title">${postData.title}</h2>
                <p class="post-slug">Slug: ${postData.slug}</p>
                <div class="post-meta-badges">
                    <span class="badge badge-success">${postData.status}</span>
                    <span class="badge badge-topic">${postData.topic}</span>
                </div>
                <p><strong>Author:</strong> ${postData.author}</p>
                <p><strong>Published:</strong> ${formatDate(postData.publishDate)}</p>
                <p><strong>Stats:</strong> ${postData.comments} comments, ${postData.views} views</p>
            </div>
        </div>
        
        <div class="detail-section">
            <h3>Excerpt</h3>
            <p><em>${postData.excerpt}</em></p>
        </div>
        
        <div class="detail-section">
            <h3>Content</h3>
            <div class="post-content">${postData.content}</div>
        </div>
        
        <div class="detail-section">
            <h3>Tags</h3>
            <div>
                ${postData.tags.map((tag) => `<span class="badge badge-tag">${tag}</span>`).join("")}
            </div>
        </div>
    `;

    document.getElementById("itemContent").innerHTML = postHTML;
}

function loadActivityHistory() {
    const activityData = [
        {
            action: "Post Created",
            date: "2023-07-10 09:30",
            user: "John Doe",
        },
        {
            action: "Edited Content",
            date: "2023-07-12 11:45",
            user: "John Doe",
        },
        {
            action: "Published",
            date: "2023-07-15 08:30",
            user: "Admin",
        },
        {
            action: "Tags Updated",
            date: "2023-07-16 14:20",
            user: "John Doe",
        },
    ];

    const activityHTML = activityData
        .map(
            (activity) => `
        <li class="activity-item">
            <div class="activity-row">
                <div>
                    <i class="fas fa-history activity-icon"></i>
                    <strong>${activity.action}</strong> by ${activity.user}
                </div>
                <div class="activity-time">
                    ${formatDate(activity.date, {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                    })}
                </div>
            </div>
        </li>
    `,
        )
        .join("");

    document.getElementById("activityList").innerHTML = activityHTML;
}
