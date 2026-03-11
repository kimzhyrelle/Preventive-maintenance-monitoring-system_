document.addEventListener("DOMContentLoaded", () => {
    // ===== SEARCH DROPDOWN =====
const searchInput = document.getElementById("searchInput");
const suggestionsList = document.getElementById("suggestionsList");

// Items with corresponding Flask routes
const items = [
    { name: "Dashboard", url: "/dashboard" },
    { name: "Mail", url: "/mail" },
    { name: "Archive", url: "/archive" },
    { name: "Maintenance", url: "/maintenance" },
    { name: "Vehicle/Equipment", url: "/Maintenance_ve" },
    { name: "Masonry Carpentry", url: "/Maintenance_mc" },
    { name: "Plumbing", url: "/Maintenance_pl" },
    { name: "Air Conditioning", url: "/Maintenance_ac" },
    { name: "Electrical", url: "/Maintenance_el" },
    { name: "Overdue Tasks", url: "/overdue" },
    { name: "Profile", url: "/profile" },
    { name: "Tracker", url: "/tracker" }
];
searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase().replace(/\s+|\/+/g, ''); // normalize input
    suggestionsList.innerHTML = "";

    if (query === "") {
        suggestionsList.style.display = "none";
        return;
    }

    // Filter items ignoring spaces and slashes
    const filtered = items.filter(item =>
        item.name.toLowerCase().replace(/\s+|\/+/g, '').includes(query)
    );

    if (filtered.length === 0) {
        suggestionsList.style.display = "none";
        return;
    }

    filtered.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item.name;

        li.addEventListener("click", () => {
            window.location.href = item.url; // redirect to Flask route
        });

        suggestionsList.appendChild(li);
    });

    suggestionsList.style.display = "block";
});

// Optional: press Enter to go to page
searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        const inputNormalized = searchInput.value.toLowerCase().replace(/\s+|\/+/g, '');
        const match = items.find(item =>
            item.name.toLowerCase().replace(/\s+|\/+/g, '') === inputNormalized
        );

        if (match) {
            window.location.href = match.url;
        } else {
            alert("Page not found!");
        }
    }
});

// Close dropdown when clicking outside
document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-container")) {
        suggestionsList.style.display = "none";
    }
});





    // ===== CALENDAR =====
    const monthYear = document.getElementById('month-year');
    const daysContainer = document.getElementById('days');
    const prevButton = document.getElementById('prev');
    const nextButton = document.getElementById('next');
    const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    let currentDate = new Date();
    let today = new Date();

    function renderCalendar(date) {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1).getDay();
        const lastDay = new Date(year, month + 1, 0).getDate();

        monthYear.textContent = `${months[month]} ${year}`;
        daysContainer.innerHTML = '';

        // Previous month's dates
        const prevMonthLastDay = new Date(year, month, 0).getDate();
        for (let i = firstDay; i > 0; i--) {
            const dayDiv = document.createElement('div');
            dayDiv.textContent = prevMonthLastDay - i + 1;
            dayDiv.classList.add('fade');
            daysContainer.appendChild(dayDiv);
        }

        // Current month's dates
        for (let i = 1; i <= lastDay; i++) {
            const dayDiv = document.createElement('div');
            dayDiv.textContent = i;
            if (i === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
                dayDiv.classList.add('today');
            }
            daysContainer.appendChild(dayDiv);
        }

        // Next month's dates
        const nextDays = 42 - daysContainer.children.length; // 6 rows x 7 days = 42
        for (let i = 1; i <= nextDays; i++) {
            const dayDiv = document.createElement('div');
            dayDiv.textContent = i;
            dayDiv.classList.add('fade');
            daysContainer.appendChild(dayDiv);
        }
    }

    renderCalendar(currentDate);

    prevButton.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() - 1);
        renderCalendar(currentDate);
    });

    nextButton.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() + 1);
        renderCalendar(currentDate);
    });
});



/*    // ===== SIDEBAR TOGGLE (MAIL SECTION NAVIGATION)===== // */
 const composeBtn = document.querySelector('.compose');

  composeBtn.addEventListener('click', () => {
    composeBtn.classList.toggle('active');
  });


  // ===== NOTIFICATION BOX ===== //
   
  //====== active button mail ======//
  document.addEventListener("DOMContentLoaded", () => {
  const tabs = document.querySelectorAll(".inbox, .sent, .trash");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      // Remove 'active' from all tabs
      tabs.forEach(t => t.classList.remove("active"));
      // Add 'active' to the clicked tab
      tab.classList.add("active");
    });
  });
});