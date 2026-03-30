//Sidebar Dropdown Menu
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
    

//Profile Dropdown Menu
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


//Sidebar Collapse
const toggleSidebar = document.querySelector('nav .toggle-sidebar');
const allSideDivider = document.querySelectorAll('#sidebar .divider');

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

function generateQRCode() {
    const qrCodeContainer = document.getElementById('qrcode');
    if(!qrCodeContainer) return; // safeguard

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
}

function updateCountdown() {
    const countdownDisplay = document.getElementById('countdown');
    if(!countdownDisplay) return; // safeguard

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

// Check if functions exist on this page before running
if(document.getElementById('qrcode')) {
    generateQRCode();
    setInterval(generateQRCode, 86400000); 
}

if(document.getElementById('countdown')){
    setInterval(updateCountdown, 1000); 
}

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

    if(document.getElementById("date")) document.getElementById("date").innerHTML = dateString;
    if(document.getElementById("time")) document.getElementById("time").innerHTML = timeString;
}

setInterval(updateTime, 1000); 
window.onload = updateTime; 

// ==========================================
// NEW FEATURE: LIBRARY SEARCH FILTER
// ==========================================
const searchInput = document.getElementById('searchInput');

if (searchInput) {
    searchInput.addEventListener('keyup', function() {
        // Get the search term and convert it to lowercase
        const filter = searchInput.value.toLowerCase();
        
        // Find all the book cards on the page
        const bookCards = document.querySelectorAll('.book-card');

        // Loop through all cards
        bookCards.forEach(card => {
            // Find the title text inside this specific card
            const title = card.querySelector('.book-title').textContent.toLowerCase();
            
            // If the title contains the search letters, show it. Otherwise, hide it!
            if (title.includes(filter)) {
                card.style.display = '';
            } else {
                card.style.display = 'none';
            }
        });
    });
}