// Sidebar Dropdown Menu
const allDropdown = document.querySelectorAll('#sidebar .side-dropdown');
const sidebar = document.getElementById('sidebar');

allDropdown.forEach(item => {
    const a = item.parentElement.querySelector('a:first-child');
    a.addEventListener('click', function(e) {
        e.preventDefault();
        
        if(!this.classList.contains('drop')) {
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
    if(this.classList.contains('hide')) {
        allDropdown.forEach(item => {
            const a = item.parentElement.querySelector('a:first-child');
            a.classList.remove('drop');
            item.classList.remove('show');
        })
    }
})

sidebar.addEventListener('mouseenter', function() {
    // Handling sidebars text dividers safely
    const allSideDivider = document.querySelectorAll('#sidebar .divider');
    if(this.classList.contains('hide')) {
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
    allSideDivider.forEach(item => item.textContent = "");
    allDropdown.forEach(item => {
        const a = item.parentElement.querySelector('a:first-child');
        a.classList.remove('drop');
        item.classList.remove('show');
    });
} else {
    allSideDivider.forEach(item => item.textContent = item.dataset.text);
}

toggleSidebar.addEventListener('click', function() {
    sidebar.classList.toggle('hide');

    if(sidebar.classList.contains('hide')){
        allSideDivider.forEach(item => item.textContent = "");
        allDropdown.forEach(item => {
            const a = item.parentElement.querySelector('a:first-child');
            a.classList.remove('drop');
            item.classList.remove('show');
        })
    } else {
        allSideDivider.forEach(item => item.textContent = item.dataset.text);
    }
})

// Corrected QR Code Logic (Merged the duplicates)
function generateQRCode() {
    const qrCodeContainer = document.getElementById('qrcode');
    const modalQRCodeContainer = document.getElementById('modalQRCode');

    const currentTime = new Date().toLocaleString("en-US", { timeZone: "Asia/Kuala_Lumpur" });
    const qrText = `Generated at: ${currentTime}`;

    if (qrCodeContainer) {
        qrCodeContainer.innerHTML = '';
        new QRCode(qrCodeContainer, {
            text: qrText,
            width: 200, height: 200,
            colorDark: "#000000", colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H
        });
    }

    if (modalQRCodeContainer) {
        modalQRCodeContainer.innerHTML = '';
        new QRCode(modalQRCodeContainer, {
            text: qrText,
            width: 300, height: 300,
            colorDark: "#000000", colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H
        });
    }
}

// Countdown Logic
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

// Clock Logic
function updateTime() {
    let now = new Date();
    
    let dateOptions = { timeZone: "Asia/Kuala_Lumpur", year: "numeric", month: "long", day: "2-digit" };
    let timeOptions = { timeZone: "Asia/Kuala_Lumpur", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true };

    let dateString = now.toLocaleDateString("en-US", dateOptions);
    let timeString = now.toLocaleTimeString("en-US", timeOptions);

    let dateEl = document.getElementById("date");
    let timeEl = document.getElementById("time");
    
    if (dateEl) dateEl.innerHTML = dateString;
    if (timeEl) timeEl.innerHTML = timeString;
}

// --- NEW LOGIC: Dynamic User Table Updates ---
const addUserForm = document.getElementById('addUserForm');
const userTableBody = document.getElementById('userTableBody');

if (addUserForm) {
    addUserForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Stop the page from refreshing

        // 1. Gather values from the form inputs
        const username = document.getElementById('inputUsername').value;
        const email = document.getElementById('inputEmail').value;
        const password = document.getElementById('inputPassword').value;
        const role = document.getElementById('inputRole').value;

        // 2. Determine the next row number based on existing table rows
        const currentRows = userTableBody.getElementsByTagName('tr');
        const nextId = currentRows.length + 1;

        // 3. Create a new table row element
        const newRow = document.createElement('tr');
        
        // 4. Inject the HTML into the new row
        newRow.innerHTML = `
            <th scope="row">${nextId}</th>
            <td>${username}</td>
            <td>${password}</td>
            <td><span class="badge bg-success">Active</span></td>
            <td>${email}</td>
            <td>${role}</td>
        `;

        // 5. Append the new row to our table body
        userTableBody.appendChild(newRow);

        // 6. Hide the Bootstrap Modal
        const modalElement = document.getElementById('staticBackdrop');
        const modalInstance = bootstrap.Modal.getInstance(modalElement);
        modalInstance.hide();

        // 7. Clear the form for the next time it opens
        addUserForm.reset();
    });
}

// Initialization Triggers
generateQRCode();
setInterval(generateQRCode, 86400000); 
setInterval(updateCountdown, 1000); 
setInterval(updateTime, 1000); 
window.onload = updateTime;