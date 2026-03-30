// Sidebar Dropdown Menu
const allDropdown = document.querySelectorAll('#sidebar .side-dropdown');
const sidebar = document.getElementById('sidebar');
const toggleSidebar = document.querySelector('nav .toggle-sidebar');
const allSideDivider = document.querySelectorAll('#sidebar .divider');

// Setup Dropdown toggle logic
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

// Sidebar Hover logic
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

// Profile Dropdown Menu Logic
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

// Sidebar Collapse (Hamburger Menu) Toggle Logic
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

// Live Clock for Dashboard
function updateTime() {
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

    const dateEl = document.getElementById("date");
    const timeEl = document.getElementById("time");

    // Only update if the elements exist on the page
    if(dateEl && timeEl) {
        dateEl.innerHTML = dateString;
        timeEl.innerHTML = timeString;
    }
}

setInterval(updateTime, 1000); 
window.onload = updateTime;