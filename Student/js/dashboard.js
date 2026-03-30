document.addEventListener('DOMContentLoaded', () => {

    /* --- 1. SIDEBAR TOGGLE (No icon change) --- */
    const sidebar = document.getElementById('sidebar');
    const toggleSidebarBtn = document.querySelector('nav .toggle-sidebar');
    const allSideDivider = document.querySelectorAll('#sidebar .divider');

    toggleSidebarBtn.addEventListener('click', function() {
        sidebar.classList.toggle('hide');

        // Clear text on dividers when collapsed, restore when expanded
        if (sidebar.classList.contains('hide')) {
            allSideDivider.forEach(item => { item.textContent = ""; });
        } else {
            allSideDivider.forEach(item => { item.textContent = item.dataset.text; });
        }
    });

    /* --- 2. PROFILE DROPDOWN --- */
    const profile = document.querySelector('nav .profile');
    const imgProfile = profile.querySelector('img');
    const dropdownProfile = profile.querySelector('.profile-link');

    imgProfile.addEventListener('click', function(e) {
        dropdownProfile.classList.toggle('show');
        e.stopPropagation(); 
    });

    window.addEventListener('click', function(e) {
        if (e.target !== imgProfile && e.target !== dropdownProfile) {
            dropdownProfile.classList.remove('show');
        }
    });

    /* --- 3. LIVE DATE & TIME --- */
    function updateTime() {
        let now = new Date();
        
        let dateOptions = { timeZone: "Asia/Kuala_Lumpur", year: "numeric", month: "long", day: "2-digit" };
        let timeOptions = { timeZone: "Asia/Kuala_Lumpur", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true };

        document.getElementById("date").innerHTML = now.toLocaleDateString("en-US", dateOptions);
        document.getElementById("time").innerHTML = now.toLocaleTimeString("en-US", timeOptions);
    }
    setInterval(updateTime, 1000);
    updateTime();

    /* --- 4. QR CODE GENERATION & REFRESH COUNTDOWN --- */
    function generateQRCode() {
        const qrCodeContainer = document.getElementById('qrcode');
        if(!qrCodeContainer) return;

        qrCodeContainer.innerHTML = ''; 
        const currentTime = new Date().toLocaleString("en-US", { timeZone: "Asia/Kuala_Lumpur" });
        
        new QRCode(qrCodeContainer, {
            text: `Attendance Check-in Code: ${currentTime}`,
            width: 150,
            height: 150,
            colorDark: "#000000",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H
        });
    }

    function updateCountdown() {
        const countdownDisplay = document.getElementById('countdown');
        if(!countdownDisplay) return;

        const now = new Date();
        const nextMidnight = new Date();
        nextMidnight.setHours(24, 0, 0, 0); 
        
        const diff = nextMidnight - now;
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        countdownDisplay.textContent = `Next refresh in: ${hours}h ${minutes}m ${seconds}s`;
    }

    generateQRCode();
    setInterval(generateQRCode, 86400000); 
    setInterval(updateCountdown, 1000);

    /* --- 5. DYNAMIC DAYS LEFT FOR DEADLINES --- */
    const deadlineElements = document.querySelectorAll('.days-left');
    deadlineElements.forEach(el => {
        const deadlineStr = el.getAttribute('data-deadline');
        if (deadlineStr) {
            const deadlineDate = new Date(deadlineStr);
            const today = new Date();
            const diffTime = deadlineDate - today;
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
            
            if (diffDays > 0) {
                el.textContent = `${diffDays} Days Left`;
            } else if (diffDays === 0) {
                el.textContent = "Due Today!";
            } else {
                el.textContent = "Overdue";
                el.classList.replace('text-warning', 'text-danger');
                el.classList.replace('text-info', 'text-danger');
            }
        }
    });

    /* --- 6. CHART.JS INITIALIZATION --- */
    const ctx = document.getElementById('myChart');
    if(ctx) {
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['CBPY 4103', 'CBIM 3214', 'CBCS 4111'],
                datasets: [{
                    label: 'Course Progress (%)',
                    data: [80, 76, 67],
                    backgroundColor: [
                        'rgba(105, 92, 254, 0.7)',
                        'rgba(255, 99, 132, 0.7)',
                        'rgba(54, 162, 235, 0.7)'
                    ],
                    borderColor: [
                        'rgb(105, 92, 254)',
                        'rgb(255, 99, 132)',
                        'rgb(54, 162, 235)'
                    ],
                    borderWidth: 1,
                    borderRadius: 5
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100
                    }
                }
            }
        });
    }
});