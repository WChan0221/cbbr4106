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

const allSideDivider = document.querySelectorAll('#sidebar .divider');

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

if (sidebar.classList.contains('hide')) {
    allSideDivider.forEach(item => { item.textContent = "" })
    allDropdown.forEach(item => {
        const a = item.parentElement.querySelector('a:first-child');
        a.classList.remove('drop');
        item.classList.remove('show');
    })
} else {
    allSideDivider.forEach(item => { item.textContent = item.dataset.text; })
}

toggleSidebar.addEventListener('click', function() {
    sidebar.classList.toggle('hide');

    if (sidebar.classList.contains('hide')) {
        allSideDivider.forEach(item => { item.textContent = "" })
        allDropdown.forEach(item => {
            const a = item.parentElement.querySelector('a:first-child');
            a.classList.remove('drop');
            item.classList.remove('show');
        })
    } else {
        allSideDivider.forEach(item => { item.textContent = item.dataset.text; })
    }
})

// Time and Date function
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

    document.getElementById("date").innerHTML = dateString;
    document.getElementById("time").innerHTML = timeString;
}

setInterval(updateTime, 1000); 
window.onload = updateTime;

// ==========================================
// COURSE MANAGEMENT: ADD NEW COURSE LOGIC
// ==========================================
document.getElementById('addCourseForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent page refresh

    // 1. Get values from the form
    const code = document.getElementById('inputCourseCode').value;
    const name = document.getElementById('inputCourseName').value;
    const credit = document.getElementById('inputCredit').value;
    const instructor = document.getElementById('inputInstructor').value;
    const status = document.getElementById('inputStatus').value;

    // 2. Set badge color based on status
    let badgeClass = 'bg-success';
    if (status === 'Upcoming') badgeClass = 'bg-warning text-dark';
    if (status === 'Ended') badgeClass = 'bg-secondary';

    // 3. Find table body and calculate the next row number
    const tableBody = document.getElementById('courseTableBody');
    const rowCount = tableBody.getElementsByTagName('tr').length + 1;

    // 4. Create new table row
    const newRow = document.createElement('tr');
    newRow.innerHTML = `
        <th scope="row">${rowCount}</th>
        <td>${code}</td>
        <td>${name}</td>
        <td>${credit}</td>
        <td>${instructor}</td>
        <td><span class="badge ${badgeClass}">${status}</span></td>
    `;

    // 5. Append the row to the table
    tableBody.appendChild(newRow);

    // 6. Close the modal and reset the form
    const modalElement = document.getElementById('staticBackdrop');
    const modalInstance = bootstrap.Modal.getInstance(modalElement);
    modalInstance.hide();
    
    this.reset(); // Clear the inputs
});