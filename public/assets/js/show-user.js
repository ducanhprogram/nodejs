document.addEventListener("DOMContentLoaded", function () {
    const root = document.getElementById("userDetailRoot");
    const userId = root && root.dataset ? root.dataset.userId : null;

    const editButton = document.getElementById("editButton");
    if (editButton && userId) {
        editButton.href = `edit-user.html?id=${encodeURIComponent(userId)}`;
    }

    loadActivityHistory(userId);
});

function loadActivityHistory() {
    const activityData = [
        {
            action: "Account Created",
            date: "2023-05-15 14:30",
            user: "Admin",
        },
        {
            action: "Profile Updated",
            date: "2023-06-20 10:15",
            user: "John Doe",
        },
        {
            action: "Role changed to Administrator",
            date: "2023-06-25 09:45",
            user: "Admin",
        },
        {
            action: "Last Login",
            date: "2023-07-18 09:45",
            user: "John Doe",
        },
    ];

    const listEl = document.getElementById("activityList");
    if (!listEl) {
        return;
    }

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

    listEl.innerHTML = activityHTML;
}
