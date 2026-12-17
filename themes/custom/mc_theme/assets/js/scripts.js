(function ($, Drupal, once) {


  Drupal.behaviors.hamburgermenu = {
    attach: function (context, settings) {
      setTimeout(function () {
        var gtrnslate = $('.block-gtranslate');
        var gtransButton = $('.menu--utility-menu').find('.menu .menu-item > button.translate-button');
        if (gtrnslate.length && gtransButton.length) {
          gtrnslate.insertAfter(gtransButton);
        }
      }, 500);

      // Only external links and document links open in new tab
      jQuery(once('open-new-tab', 'a')).each(function () {
        var $link = jQuery(this);
        if ($link.closest('#toolbar-administration, .toolbar').length) {
          return;
        }

        var href = $link.attr('href');
        if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) {
          return;
        }

        // File extensions to open in new tab
        var fileExtensions = /\.(pdf|docx?|xlsx?|pptx?|zip|rar)$/i;

        // Check if external or document link
        var isExternal = href.startsWith('http') && !href.startsWith(window.location.origin);
        var isDocument = fileExtensions.test(href);

        if (isExternal || isDocument) {
          $link.attr({
            target: '_blank',
            rel: 'noopener noreferrer'
          });
        } else {
          $link.removeAttr('target rel');
        }
      });

      var $nav = $('.region-slide-in-navigation');

      // Works for any level of expanded menu
      $nav.on('click', '.menu li.expanded > .dropdown-toggle', function(e){
        e.preventDefault();
        e.stopImmediatePropagation();

        var $clickedItem = $(this).closest('li.expanded');

        // Close siblings at the same level
        var $siblings = $clickedItem.siblings('li.expanded');
        $siblings.removeClass('active')
          .find('li.expanded').removeClass('active');

        // Toggle clicked one
        $clickedItem.toggleClass('active');
      });

      //links
      $('article.node--type-page .field--name-body a')
        .attr('target', '_blank')
        .attr('rel', 'noopener noreferrer');
      // Search form
      $('.region-utility').find('.menu--utility-menu .menu .menu-item > button.text-search').click(function (e) {
        e.preventDefault();
        $(this).parents('.region-utility').find('#block-mc-theme-searchform').toggleClass('active')
      });

      // Increase font size on click
      var defFontSize = 62.5;
      window.Counter = { value: 1 };

      // Load from cookie
      var textSizeUtility = parseInt(Cookies.get('textSizeUtility'));
      if (textSizeUtility && textSizeUtility >= 1 && textSizeUtility <= 10) {
        Counter.value = textSizeUtility;
        var newFontSize = defFontSize + (2.5 * Counter.value);
        $('html').css('font-size', newFontSize + '%');
      }

      // Update button states
      function updateFontSizeButtons() {
        $('.menu--utility-menu').find('.menu .menu-item > .text-size-decrease').toggleClass('disabled', Counter.value <= 1);
        $('.menu--utility-menu').find('.menu .menu-item > .text-size-increase').toggleClass('disabled', Counter.value >= 10);
      }

      $('.menu--utility-menu').find('.menu .menu-item > .text-size-increase').click(function (e) {
        e.preventDefault();
        if (Counter.value < 10) {
          Counter.value++;
          $('html').css('font-size', (defFontSize + 2.5 * Counter.value) + '%');
          Cookies.set('textSizeUtility', Counter.value);
          updateFontSizeButtons();
        }
      });

      $('.menu--utility-menu').find('.menu .menu-item >.text-size-decrease').click(function (e) {
        e.preventDefault();
        if (Counter.value > 1) {
          Counter.value--;
          $('html').css('font-size', (defFontSize + 2.5 * Counter.value) + '%');
          Cookies.set('textSizeUtility', Counter.value);
          updateFontSizeButtons();
        }
      });

      $('.menu--utility-menu').find('.menu .menu-item > .text-size-normal').click(function (e) {
        e.preventDefault();
        Counter.value = 1;
        $('html').css('font-size', defFontSize + '%');
        Cookies.set('textSizeUtility', Counter.value);
        updateFontSizeButtons();
      });
      // Set initial state
      updateFontSizeButtons();


      $(document).ready(function () {
          const $menuToggle = $('#block-mc-theme-menutoggle button.push-menu-toggle, #block-mc-theme-menutoggle-2 button.push-menu-toggle');
        const $pushNav = $('.layout-push-navigation');
        $menuToggle.on('click', function (e) {
          e.stopPropagation();
          $pushNav.addClass('active');
        });
        $(document).on('click', function (e) {
          if ($pushNav.hasClass('active') && !$(e.target).closest('.layout-push-navigation, .push-menu-toggle').length) {
            $pushNav.removeClass('active');
          }
        });
        $(document).on('keydown', function (e) {
          if (e.key === 'Escape' && $pushNav.hasClass('active')) {
            $pushNav.removeClass('active');
          }
        });
      });

      $('.layout-push-navigation').find('.push-nav-wrapper >button.push-menu-toggle').on('click', function (e) {
        $(this).parents('.layout-push-navigation').removeClass('active');
      });
      // $('.dashboard-play-btn').on('click', function () {
      //   const $marquee = $(this).closest('.dashboard-content').find('.notification-marquee');
    
      //   $marquee.toggleClass('pause');
    
      // });
      $('.dashboard-play-btn').on("click", function () {
        const $btn = $(this);
        const $card = $btn.closest('.dashboard-card'); // get the nearest card
        const $marquee = $card.find('.notification-marquee'); // find marquee within the same card
        const $image = $btn.find('img');
        console.log($btn )
        console.log($card )
        console.log($marquee )
        // console.log($marquee )

        if ($marquee.length === 0) {
          console.warn('No marquee found for this button');
          return;
        }

        const isPaused = $marquee.toggleClass('pause').hasClass('pause');
        console.log(isPaused )
        const playIcon = drupalSettings.mcTheme?.playIcon || '/themes/custom/mc_theme/assets/images/img_gridicons_play.svg';
        const pauseIcon = drupalSettings.mcTheme?.pauseIcon || '/themes/custom/mc_theme/assets/images/img_vector.svg';

        if (isPaused) {
          $image.attr('src', playIcon);
          $image.attr('alt', 'Play');
        } else {
          $image.attr('src', pauseIcon);
          $image.attr('alt', 'Pause');
        }
      });
      $('.news-play').on("click", function () {
        const marquee = $('.ticker-text');
        const image = $(this).find('img');
      
        const isPaused = marquee.toggleClass('pause').hasClass('pause');
      
        const playIcon = drupalSettings.mcTheme?.playIcon || '/themes/custom/mc_theme/assets/images/img_gridicons_play.svg';
        const pauseIcon = '/themes/custom/mc_theme/assets/images/pause.svg';
      
        if (isPaused) {
          image.attr('src', pauseIcon);
          image.attr('alt', 'Pause');
        } else {
          image.attr('src', playIcon);
          image.attr('alt', 'Play');
        }
      });
      $('.navigation-header .nav-header-content .menu--main .menu-level-0 li > a').on('click', function(e) {
        e.stopImmediatePropagation();
        window.location.href = $(this).attr('href');
      });
        $('.region-slide-in-navigation .menu--main .menu-level-0 li > a').on('click', function(e) {
            e.stopImmediatePropagation();
          window.location.href = $(this).attr('href');
        });
        const $menu = $('.region-slide-in-navigation');
        $menu.off('click.menuToggle');
        $menu.on('click.menuToggle', '.menu--main .menu li.dropdown-item > .fa-angle-down', function (e) {
            e.preventDefault();
            const $clickedItem = $(this).closest('li.dropdown-item');
            if ($clickedItem.hasClass('active')) {
                $clickedItem.removeClass('active');
            } else {
                $clickedItem.siblings('li.dropdown-item').removeClass('active');
                $clickedItem.addClass('active');
            }
        });
      // gallery
      $('.image-popup').magnificPopup({
        type: 'image',
        gallery: {
          enabled: true,
          closeBtnInside: true
        }
      });
    }
  };

  /**
   * Simple navigation dropdown behavior.
   */
  // Drupal.behaviors.navigationDropdown = {
  //   attach: function (context, settings) {
  //
  //     // Handle dropdown toggles
  //     $('.dropdown-toggle', context).once('nav-dropdown').on('click', function(e) {
  //       e.preventDefault();
  //
  //       const $toggle = $(this);
  //       const $dropdownItem = $toggle.closest('.dropdown-item');
  //       const $dropdownMenu = $dropdownItem.find('.dropdown-menu-list').first();
  //
  //       // Close all other dropdowns
  //       $('.dropdown-item').not($dropdownItem).removeClass('open')
  //         .find('.dropdown-menu-list').slideUp(200);
  //
  //       // Toggle current dropdown
  //       if ($dropdownItem.hasClass('open')) {
  //         $dropdownItem.removeClass('open');
  //         $dropdownMenu.slideUp(200);
  //       } else {
  //         $dropdownItem.addClass('open');
  //         $dropdownMenu.slideDown(200);
  //       }
  //     });
  //
  //     // Close dropdowns when clicking outside
  //     $(document).on('click', function(e) {
  //       if (!$(e.target).closest('.dropdown-item').length) {
  //         $('.dropdown-item.open').removeClass('open')
  //           .find('.dropdown-menu-list').slideUp(200);
  //       }
  //     });
  //
  //   }
  // };
})(jQuery, Drupal, once);

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('img[src$=".svg"]').forEach(img => {
    const imgURL = img.getAttribute('src');

    fetch(imgURL)
      .then(response => response.text())
      .then(svgText => {
        const parser = new DOMParser();
        const svgDoc = parser.parseFromString(svgText, "image/svg+xml");
        const svgElement = svgDoc.querySelector("svg");

        if (svgElement) {
          // Copy ID and classes from the original <img> to the inline <svg>
          if (img.id) svgElement.id = img.id;
          if (img.className) svgElement.classList.add(...img.className.split(/\s+/));

          // Copy any other data-* attributes
          Array.from(img.attributes).forEach(attr => {
            if (/^data-/.test(attr.name)) {
              svgElement.setAttribute(attr.name, attr.value);
            }
          });

          // Replace <img> with inline <svg>
          img.replaceWith(svgElement);
        }
      })
      .catch(err => console.error("Error loading SVG:", err));
  });
});
/**
 * MC Rohtak Portal - Mobile Navigation & UX Engine
 * Injects persistent Bottom Navigation Bar and Portal Drawer on all pages
 * Ensures 100% structured mobile navigation and responsive layout across all pages
 */

(function() {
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
