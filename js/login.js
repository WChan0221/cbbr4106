// Wait for the DOM to fully load before attaching event listeners
document.addEventListener('DOMContentLoaded', () => {
  
  // Elements
  const container = document.getElementById('login-container');
  const userBtn = document.querySelector('.user-btn');
  const adminBtn = document.querySelector('.admin-btn');
  const forms = document.querySelectorAll('form');

  // Fade-in transition on page load
  setTimeout(() => {
    container.style.transition = 'opacity 0.6s ease-in-out';
    container.style.opacity = '1';
  }, 100);

  // Toggle to Administrator Portal
  adminBtn.addEventListener('click', () => {
    container.classList.add('active');
  });

  // Toggle to Learner Portal
  userBtn.addEventListener('click', () => {
    container.classList.remove('active');
  });

  // Handle form submissions
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault(); // Prevent page reload
      
      const formBox = form.closest('.form-box');
      const usernameInput = form.querySelector('input[type="text"]');
      const passwordInput = form.querySelector('input[type="password"]');
      const submitBtn = form.querySelector('button[type="submit"]');
      
      const username = usernameInput.value.trim();
      const password = passwordInput.value;

      // Temporary visual loading state for the button
      const originalBtnText = submitBtn.textContent;
      submitBtn.textContent = 'Authenticating...';
      submitBtn.style.opacity = '0.8';
      submitBtn.disabled = true;

      // Simulate a network request delay
      setTimeout(() => {
        // Determine which portal is being accessed
        if (formBox.classList.contains('user')) {
          
          // --- LEARNER PORTAL HARDCODED LOGIC ---
          if (username === 'learner1' && password === 'learn123') {
            console.log('Learner Login:', { username });
            // Redirect to Student dashboard
            window.location.href = 'Student/dashboard.html';
          } else {
            console.error('Learner Login Failed');
            alert('Invalid Learner username or password. Please try again.');
          }

        } else if (formBox.classList.contains('admin')) {
          
          // --- ADMIN PORTAL HARDCODED LOGIC ---
          if (username === 'admin' && password === 'admin123') {
            console.log('Administrator Login:', { username });
            // Redirect to Admin dashboard
            window.location.href = 'Admin/dashboard.html';
          } else {
            console.error('Administrator Login Failed');
            alert('Invalid Admin username or password. Please try again.');
          }
        }

        // Reset button state
        submitBtn.textContent = originalBtnText;
        submitBtn.style.opacity = '1';
        submitBtn.disabled = false;
        
        // Clear inputs after failed login attempt
        usernameInput.value = '';
        passwordInput.value = '';

      }, 800); // 800ms simulated delay
    });
  });

});