// Sidebar Dropdown Menu
const allDropdown = document.querySelectorAll('#sidebar .side-dropdown');
const sidebar = document.getElementById('sidebar');

allDropdown.forEach(item => {
    const a = item.parentElement.querySelector('a:first-child');
    a.addEventListener('click', function (e) {
        e.preventDefault();

        if (!this.classList.contains('drop')) {
            allDropdown.forEach(i => {
                const aLink = i.parentElement.querySelector('a:first-child');
                aLink.classList.remove('drop');
                i.classList.remove('show');
            })
        }
        this.classList.toggle('drop');
        item.classList.toggle('show');
    })
})

sidebar.addEventListener('mouseleave', function () {
    if (this.classList.contains('hide')) {
        allDropdown.forEach(item => {
            const a = item.parentElement.querySelector('a:first-child');
            a.classList.remove('drop');
            item.classList.remove('show');
        })
        allSideDivider.forEach(item => {
            item.textContent = ""
        })
    }
})

sidebar.addEventListener('mouseenter', function () {
    if (this.classList.contains('hide')) {
        allSideDivider.forEach(item => {
            item.textContent = item.dataset.text;
        })
    }
})

// Profile Dropdown Menu
const profile = document.querySelector('nav .profile');
const imgProfile = profile.querySelector('img');
const dropdownProfile = profile.querySelector('.profile-link');

imgProfile.addEventListener('click', function () {
    dropdownProfile.classList.toggle('show');
})

window.addEventListener('click', function (e) {
    if (e.target !== imgProfile) {
        if (e.target !== dropdownProfile) {
            if (dropdownProfile.classList.contains('show')) {
                dropdownProfile.classList.remove('show');
            }
        }
    }
})

// Sidebar Collapse
const toggleSidebar = document.querySelector('nav .toggle-sidebar');
const allSideDivider = document.querySelectorAll('#sidebar .divider');

if (sidebar.classList.contains('hide')) {
    allSideDivider.forEach(item => {
        item.textContent = ""
    })
    allDropdown.forEach(item => {
        const a = item.parentElement.querySelector('a:first-child');
        a.classList.remove('drop');
        item.classList.remove('show');
    })
} else {
    allSideDivider.forEach(item => {
        item.textContent = item.dataset.text;
    })
}

toggleSidebar.addEventListener('click', function () {
    sidebar.classList.toggle('hide');

    if (sidebar.classList.contains('hide')) {
        allSideDivider.forEach(item => {
            item.textContent = ""
        })
        allDropdown.forEach(item => {
            const a = item.parentElement.querySelector('a:first-child');
            a.classList.remove('drop');
            item.classList.remove('show');
        })
    } else {
        allSideDivider.forEach(item => {
            item.textContent = item.dataset.text;
        })
    }
})

// QR Code Generation (Safeguarded for pages that don't have it)
function generateQRCode() {
    const qrCodeContainer = document.getElementById('qrcode');
    const modalQRCodeContainer = document.getElementById('modalQRCode');

    const currentTime = new Date().toLocaleString("en-US", { timeZone: "Asia/Kuala_Lumpur" });
    const qrText = `Generated at: ${currentTime}`;

    if (qrCodeContainer) {
        qrCodeContainer.innerHTML = '';
        new QRCode(qrCodeContainer, {
            text: qrText,
            width: 200,
            height: 200,
            colorDark: "#000000",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H
        });
    }

    if (modalQRCodeContainer) {
        modalQRCodeContainer.innerHTML = '';
        new QRCode(modalQRCodeContainer, {
            text: qrText,
            width: 300,
            height: 300,
            colorDark: "#000000",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H
        });
    }
}

// Countdown Logic (Safeguarded)
function updateCountdown() {
    const countdownDisplay = document.getElementById('countdown');
    if (!countdownDisplay) return;

    const now = new Date().toLocaleString("en-US", { timeZone: "Asia/Kuala_Lumpur" });
    const currentTime = new Date(now);

    const nextMidnight = new Date(currentTime);
    nextMidnight.setHours(24, 0, 0, 0); 

    const timeDifference = nextMidnight - currentTime;
    const hours = Math.floor(timeDifference / (1000 * 60 * 60));
    const minutes = Math.floor((timeDifference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeDifference % (1000 * 60)) / 1000);

    countdownDisplay.textContent = `Time until next refresh: ${hours}h ${minutes}m ${seconds}s`;
}

// Time Update Logic (Safeguarded)
function updateTime() {
    const dateElement = document.getElementById("date");
    const timeElement = document.getElementById("time");

    if (!dateElement || !timeElement) return;

    let now = new Date();
    
    let dateOptions = { timeZone: "Asia/Kuala_Lumpur", year: "numeric", month: "long", day: "2-digit" };
    let timeOptions = { timeZone: "Asia/Kuala_Lumpur", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true };

    dateElement.innerHTML = now.toLocaleDateString("en-US", dateOptions);
    timeElement.innerHTML = now.toLocaleTimeString("en-US", timeOptions);
}

// Initialize Global Intervals
generateQRCode();
setInterval(generateQRCode, 86400000); // 24 hours
setInterval(updateCountdown, 1000);
setInterval(updateTime, 1000);
window.onload = updateTime;

// Initialize Chart.js (Only if canvas exists)
document.addEventListener("DOMContentLoaded", function() {
    const ctx = document.getElementById('myChart');
    if (ctx) {
        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Tuition Fee', 'Miscellaneous', 'Penalties'],
                datasets: [{
                    label: 'Expenses (RM)',
                    data: [1853, 500, 200],
                    backgroundColor: [
                        '#695cfe', // Primary
                        '#1775f1', // Blue
                        '#dd571c'  // Orange
                    ],
                    hoverOffset: 4,
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                    }
                }
            }
        });
    }
});