(function () {
  'use strict';

  // 1. State Management
  let savedTheme = localStorage.getItem('portalix_theme_mode');
  if (!savedTheme || (savedTheme !== 'light' && savedTheme !== 'dark')) {
    savedTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  let currentThemeMode = savedTheme;
  let starred = new Set(JSON.parse(localStorage.getItem('portalix_bookmarks') || '[]'));
  let activeCategory = 'all';
  let searchQuery = '';

  // 2. DOM Elements
  const searchInput = document.getElementById('search-input');
  const searchClearBtn = document.getElementById('search-clear-btn');
  const resultsCountText = document.getElementById('results-count-text');
  const activeFilterText = document.getElementById('active-filter-text');
  const filterResetBtn = document.getElementById('filter-reset-btn');
  const emptyState = document.getElementById('empty-state');
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-msg');
  const allCards = document.querySelectorAll('.site-card');
  const categorySections = document.querySelectorAll('.category-section');

  // Sidebar Elements
  const sidebar = document.getElementById('app-sidebar');
  const sidebarToggleBtn = document.getElementById('sidebar-toggle-btn');
  const sidebarCloseBtn = document.getElementById('sidebar-close-btn');
  const sidebarOverlay = document.getElementById('sidebar-overlay');
  const sidebarNavItems = document.querySelectorAll('.sidebar-nav-item');
  const categoryPills = document.querySelectorAll('.cat-pill');
  const themeToggleBtn = document.getElementById('theme-toggle-btn');

  // 3. Theme Management (Light / Dark)
  function applyTheme(mode) {
    currentThemeMode = mode;
    localStorage.setItem('portalix_theme_mode', mode);
    document.documentElement.setAttribute('data-theme', mode);

    const iconLight = document.getElementById('theme-icon-light');
    const iconDark = document.getElementById('theme-icon-dark');
    const metaThemeColor = document.getElementById('meta-theme-color');

    if (mode === 'light') {
      if (metaThemeColor) metaThemeColor.setAttribute('content', '#f8f9fa');
      if (iconLight) iconLight.style.display = 'none';
      if (iconDark) iconDark.style.display = 'inline-block';
    } else {
      if (metaThemeColor) metaThemeColor.setAttribute('content', '#090a0c');
      if (iconLight) iconLight.style.display = 'inline-block';
      if (iconDark) iconDark.style.display = 'none';
    }

    refreshIcons();
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const nextMode = currentThemeMode === 'dark' ? 'light' : 'dark';
      applyTheme(nextMode);
    });
  }

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    const stored = localStorage.getItem('portalix_theme_mode');
    if (!stored) {
      applyTheme(e.matches ? 'dark' : 'light');
    }
  });

  applyTheme(currentThemeMode);

  // 4. Mobile Sidebar Drawer Controls
  function openSidebar() {
    if (sidebar) sidebar.classList.add('open');
    if (sidebarOverlay) sidebarOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    if (sidebar) sidebar.classList.remove('open');
    if (sidebarOverlay) sidebarOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (sidebarToggleBtn) sidebarToggleBtn.addEventListener('click', openSidebar);
  if (sidebarCloseBtn) sidebarCloseBtn.addEventListener('click', closeSidebar);
  if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeSidebar);

  // 5. Lucide Icon Refresh Helper
  function refreshIcons() {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  // 6. Toast Notification Helper
  let toastTimer = null;
  function showToast(message) {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2200);
  }

  // 7. Copy Link Functionality
  window.copyLink = function (url, e) {
    if (e) e.stopPropagation();
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(url)
        .then(() => {
          showToast('Link copied to clipboard!');
        })
        .catch(() => {
          fallbackCopyText(url);
        });
    } else {
      fallbackCopyText(url);
    }
  };

  function fallbackCopyText(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand('copy');
      showToast('Link copied to clipboard!');
    } catch (err) {
      showToast('Could not copy link');
    }
    document.body.removeChild(textArea);
  }

  // 8. Bookmarking / Star System
  window.toggleStar = function (siteId, e) {
    if (e) e.stopPropagation();
    if (starred.has(siteId)) {
      starred.delete(siteId);
      showToast('Removed from bookmarks');
    } else {
      starred.add(siteId);
      showToast('Added to bookmarks!');
    }
    localStorage.setItem('portalix_bookmarks', JSON.stringify(Array.from(starred)));
    updateStarButtons();
    updateBookmarkCounts();

    if (activeCategory === 'starred') {
      filterDirectory();
    }
  };

  function updateStarButtons() {
    document.querySelectorAll('.star-btn').forEach((btn) => {
      const id = btn.getAttribute('data-star-id');
      if (starred.has(id)) {
        btn.classList.add('starred');
        btn.setAttribute('title', 'Remove bookmark');
        btn.setAttribute('aria-label', 'Remove bookmark');
      } else {
        btn.classList.remove('starred');
        btn.setAttribute('title', 'Bookmark site');
        btn.setAttribute('aria-label', 'Bookmark site');
      }
    });
    refreshIcons();
  }

  function updateBookmarkCounts() {
    const count = starred.size;
    const countSidebar = document.getElementById('starred-count-sidebar');
    const countPill = document.getElementById('starred-count-pill');
    if (countSidebar) countSidebar.textContent = count;
    if (countPill) countPill.textContent = count;
  }

  updateStarButtons();
  updateBookmarkCounts();

  // 9. Category Selection & Filtering (Home Directory)
  function setCategory(cat, targetSectionId) {
    activeCategory = cat;

    // Update active class on Sidebar Items
    sidebarNavItems.forEach((item) => {
      if (item.getAttribute('data-category') === cat) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // Update active class on Category Pills
    categoryPills.forEach((pill) => {
      if (pill.getAttribute('data-category') === cat) {
        pill.classList.add('active');
      } else {
        pill.classList.remove('active');
      }
    });

    // Update status label
    if (activeFilterText) {
      if (cat === 'all') activeFilterText.textContent = 'All Directory';
      else if (cat === 'starred') activeFilterText.textContent = 'Bookmarks';
      else activeFilterText.textContent = cat;
    }

    filterDirectory();

    if (window.innerWidth <= 1024) {
      closeSidebar();
    }

    // Smooth scroll if specific category section clicked
    if (targetSectionId && cat !== 'all' && cat !== 'starred') {
      const sec = document.getElementById(targetSectionId);
      if (sec) {
        const y = sec.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  }

  window.filterByCategory = function (catName) {
    setCategory(catName);
  };

  function resetFilters() {
    if (searchInput) {
      searchInput.value = '';
      searchQuery = '';
      if (searchClearBtn) searchClearBtn.style.display = 'none';
    }
    setCategory('all');
  }

  if (filterResetBtn) filterResetBtn.addEventListener('click', resetFilters);

  function filterDirectory() {
    if (!categorySections.length) return;
    const q = searchQuery.toLowerCase().trim();
    let visibleCount = 0;

    categorySections.forEach((section) => {
      const sectionCat = section.getAttribute('data-category-section');
      let sectionVisibleCount = 0;
      const cards = section.querySelectorAll('.site-card');

      cards.forEach((card) => {
        const cardId = card.getAttribute('data-id');
        const name = card.getAttribute('data-name') || '';
        const domain = card.getAttribute('data-domain') || '';
        const tags = card.getAttribute('data-tags') || '';

        let matchesCategory = false;
        if (activeCategory === 'all') {
          matchesCategory = true;
        } else if (activeCategory === 'starred') {
          matchesCategory = starred.has(cardId);
        } else {
          matchesCategory = sectionCat === activeCategory;
        }

        let matchesSearch = true;
        if (q) {
          matchesSearch =
            name.includes(q) ||
            domain.includes(q) ||
            tags.includes(q) ||
            sectionCat.toLowerCase().includes(q);
        }

        if (matchesCategory && matchesSearch) {
          card.style.display = '';
          sectionVisibleCount++;
          visibleCount++;
        } else {
          card.style.display = 'none';
        }
      });

      section.style.display = sectionVisibleCount > 0 ? 'block' : 'none';
    });

    if (resultsCountText) {
      resultsCountText.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? 'site' : 'sites'}`;
    }
    if (emptyState) {
      emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
    }
    refreshIcons();
  }

  // Sidebar navigation click listeners
  sidebarNavItems.forEach((item) => {
    item.addEventListener('click', () => {
      const cat = item.getAttribute('data-category');
      const sectionId = item.getAttribute('data-section-id');
      if (cat) {
        if (window.location.pathname === '/about') {
          window.location.href =
            cat === 'all' ? '/' : cat === 'starred' ? '/?filter=starred' : '/#' + (sectionId || '');
        } else {
          setCategory(cat, sectionId);
        }
      }
    });
  });

  // Category pill click listeners
  categoryPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const cat = pill.getAttribute('data-category');
      if (cat) setCategory(cat);
    });
  });

  // Search input listeners
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      if (searchClearBtn) {
        searchClearBtn.style.display = searchQuery ? 'flex' : 'none';
      }
      filterDirectory();
    });
  }

  if (searchClearBtn) {
    searchClearBtn.addEventListener('click', () => {
      if (searchInput) {
        searchInput.value = '';
        searchQuery = '';
        searchClearBtn.style.display = 'none';
        searchInput.focus();
        filterDirectory();
      }
    });
  }

  // Keyboard shortcut '/' and 'Ctrl+K' / 'Cmd+K' to focus search
  window.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== searchInput) {
      e.preventDefault();
      if (searchInput) searchInput.focus();
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      if (searchInput) searchInput.focus();
    }
    if (e.key === 'Escape') {
      if (document.activeElement === searchInput) {
        searchInput.blur();
      }
      closeSidebar();
    }
  });

  // Initial URL Query & Hash handler
  try {
    const urlParams = new URLSearchParams(window.location.search);
    const filterParam = urlParams.get('filter');
    const qParam = urlParams.get('q');
    if (filterParam === 'starred') {
      setCategory('starred');
    }
    if (qParam && searchInput) {
      searchInput.value = qParam;
      searchQuery = qParam;
      if (searchClearBtn) searchClearBtn.style.display = 'flex';
      filterDirectory();
    }
    if (window.location.hash) {
      const targetId = window.location.hash.substring(1);
      const sec = document.getElementById(targetId);
      if (sec) {
        const targetCat = sec.getAttribute('data-category-section');
        if (targetCat) setCategory(targetCat, targetId);
      }
    }
  } catch (e) {}

  // Initial Lucide icon generation
  refreshIcons();
})();
