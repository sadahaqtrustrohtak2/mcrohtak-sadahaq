/**
 * MC Rohtak Portal - Mobile Navigation & UX Engine
 * Injects persistent Bottom Navigation Bar and Portal Drawer on all pages
 * Ensures 100% structured mobile navigation and responsive layout across all pages
 */

(function() {

  // Delegate window.scrollTo to .dialog-off-canvas-main-canvas
  var origScroll = window.scrollTo;
  window.scrollTo = function(x, y) {
    var c = document.querySelector('.dialog-off-canvas-main-canvas');
    if (c) {
      if (typeof x === 'object') {
        c.scrollTo(x);
      } else {
        c.scrollTop = (y !== undefined) ? y : 0;
        c.scrollLeft = (x !== undefined) ? x : 0;
      }
    }
    if (origScroll) origScroll.apply(window, arguments);
  };

  function initMobileNav() {
    // 1. Prevent duplicate injection
    if (document.getElementById('mobileBottomNav')) return;

    var currentPath = window.location.pathname.toLowerCase();

    // 2. Create Bottom Navigation Bar
    var nav = document.createElement('nav');
    nav.id = 'mobileBottomNav';
    nav.setAttribute('aria-label', 'Mobile Bottom Navigation');

    var isHome = (currentPath === '/' || currentPath === '/home' || currentPath === '/index.html' || currentPath === '/index.php');
    var isArea = (currentPath.indexOf('area-sabha') !== -1);
    var isServices = (currentPath.indexOf('services') !== -1);
    var isDir = (currentPath.indexOf('directory') !== -1);

    nav.innerHTML = 
      '<a href="/home" class="bottom-nav-item ' + (isHome ? 'active' : '') + '">' +
        '<span class="bottom-nav-icon">🏠</span>' +
        '<span>Home</span>' +
      '</a>' +
      '<a href="/area-sabha" class="bottom-nav-item ' + (isArea ? 'active' : '') + '">' +
        '<span class="bottom-nav-icon">🏛️</span>' +
        '<span>Area Sabha</span>' +
      '</a>' +
      '<a href="/services" class="bottom-nav-item ' + (isServices ? 'active' : '') + '">' +
        '<span class="bottom-nav-icon">📋</span>' +
        '<span>Services</span>' +
      '</a>' +
      '<a href="/officer-directory" class="bottom-nav-item ' + (isDir ? 'active' : '') + '">' +
        '<span class="bottom-nav-icon">📞</span>' +
        '<span>Directory</span>' +
      '</a>' +
      '<button type="button" class="bottom-nav-item" onclick="togglePortalDrawer()">' +
        '<span class="bottom-nav-icon">☰</span>' +
        '<span>Menu</span>' +
      '</button>';

    document.body.appendChild(nav);

    // 3. Create Drawer Backdrop
    var backdrop = document.createElement('div');
    backdrop.id = 'portalDrawerBackdrop';
    backdrop.onclick = closePortalDrawer;
    document.body.appendChild(backdrop);

    // 4. Create Full Portal Navigation Drawer
    var drawer = document.createElement('div');
    drawer.id = 'portalNavDrawer';
    drawer.innerHTML = 
      '<div style="display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid #D4AF37; padding-bottom:10px; margin-bottom:12px;">' +
        '<div style="display:flex; align-items:center; gap:8px;">' +
          '<img src="/themes/custom/mc_theme/mlogo.svg" alt="MC Rohtak Logo" style="height:32px; width:auto;">' +
          '<div>' +
            '<div style="font-size:13px; font-weight:900; color:#2C1810; line-height:1.2;">Municipal Corporation Rohtak</div>' +
            '<div style="font-size:10px; color:#5C4033; font-weight:700;">Government of Haryana</div>' +
          '</div>' +
        '</div>' +
        '<button onclick="closePortalDrawer()" style="background:#FFF8F0; border:1px solid #C85A32; color:#C85A32; font-size:14px; font-weight:900; width:28px; height:28px; border-radius:50%; cursor:pointer;">✕</button>' +
      '</div>' +

      // Section 1: Priority Citizen Portals
      '<div style="margin-bottom:14px;">' +
        '<div style="font-size:10.5px; font-weight:900; color:#C85A32; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:6px;">🌟 Priority Portals</div>' +
        '<div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:6px;">' +
          '<a href="/home" class="drawer-link">🏠 Home Portal</a>' +
          '<a href="/area-sabha" class="drawer-link" style="border-color:#D4AF37; font-weight:800;">🏛️ Area Sabha</a>' +
          '<a href="/public-grievance" class="drawer-link">⚖️ Grievance Redress</a>' +
          '<a href="/services" class="drawer-link">📋 All Citizen Services</a>' +
          '<a href="/upload-screenshots" class="drawer-link" style="grid-column:span 2; background:#FFF8F0; border:1px dashed #D4AF37;">📸 Upload Reference Screenshots</a>' +
        '</div>' +
      '</div>' +

      // Section 2: Administration & Elected Body
      '<div style="margin-bottom:14px;">' +
        '<div style="font-size:10.5px; font-weight:900; color:#197D09; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:6px;">🏛️ Governance & Officials</div>' +
        '<div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:6px;">' +
          '<a href="/officer-directory" class="drawer-link">👔 Officer Directory</a>' +
          '<a href="/elected-members-0" class="drawer-link">👥 Elected Council</a>' +
          '<a href="/administration" class="drawer-link">🏢 Administration</a>' +
          '<a href="/mayor-mc-rohtak" class="drawer-link">🎖️ Mayor Office</a>' +
          '<a href="/commisioner-mc-rohtak" class="drawer-link">👔 Commissioner</a>' +
          '<a href="/house-meeting-proceedings" class="drawer-link">📜 House Proceedings</a>' +
          '<a href="/organizational-structure" class="drawer-link" style="grid-column:span 2;">📊 Organizational Structure</a>' +
        '</div>' +
      '</div>' +

      // Section 3: City Information
      '<div style="margin-bottom:14px;">' +
        '<div style="font-size:10.5px; font-weight:900; color:#5C4033; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:6px;">🏙️ City Information</div>' +
        '<div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:6px;">' +
          '<a href="/about-rohtak-city" class="drawer-link">🏙️ About Rohtak City</a>' +
          '<a href="/history" class="drawer-link">📜 Historical Background</a>' +
          '<a href="/demographics" class="drawer-link">📊 Demographics</a>' +
          '<a href="/economy" class="drawer-link">💼 City Economy</a>' +
          '<a href="/education" class="drawer-link">🎓 Education Hub</a>' +
          '<a href="/tourism" class="drawer-link">🌳 Tourism & Sites</a>' +
        '</div>' +
      '</div>' +

      // Section 4: Legal, Tenders & Sanitation
      '<div style="margin-bottom:14px;">' +
        '<div style="font-size:10.5px; font-weight:900; color:#2C1810; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:6px;">📑 Legal, Tenders & Sanitation</div>' +
        '<div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:6px;">' +
          '<a href="/acts" class="drawer-link">⚖️ Acts & Enactments</a>' +
          '<a href="/rules-and-laws" class="drawer-link">📜 Rules & Bye-Laws</a>' +
          '<a href="/tenders" class="drawer-link">📢 Tenders & Notices</a>' +
          '<a href="/sanitation-works" class="drawer-link">🧹 Sanitation Works</a>' +
          '<a href="/final-electoral-roll" class="drawer-link">🗳️ Final Electoral Roll</a>' +
          '<a href="/contact-us" class="drawer-link">📞 Contact Helpline</a>' +
        '</div>' +
      '</div>' +

      // Quick Help Contacts
      '<div style="background:#FFF8F0; border:1px solid #E0D5C7; padding:8px 10px; border-radius:6px; font-size:10.5px;">' +
        '<strong>☎️ Direct Helpline:</strong> <a href="tel:01262258675" style="color:#C85A32; font-weight:800; text-decoration:none;">01262-258675</a> (Toll Free: 1800-180-2026)' +
      '</div>';

    document.body.appendChild(drawer);

    // 5. Enhanced Mobile Tables & UX cleanup
    document.querySelectorAll('table').forEach(function(table) {
      // Ensure responsive container
      var parent = table.parentElement;
      if (!parent.classList.contains('table-responsive')) {
        var wrapper = document.createElement('div');
        wrapper.className = 'table-responsive mcr-table-wrap';
        table.parentNode.insertBefore(wrapper, table);
        wrapper.appendChild(table);
      }

      // Add scroll hint if wide
      if (!parent.querySelector('.table-scroll-hint') && table.scrollWidth > 320) {
        var hint = document.createElement('div');
        hint.className = 'table-scroll-hint';
        hint.innerHTML = '<span>↔️ Swipe horizontally to view full table</span>';
        if (wrapper) wrapper.parentNode.insertBefore(hint, wrapper);
        else parent.insertBefore(hint, table);
      }

      // Enhance table cells: phone numbers and PDF links
      table.querySelectorAll('td').forEach(function(td) {
        if (window.location.pathname.indexOf('area-sabha') !== -1 || window.location.pathname.indexOf('areasabh') !== -1) return;
        var text = td.innerText.trim();

        // 1. Phone numbers formatting
        var phoneMatch = text.match(/^(01262-?\d{6}|\d{10}|\+91\d{10})$/);
        if (phoneMatch && !td.querySelector('a')) {
          var cleanNum = text.replace(/[^0-9]/g, '');
          td.innerHTML = '<a href="tel:' + text + '" class="tel-btn" title="Call ' + text + '">📞 ' + text + '</a>';
        }

        // 2. PDF badges
        if (text === 'PDF' && !td.querySelector('span')) {
          td.innerHTML = '<span class="badge-pdf">📄 PDF</span>';
        }

        // 3. Action buttons
        td.querySelectorAll('a').forEach(function(a) {
          var aText = a.innerText.trim();
          if (aText === 'View' || aText === 'View & Download' || aText === 'Apply Online' || aText === 'Get Certificate') {
            a.classList.add('btn-table-action');
          }
        });
      });
    });

    // 6. Broken image scrubber
    document.querySelectorAll('img').forEach(function(img) {
      img.onerror = function() {
        this.style.display = 'none';
      };
      var src = img.getAttribute('src');
      if (!src || src === '#' || src === window.location.href) {
        img.style.display = 'none';
      }
    });

    // 7. Internal links safety check
    document.querySelectorAll('a[href]').forEach(function(a) {
      var href = a.getAttribute('href');
      if (href) {
        if (href.indexOf('https://www.mcrohtak.in') === 0 || href.indexOf('http://www.mcrohtak.in') === 0) {
          a.setAttribute('href', href.replace(/^https?:\/\/www\.mcrohtak\.in/, ''));
        }
      }
    });
  }

  window.togglePortalDrawer = function() {
    var drawer = document.getElementById('portalNavDrawer');
    var backdrop = document.getElementById('portalDrawerBackdrop');
    if (drawer && backdrop) {
      var isVisible = (drawer.style.display === 'block');
      drawer.style.display = isVisible ? 'none' : 'block';
      backdrop.style.display = isVisible ? 'none' : 'block';
    }
  };

  window.closePortalDrawer = function() {
    var drawer = document.getElementById('portalNavDrawer');
    var backdrop = document.getElementById('portalDrawerBackdrop');
    if (drawer) drawer.style.display = 'none';
    if (backdrop) backdrop.style.display = 'none';
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMobileNav);
  } else {
    initMobileNav();
  }
})();
