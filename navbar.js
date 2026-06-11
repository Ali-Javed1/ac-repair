const newNavbarHTML = `
<style>
/* Custom Airvice Navbar Variables */
:root {
  --nav-primary-blue: #0b1c39;
  --nav-orange: #ff5e14;
  --nav-white: #ffffff;
  --nav-text-color: #555555;
  --nav-font: 'Inter', 'Roboto', sans-serif;
}

/* Reset for custom navbar components */
.custom-nav-wrapper {
  font-family: var(--nav-font);
  width: 100%;
}

/* TOP BAR (Desktop Only) */
.custom-topbar {
  background-color: var(--nav-primary-blue);
  color: var(--nav-white);
  height: 50px;
  display: flex;
  align-items: center;
  font-size: 14px;
}
.custom-topbar .container {
  display: flex;
  justify-content: space-between;
  align-items: stretch;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
  padding: 0 15px;
  height: 100%;
}
.custom-topbar-left {
  background-color: var(--nav-orange);
  color: var(--nav-white);
  display: flex;
  align-items: center;
  margin-left: -5000px;
  padding: 0 40px 0 5020px;
  clip-path: polygon(0 0, 100% 0, calc(100% - 22px) 100%, 0% 100%);
  font-weight: 600;
  height: 100%;
}
.custom-topbar-left i {
  margin-right: 8px;
  font-size: 16px;
}
.custom-topbar-right {
  display: flex;
  align-items: center;
  gap: 25px;
}
.custom-topbar-right .info-item {
  display: flex;
  align-items: center;
  gap: 8px;
}
.custom-topbar-right .info-item a {
  color: var(--nav-white);
  text-decoration: none;
  transition: color 0.3s;
}
.custom-topbar-right .info-item a:hover {
  color: var(--nav-orange);
}
.custom-topbar-right .info-item i {
  color: var(--nav-orange);
}
.custom-topbar-social {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-left: 20px;
}
.custom-topbar-social a {
  color: var(--nav-orange);
  transition: color 0.3s;
  font-size: 14px;
}
.custom-topbar-social a:hover {
  color: var(--nav-white);
}

/* MAIN NAVBAR */
.custom-navbar {
  background-color: var(--nav-white);
  box-shadow: 0 2px 15px rgba(0,0,0,0.08);
  height: 90px;
  display: flex;
  align-items: center;
  z-index: 1000;
  width: 100%;
}
.custom-navbar.is-sticky {
  position: fixed;
  top: 0;
  left: 0;
  animation: stickySlideDown 0.3s ease forwards;
  box-shadow: 0 5px 20px rgba(0,0,0,0.15);
}
@keyframes stickySlideDown {
  from { transform: translateY(-100%); }
  to { transform: translateY(0); }
}
.custom-navbar .container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
  padding: 0 15px;
}
.custom-logo img {
  max-height: 45px;
}

/* DESKTOP MENU */
.custom-desktop-menu {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 30px;
}
.custom-desktop-menu > li {
  position: relative;
  display: flex;
  align-items: center;
  height: 90px;
}
.custom-desktop-menu > li > a {
  color: var(--nav-primary-blue);
  text-decoration: none;
  font-weight: 700;
  font-size: 16px;
  text-transform: capitalize;
  transition: color 0.3s;
  display: flex;
  align-items: center;
  gap: 5px;
}
.custom-desktop-menu > li:hover > a,
.custom-desktop-menu > li.active > a {
  color: var(--nav-orange);
}
/* Submenus */
.custom-desktop-submenu {
  position: absolute;
  z-index: 1005;
  top: 90px;
  left: 0;
  background-color: var(--nav-white);
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
  min-width: 220px;
  list-style: none;
  padding: 10px 0;
  margin: 0;
  border-top: 3px solid var(--nav-orange);
  
  /* Animation */
  opacity: 0;
  visibility: hidden;
  transform: translateY(15px);
  transition: all 0.3s ease;
}
.custom-desktop-menu > li:hover .custom-desktop-submenu {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}
.custom-desktop-submenu li a {
  display: block;
  padding: 12px 25px;
  color: var(--nav-primary-blue);
  text-decoration: none;
  font-weight: 600;
  font-size: 15px;
  transition: all 0.3s;
}
.custom-desktop-submenu li a:hover {
  color: var(--nav-orange);
  padding-left: 30px;
  background-color: #f9f9f9;
}

/* NAVBAR CTA (Right side desktop) */
.custom-nav-cta {
  display: flex;
  align-items: center;
  gap: 25px;
}
.custom-nav-cta .cta-phone {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
  color: var(--nav-primary-blue);
}
.custom-nav-cta .cta-phone i {
  color: var(--nav-orange);
  font-size: 20px;
}
.custom-nav-btn {
  background-color: var(--nav-orange);
  color: var(--nav-white);
  padding: 14px 30px;
  border-radius: 4px;
  text-decoration: none;
  font-weight: 700;
  text-transform: capitalize;
  transition: all 0.3s;
}
.custom-nav-btn:hover {
  background-color: var(--nav-primary-blue);
  color: var(--nav-white);
}

/* HAMBURGER ICON */
.custom-hamburger {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  padding: 10px;
  color: var(--nav-primary-blue);
  font-size: 28px;
}

/* MOBILE MENU OVERLAY & OFF-CANVAS */
.custom-mobile-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0,0,0,0.6);
  z-index: 10000;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
}
.custom-mobile-overlay.open {
  opacity: 1;
  visibility: visible;
}
.custom-mobile-menu-wrapper {
  position: fixed;
  top: 0;
  right: -320px;
  width: 320px;
  max-width: 100%;
  height: 100vh;
  background-color: var(--nav-white);
  z-index: 10001;
  box-shadow: -5px 0 30px rgba(0,0,0,0.1);
  transition: all 0.4s ease;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}
.custom-mobile-menu-wrapper.open {
  right: 0;
}
.custom-mobile-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 25px 20px;
  border-bottom: 1px solid #eee;
}
.custom-mobile-close {
  background: none;
  border: none;
  font-size: 24px;
  color: var(--nav-primary-blue);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  transition: background 0.3s;
}
.custom-mobile-close:hover {
  background: #f5f5f5;
  color: var(--nav-orange);
}
.custom-mobile-nav {
  list-style: none;
  padding: 20px 0;
  margin: 0;
}
.custom-mobile-nav > li {
  border-bottom: 1px solid #f5f5f5;
}
.custom-mobile-nav > li > a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  color: var(--nav-primary-blue);
  font-weight: 700;
  text-decoration: none;
  font-size: 16px;
}
.custom-mobile-nav > li.active > a {
  color: var(--nav-orange);
}
.custom-mobile-nav > li .mobile-toggle-icon {
  width: 35px;
  height: 35px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(255, 94, 20, 0.08);
  color: var(--nav-orange);
  border-radius: 4px;
  transition: all 0.3s;
}
/* Mobile Submenus */
.custom-mobile-submenu {
  list-style: none;
  padding: 0;
  margin: 0;
  background-color: #fcfcfc;
  display: none;
}
.custom-mobile-nav > li.submenu-open > .custom-mobile-submenu {
  display: block;
}
.custom-mobile-submenu li a {
  display: block;
  padding: 12px 20px 12px 40px;
  color: var(--nav-text-color);
  text-decoration: none;
  font-weight: 600;
  font-size: 15px;
  border-bottom: 1px solid #f5f5f5;
}
.custom-mobile-submenu li a:hover {
  color: var(--nav-orange);
}

/* RESPONSIVE QUERIES */
@media (max-width: 991px) {
    .custom-navbar { height: 70px !important; }
  .custom-topbar { display: none; }
  .custom-desktop-menu { display: none; }
  .custom-nav-cta { display: none; }
  .custom-hamburger { display: block; }
}
</style>

<div class="custom-nav-wrapper">
  <!-- TOP BAR (Desktop Only) -->
  <div class="custom-topbar">
    <div class="container">
      <div class="custom-topbar-left">
        <i class="far fa-clock"></i> Opening Time: Sunday to Thursday
      </div>
      <div class="custom-topbar-right">
        <div class="info-item">
            <i class="fas fa-map-marker-alt"></i> 28/4 Palmal, London
        </div>
        <div class="info-item">
            <i class="fas fa-envelope"></i> <a href="mailto:info@sycho24.com">info@sycho24.com</a>
        </div>
        
      </div>
    </div>
  </div>

  <!-- MAIN NAVBAR -->
  <nav class="custom-navbar">
      <div class="container">
        <!-- Logo -->
        <a href="index.html" class="custom-logo" style="text-decoration: none; color: #1d284b; font-size: 28px; font-weight: 800; text-transform: uppercase;">AC Repair</a>
        
        <!-- Desktop Menu -->
      <ul class="custom-desktop-menu">
        <li><a href="index.html">Home</a></li>
        <li><a href="about.html">About</a></li>
        <li><a href="service.html">Service</a></li>
        <li>
            <a href="#">Pages <i class="fas fa-chevron-down" style="font-size:12px; margin-left: 2px;"></i></a>
            <ul class="custom-desktop-submenu">
                <!-- <li><a href="team.html">Team</a></li> -->
                <li><a href="team-details.html">Team Details</a></li>
                <li><a href="price.html">Price</a></li>
                <li><a href="faq.html">Faq</a></li>
            </ul>
        </li>
        <!-- <li><a href="blog.html">Blog</a></li> -->
        <li><a href="contact.html">Contact</a></li>
      </ul>

      <!-- Desktop CTA -->
      <div class="custom-nav-cta">
        <div class="cta-phone">
            <i class="fas fa-phone-alt"></i>
            <a href="tel:0255520890" style="color: inherit; text-decoration: none;">02 (55) 520 890</a>
        </div>
        <a href="contact.html" class="custom-nav-btn">Get A Quote</a>
      </div>

      <!-- Hamburger -->
      <button class="custom-hamburger" id="custom-mobile-toggle">
        <i class="fas fa-bars"></i>
      </button>
    </div>
  </nav>

  <!-- MOBILE OFF-CANVAS MENU -->
  <div class="custom-mobile-overlay" id="custom-mobile-overlay"></div>
  <div class="custom-mobile-menu-wrapper" id="custom-mobile-menu">
    <div class="custom-mobile-header">
        <!-- Logo -->
        <a href="index.html" class="custom-logo" style="text-decoration: none; color: #1d284b; font-size: 24px; font-weight: 800; text-transform: uppercase;">AC Repair</a>
        <button class="custom-mobile-close" id="custom-mobile-close">
        <i class="fas fa-times"></i>
      </button>
    </div>
    <ul class="custom-mobile-nav">
        <li><a href="index.html">Home</a></li>
        <li><a href="about.html">About</a></li>
        <li><a href="service.html">Service</a></li>
        <li>
            <a href="#">Pages <span class="mobile-toggle-icon"><i class="fas fa-chevron-down"></i></span></a>
            <ul class="custom-mobile-submenu">
                <!-- <li><a href="team.html">Team</a></li> -->
                <li><a href="team-details.html">Team Details</a></li>
                <li><a href="price.html">Price</a></li>
                <li><a href="faq.html">Faq</a></li>
            </ul>
        </li>
        <!-- <li><a href="blog.html">Blog</a></li> -->
        <li><a href="contact.html">Contact</a></li>
    </ul>
  </div>
</div>
`;

document.currentScript.insertAdjacentHTML('afterend', newNavbarHTML);

setTimeout(() => {
    // Mobile menu toggle logic
    const toggleBtn = document.getElementById('custom-mobile-toggle');
    const closeBtn = document.getElementById('custom-mobile-close');
    const overlay = document.getElementById('custom-mobile-overlay');
    const mobileMenu = document.getElementById('custom-mobile-menu');

    function openMobileMenu() {
        mobileMenu.classList.add('open');
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden'; 
    }

    function closeMobileMenu() {
        mobileMenu.classList.remove('open');
        overlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    if(toggleBtn) toggleBtn.addEventListener('click', openMobileMenu);
    if(closeBtn) closeBtn.addEventListener('click', closeMobileMenu);
    if(overlay) overlay.addEventListener('click', closeMobileMenu);

    // Mobile submenu toggle logic
    const mobileDropdownToggles = document.querySelectorAll('.mobile-toggle-icon');
    mobileDropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const parentLi = this.closest('li');
            parentLi.classList.toggle('submenu-open');
            const icon = this.querySelector('i');
            if (parentLi.classList.contains('submenu-open')) {
                icon.classList.replace('fa-chevron-down', 'fa-chevron-up');
            } else {
                icon.classList.replace('fa-chevron-up', 'fa-chevron-down');
            }
        });
        
        // Also allow clicking the word "Pages" to open the menu
        const anchor = toggle.closest('a');
        if(anchor && anchor.getAttribute('href') === '#') {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                toggle.click();
            });
        }
    });

    // Active state logic
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const allLinks = document.querySelectorAll('.custom-desktop-menu a, .custom-mobile-nav a');
    allLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.parentElement.classList.add('active');
            const parentSubmenu = link.closest('.custom-desktop-submenu, .custom-mobile-submenu');
            if (parentSubmenu) {
                parentSubmenu.parentElement.classList.add('active');
            }
        }
    });

    // Sticky Navbar logic
    const navbar = document.querySelector('.custom-navbar');
    const wrapper = document.querySelector('.custom-nav-wrapper');
    if (navbar && wrapper) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('is-sticky');
                wrapper.style.paddingTop = '90px'; // prevent layout jump
            } else {
                navbar.classList.remove('is-sticky');
                wrapper.style.paddingTop = '0';
            }
        });
    }
}, 0);











