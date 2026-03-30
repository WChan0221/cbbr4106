document.addEventListener('DOMContentLoaded', () => {
    // 1. Sidebar Toggle Logic
    const toggleSidebar = document.querySelector('.toggle-sidebar');
    const sidebar = document.getElementById('sidebar');
    
    toggleSidebar.addEventListener('click', () => {
        sidebar.classList.toggle('hide');
    });

    // 2. Profile Dropdown Logic
    const profileImg = document.querySelector('.profile img');
    const profileLink = document.querySelector('.profile-link');

    profileImg.addEventListener('click', (e) => {
        profileLink.classList.toggle('show');
        e.stopPropagation(); // Prevents click from bubbling to window
    });

    window.addEventListener('click', () => {
        if (profileLink.classList.contains('show')) {
            profileLink.classList.remove('show');
        }
    });

    // 3. Course Data (Specific dates for each subject)
    const courseData = {
        "Python": {
            title: "CBPY 4103 - Introduction to Python",
            assessment: "20 April 2026",
            assignment: "25 April 2026",
            exam: "10 May 2026"
        },
        "Management": {
            title: "CBIM 3214 - Introduction to Management",
            assessment: "15 April 2026",
            assignment: "20 April 2026",
            exam: "05 May 2026"
        },
        "ComputerScience": {
            title: "CBCS 4111 - Introduction to Computer Science",
            assessment: "13 April 2026",
            assignment: "17 April 2026",
            exam: "03 May 2026"
        }
    };

    // 4. Tab Switching Logic
    const tabs = document.querySelectorAll('#courseTabs .nav-link');
    const titleHeader = document.getElementById('currentCourseTitle');
    const tableBody = document.getElementById('scheduleTableBody');
    const container = document.getElementById('scheduleContainer');

    function updateTable(courseKey) {
        const data = courseData[courseKey];
        
        // Update Title
        titleHeader.innerText = data.title;

        // Update Table Rows
        tableBody.innerHTML = `
            <tr>
                <th scope="row">Assessment Completion Date</th>
                <td>${data.assessment}</td>
                <td><span class="badge bg-warning text-dark">Upcoming</span></td>
            </tr>
            <tr>
                <th scope="row">Assignment Submission Date</th>
                <td>${data.assignment}</td>
                <td><span class="badge bg-info text-dark">Open</span></td>
            </tr>
            <tr>
                <th scope="row">Examination Date</th>
                <td>${data.exam}</td>
                <td><span class="badge bg-secondary">Scheduled</span></td>
            </tr>
        `;

        // Trigger animation effect
        container.classList.remove('fade-in');
        void container.offsetWidth; // Trigger reflow to restart animation
        container.classList.add('fade-in');
    }

    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            e.preventDefault();
            // Remove active class from all tabs, add to clicked tab
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Fetch data based on the data-course attribute and update table
            const selectedCourse = tab.getAttribute('data-course');
            updateTable(selectedCourse);
        });
    });

    // Initialize table with the first tab's data on load
    updateTable("Python");

    // 5. Clock Initialization
    updateTime();
    setInterval(updateTime, 1000);
});

// --- Helper Functions ---

function updateTime() {
    const now = new Date();
    const dateOpt = { timeZone: "Asia/Kuala_Lumpur", year: "numeric", month: "long", day: "2-digit" };
    const timeOpt = { timeZone: "Asia/Kuala_Lumpur", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true };
    
    const dateElement = document.getElementById("date");
    const timeElement = document.getElementById("time");
    
    if(dateElement && timeElement) {
        dateElement.innerHTML = now.toLocaleDateString("en-US", dateOpt);
        timeElement.innerHTML = now.toLocaleTimeString("en-US", timeOpt);
    }
}