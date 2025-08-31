  if(localStorage.getItem("isLoggedIn") !== "true"){
    window.location.href = "login.html";
  }

const navUser = document.getElementById('nav-user');

// Check if user is logged in
const username = localStorage.getItem('currentUser');

if(username){
  // User is logged in: show username + logout button
  navUser.innerHTML = `
    <span>${username}</span>
    <button id="logoutBtn">Logout</button>
  `;

  // Logout functionality
  const logoutBtn = document.getElementById('logoutBtn');
  logoutBtn.addEventListener('click', () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("currentUser");
    window.location.href = "login.html";
  });

} else {
  // User not logged in: show Sign In button
  navUser.innerHTML = `<button id="signinBtn">Sign In</button>`;
  
  const signinBtn = document.getElementById('signinBtn');
  signinBtn.addEventListener('click', () => {
    window.location.href = "login.html";
  });
}


const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const usernameInput = document.getElementById('username').value;
  const passwordInput = document.getElementById('password').value;

  if(usernameInput && passwordInput){
    // Save login info
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("currentUser", usernameInput);
    window.location.href = "index.html"; // redirect after login
  } else {
    alert("Please enter both username and password");
  }
});


const track = document.getElementById('wishlist');
  const prev = document.querySelector('.w-btn.prev');
  const next = document.querySelector('.w-btn.next');

  function scrollByAmount(dir = 1) {
    const amount = Math.max(track.clientWidth * 0.8, 240); // 80% of view or at least 240px
    track.scrollBy({ left: amount * dir, behavior: 'smooth' });
  }
  next.addEventListener('click', () => scrollByAmount(+1));
  prev.addEventListener('click', () => scrollByAmount(-1));

  // Drag-to-scroll (desktop)
  let isDown = false, startX = 0, startScroll = 0;
  track.addEventListener('mousedown', (e) => { isDown = true; startX = e.pageX; startScroll = track.scrollLeft; });
  window.addEventListener('mouseup', () => { isDown = false; });
  track.addEventListener('mouseleave', () => { isDown = false; });
  track.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    const dx = e.pageX - startX;
    track.scrollLeft = startScroll - dx;
  });