// --- Sidebar Dropdown Menu ---
const allDropdown = document.querySelectorAll('#sidebar .side-dropdown');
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

const allSideDivider = document.querySelectorAll('#sidebar .divider');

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
    
// --- Profile Dropdown Menu ---
const profile = document.querySelector('nav .profile');
const imgProfile = profile.querySelector('img');
const dropdownProfile = profile.querySelector('.profile-link');

if (imgProfile) {
    imgProfile.addEventListener('click', function(){
        dropdownProfile.classList.toggle('show');
    })
}

window.addEventListener('click',function(e){
    if(e.target !== imgProfile){
        if(e.target !== dropdownProfile){
            if(dropdownProfile && dropdownProfile.classList.contains('show')){
                dropdownProfile.classList.remove('show');
            }
        }
    }
})

// --- Sidebar Collapse ---
const toggleSidebar = document.querySelector('nav .toggle-sidebar');

if(sidebar.classList.contains('hide')){
    allSideDivider.forEach(item=> {
        item.textContent = ""
    })
    allDropdown.forEach(item=>{
        const a = item.parentElement.querySelector('a:first-child');
        a.classList.remove('drop');
        item.classList.remove('show');
    })
}else{
    allSideDivider.forEach(item=> {
        item.textContent = item.dataset.text;
    })
}

if (toggleSidebar) {
    toggleSidebar.addEventListener('click',function(){
        sidebar.classList.toggle('hide');

        if(sidebar.classList.contains('hide')){
            allSideDivider.forEach(item=> {
                item.textContent = ""
            })
            allDropdown.forEach(item=>{
                const a = item.parentElement.querySelector('a:first-child');
                a.classList.remove('drop');
                item.classList.remove('show');
            })
        }else{
            allSideDivider.forEach(item=> {
                item.textContent = item.dataset.text;
            })
        }
    })
}

// --- Assignment Days Left Calculator ---
function calculateDaysLeft() {
    const deadlines = {
        'cbpy-days': new Date('2026-04-25T23:59:59'),
        'cbim-days': new Date('2026-04-20T23:59:59'),
        'cbcs-days': new Date('2026-04-17T23:59:59')
    };

    const now = new Date();

    for (const [id, deadline] of Object.entries(deadlines)) {
        const element = document.getElementById(id);
        if (element) {
            const timeDifference = deadline - now;
            
            if (timeDifference < 0) {
                element.textContent = "Overdue";
                element.style.color = "red";
            } else {
                const daysLeft = Math.ceil(timeDifference / (1000 * 60 * 60 * 24));
                element.textContent = daysLeft + " Days";
            }
        }
    }
}

// --- Submit and Reset Button Logic ---
function initializeUploadLogic() {
    const assignmentPanes = document.querySelectorAll('.tab-pane');

    assignmentPanes.forEach(pane => {
        const fileInput = pane.querySelector('input[type="file"]');
        const submitBtn = pane.querySelector('.btn-primary');
        const resetBtn = pane.querySelector('.btn-secondary');

        // Submit Button Logic
        if (submitBtn && fileInput) {
            submitBtn.addEventListener('click', () => {
                if (fileInput.files.length > 0) {
                    const fileName = fileInput.files[0].name;
                    
                    if (fileName.toLowerCase().endsWith('.pdf')) {
                        alert(`✅ Success! Your assignment "${fileName}" has been submitted.`);
                        fileInput.value = ''; // Clear file after submission
                    } else {
                        alert('❌ Invalid file format. Please attach a PDF document.');
                    }
                } else {
                    alert('⚠️ Reminder: Please attach a PDF file before clicking submit!');
                }
            });
        }

        // Reset Button Logic
        if (resetBtn && fileInput) {
            resetBtn.addEventListener('click', () => {
                fileInput.value = ''; 
            });
        }
    });
}


// --- Safe execution for other shared code (QR, Clock, etc) ---
function generateQRCode() {
    const qrCodeContainer = document.getElementById('qrcode');
    const modalQRCodeContainer = document.getElementById('modalQRCode');

    if(!qrCodeContainer) return; 

    qrCodeContainer.innerHTML = '';
    const currentTime = new Date().toLocaleString("en-US", { timeZone: "Asia/Kuala_Lumpur" });
    const qrText = `Generated at: ${currentTime}`;

    new QRCode(qrCodeContainer, {
      text: qrText,
      width: 200,
      height: 200,
      colorDark: "#000000",
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.H
    });

    if(modalQRCodeContainer) {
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

// --- Initialization on Page Load ---
window.addEventListener('load', () => {
    calculateDaysLeft();
    initializeUploadLogic();
    updateTime();
});

generateQRCode();
setInterval(generateQRCode, 86400000); 
setInterval(updateCountdown, 1000); 
setInterval(updateTime, 1000);