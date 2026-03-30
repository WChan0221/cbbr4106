// Sidebar Dropdown Menu
const allDropdown= document.querySelectorAll('#sidebar .side-dropdown');
const sidebar = document.getElementById('sidebar');

allDropdown.forEach(item=>{
    const a = item.parentElement.querySelector('a:first-child');
    a.addEventListener('click',function(e){
        e.preventDefault();
        
        if(!this.classList.contains('drop')){
            allDropdown.forEach(i=>{
                const aLink = i.parentElement.querySelector('a:first-child');
                aLink.classList.remove('drop'); 
                i.classList.remove('show');
           })
        }
        this.classList.toggle('drop'); 
        item.classList.toggle('show');
    })
})

sidebar.addEventListener('mouseleave',function(){
    if(this.classList.contains('hide')) {
        allDropdown.forEach(item => {
            const a = item.parentElement.querySelector('a:first-child');
            a.classList.remove('drop');
            item.classList.remove('show');
        })
        allSideDivider.forEach(item=> {
            item.textContent = ""
        })
    }
})

sidebar.addEventListener('mouseenter',function(){
    if(this.classList.contains('hide')) {
        allDropdown.forEach(item => {
            const a = item.parentElement.querySelector('a:first-child');
            a.classList.remove('drop');
            item.classList.remove('show');
        })
        allSideDivider.forEach(item=> {
            item.textContent = item.dataset.text;
        })
    }
})

// Profile Dropdown Menu
const profile = document.querySelector('nav .profile');
const imgProfile = profile.querySelector('img');
const dropdownProfile = profile.querySelector('.profile-link');

imgProfile.addEventListener('click', function(){
    dropdownProfile.classList.toggle('show');
})

window.addEventListener('click',function(e){
    if(e.target !== imgProfile){
        if(e.target !== dropdownProfile){
            if(dropdownProfile.classList.contains('show')){
                dropdownProfile.classList.remove('show');
            }
        }
    }
})

// Sidebar Collapse
const toggleSidebar = document.querySelector('nav .toggle-sidebar');
const allSideDivider = document.querySelectorAll('#sidebar .divider');

if(sidebar.classList.contains('hide')){
    allSideDivider.forEach(item=> { item.textContent = "" })
    allDropdown.forEach(item=>{
        const a = item.parentElement.querySelector('a:first-child');
        a.classList.remove('drop');
        item.classList.remove('show');
    })
} else {
    allSideDivider.forEach(item=> { item.textContent = item.dataset.text; })
}

toggleSidebar.addEventListener('click',function(){
    sidebar.classList.toggle('hide');

    if(sidebar.classList.contains('hide')){
        allSideDivider.forEach(item=> { item.textContent = "" })
        allDropdown.forEach(item=>{
            const a = item.parentElement.querySelector('a:first-child');
            a.classList.remove('drop');
            item.classList.remove('show');
        })
    } else {
        allSideDivider.forEach(item=> { item.textContent = item.dataset.text; })
    }
})

// QR Code Logic
function generateQRCode() {
    const qrCodeContainer = document.getElementById('qrcode');
    const modalQRCodeContainer = document.getElementById('modalQRCode');
    
    if(!qrCodeContainer) return;

    qrCodeContainer.innerHTML = '';
    if(modalQRCodeContainer) modalQRCodeContainer.innerHTML = '';

    const currentTime = new Date().toLocaleString("en-US", { timeZone: "Asia/Kuala_Lumpur" });
    const qrText = `Generated at: ${currentTime}`;

    new QRCode(qrCodeContainer, {
      text: qrText,
      width: 200, height: 200,
      colorDark: "#000000", colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.H
    });

    if(modalQRCodeContainer) {
        new QRCode(modalQRCodeContainer, {
        text: qrText,
        width: 300, height: 300,
        colorDark: "#000000", colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
        });
    }
}

function updateCountdown() {
    const countdownDisplay = document.getElementById('countdown');
    if(!countdownDisplay) return;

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

function updateTime() {
    const dateEl = document.getElementById("date");
    const timeEl = document.getElementById("time");
    if(!dateEl || !timeEl) return;

    let now = new Date();
    let dateOptions = { timeZone: "Asia/Kuala_Lumpur", year: "numeric", month: "long", day: "2-digit" };
    let timeOptions = { timeZone: "Asia/Kuala_Lumpur", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true };

    dateEl.innerHTML = now.toLocaleDateString("en-US", dateOptions);
    timeEl.innerHTML = now.toLocaleTimeString("en-US", timeOptions);
}

// Initial calls
generateQRCode();
setInterval(generateQRCode, 86400000); 
setInterval(updateCountdown, 1000); 
setInterval(updateTime, 1000);
window.onload = updateTime; 

// --- CHART.JS INITIALIZATION FOR ANALYTICS PAGE ---
document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Line Chart (User Growth)
    const ctxGrowth = document.getElementById('growthChart');
    if(ctxGrowth) {
        new Chart(ctxGrowth, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
                datasets: [{
                    label: 'New Users',
                    data: [65, 80, 105, 140, 180, 220, 290, 310, 345, 400],
                    borderColor: '#695cfe', 
                    backgroundColor: 'rgba(105, 92, 254, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: { beginAtZero: true, grid: { borderDash: [5, 5] } },
                    x: { grid: { display: false } }
                }
            }
        });
    }

    // 2. Doughnut Chart (Course Categories)
    const ctxCategory = document.getElementById('categoryChart');
    if(ctxCategory) {
        new Chart(ctxCategory, {
            type: 'doughnut',
            data: {
                labels: ['Web Dev', 'Data Science', 'UI/UX', 'Marketing'],
                datasets: [{
                    data: [45, 25, 20, 10],
                    backgroundColor: [
                        '#695cfe', 
                        '#1775f1', 
                        '#dd571c', 
                        '#FF0000'  
                    ],
                    borderWidth: 0,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            usePointStyle: true,
                            padding: 20
                        }
                    }
                },
                cutout: '70%'
            }
        });
    }
});