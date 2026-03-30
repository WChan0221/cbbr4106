// Sidebar Dropdown Menu
const allDropdown = document.querySelectorAll('#sidebar .side-dropdown');
const sidebar = document.getElementById('sidebar');

allDropdown.forEach(item => {
    const a = item.parentElement.querySelector('a:first-child');
    a.addEventListener('click', function(e) {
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

sidebar.addEventListener('mouseleave', function() {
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

sidebar.addEventListener('mouseenter', function() {
    if (this.classList.contains('hide')) {
        allDropdown.forEach(item => {
            const a = item.parentElement.querySelector('a:first-child');
            a.classList.remove('drop');
            item.classList.remove('show');
        })
        allSideDivider.forEach(item => {
            item.textContent = item.dataset.text;
        })
    }
})

// Profile Dropdown Menu
const profile = document.querySelector('nav .profile');
const imgProfile = profile.querySelector('img');
const dropdownProfile = profile.querySelector('.profile-link');

imgProfile.addEventListener('click', function() {
    dropdownProfile.classList.toggle('show');
})

window.addEventListener('click', function(e) {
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

toggleSidebar.addEventListener('click', function() {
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

// --- HELPDESK FORM SUBMISSION LOGIC ---
const helpdeskForm = document.querySelector('form');
if (helpdeskForm) {
    helpdeskForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevents the page from refreshing to process the form

        // Create a Bootstrap success alert
        const alertHTML = `
            <div class="alert alert-success alert-dismissible fade show mt-3" role="alert" style="border-radius: 10px;">
                <i class='bx bx-check-circle me-2'></i> <strong>Success!</strong> Your ticket has been submitted. Our support team will contact you soon.
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
        `;

        // Insert alert before the form
        helpdeskForm.insertAdjacentHTML('beforebegin', alertHTML);

        // Clear the form inputs after successful submission
        helpdeskForm.reset();

        // Auto-close the alert after 5 seconds
        setTimeout(() => {
            const alertElement = document.querySelector('.alert');
            if (alertElement) {
                const bsAlert = new bootstrap.Alert(alertElement);
                bsAlert.close();
            }
        }, 5000);
    });
}

// --- DASHBOARD WIDGETS (Safely wrapped so they don't cause errors on the Helpdesk page) ---

function generateQRCode() {
    const qrCodeContainer = document.getElementById('qrcode');
    const modalQRCodeContainer = document.getElementById('modalQRCode');

    // Exit the function if we aren't on a page that has a QR code container
    if (!qrCodeContainer) return;

    // Clear the current QR code
    qrCodeContainer.innerHTML = '';
    if (modalQRCodeContainer) {
        modalQRCodeContainer.innerHTML = '';
    }

    // Generate new text for the QR code (current timestamp in Malaysia time)
    const currentTime = new Date().toLocaleString("en-US", { timeZone: "Asia/Kuala_Lumpur" });
    const qrText = `Generated at: ${currentTime}`;

    // Generate the QR code for the page
    new QRCode(qrCodeContainer, {
        text: qrText,
        width: 200,
        height: 200,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });

    // Generate the QR code for the modal content if it exists
    if (modalQRCodeContainer) {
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
    
    // Exit if the countdown element doesn't exist on this page
    if (!countdownDisplay) return;

    // Get the current time in Malaysia time
    const now = new Date().toLocaleString("en-US", { timeZone: "Asia/Kuala_Lumpur" });
    const currentTime = new Date(now);

    // Set the target to midnight of the next day in Malaysia time
    const nextMidnight = new Date(currentTime);
    nextMidnight.setHours(24, 0, 0, 0); // Set to midnight

    // Calculate the time difference in milliseconds
    const timeDifference = nextMidnight - currentTime;

    // Convert the difference to hours, minutes, and seconds
    const hours = Math.floor(timeDifference / (1000 * 60 * 60));
    const minutes = Math.floor((timeDifference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeDifference % (1000 * 60)) / 1000);

    // Display the countdown
    countdownDisplay.textContent = `Time until next refresh: ${hours}h ${minutes}m ${seconds}s`;
}

function updateTime() {
    const dateDisplay = document.getElementById("date");
    const timeDisplay = document.getElementById("time");

    // Exit if the date/time elements don't exist on this page
    if (!dateDisplay || !timeDisplay) return;

    let now = new Date();
    
    let dateOptions = { 
        timeZone: "Asia/Kuala_Lumpur", 
        year: "numeric", 
        month: "long",  
        day: "2-digit"
    };
    
    let timeOptions = { 
        timeZone: "Asia/Kuala_Lumpur", 
        hour: "2-digit", 
        minute: "2-digit", 
        second: "2-digit", 
        hour12: true
    };

    let dateString = now.toLocaleDateString("en-US", dateOptions);
    let timeString = now.toLocaleTimeString("en-US", timeOptions);

    dateDisplay.innerHTML = dateString;
    timeDisplay.innerHTML = timeString;
}

// --- INITIALIZERS ---
// Only start intervals if their corresponding elements exist on the current HTML page

if (document.getElementById('qrcode')) {
    generateQRCode();
    setInterval(generateQRCode, 86400000); // 86400000ms = 24 hours
}

if (document.getElementById('countdown')) {
    setInterval(updateCountdown, 1000); // 1000ms = 1 second
}

if (document.getElementById('date') && document.getElementById('time')) {
    updateTime(); // Run once immediately on load
    setInterval(updateTime, 1000); // refresh every second
}