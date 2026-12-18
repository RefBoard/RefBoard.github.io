(function () {
  'use strict';

  // Theme initialization & toggle
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('rb-theme'); } catch (e) {}
  if (saved === 'light' || saved === 'dark') {
    root.setAttribute('data-theme', saved);
  }

  function syncThemeIcons() {
    var isLight = root.getAttribute('data-theme') === 'light';
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.setAttribute('aria-label', isLight ? '다크 모드로 전환' : '라이트 모드로 전환');
      btn.setAttribute('title', isLight ? '다크 모드로 전환' : '라이트 모드로 전환');
      btn.innerHTML = isLight
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4 1.4-1.4"/></svg>';
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    syncThemeIcons();
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        root.setAttribute('data-theme', next);
        try { localStorage.setItem('rb-theme', next); } catch (e) {}
        syncThemeIcons();
      });
    });

    // Subtle pointer spotlight on Bento cards
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduceMotion) {
      document.querySelectorAll('.bento-card').forEach(function (card) {
        card.addEventListener('pointermove', function (e) {
          var r = card.getBoundingClientRect();
          card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
          card.style.setProperty('--my', (e.clientY - r.top) + 'px');
        });
      });
    }

    // Hero Interactive Product Stage Tabs
    var stageTabs = document.querySelectorAll('[data-stage-tab]');
    var stagePanels = document.querySelectorAll('[data-stage-panel]');
    var stageStatus = document.getElementById('stageStatus');
    stageTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var key = tab.getAttribute('data-stage-tab');
        stageTabs.forEach(function (t) {
          var active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        stagePanels.forEach(function (p) {
          p.hidden = p.getAttribute('data-stage-panel') !== key;
        });
        if (stageStatus) {
          stageStatus.textContent = tab.getAttribute('data-stage-meta') || '';
        }
      });
    });

    // Interactive DollView Split Compare Slider
    var compareRange = document.getElementById('dollviewCompareRange');
    var compareBox = document.getElementById('dollviewCompareBox');
    if (compareRange && compareBox) {
      compareRange.addEventListener('input', function () {
        compareBox.style.setProperty('--split', compareRange.value + '%');
      });
    }

    // Generic Filter Bars (Suite & Blog)
    document.querySelectorAll('[data-filter-group]').forEach(function (bar) {
      var targetId = bar.getAttribute('data-filter-group');
      var container = document.getElementById(targetId);
      if (!container) return;
      var btns = bar.querySelectorAll('[data-filter]');
      var items = container.querySelectorAll('[data-cat]');
      btns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var val = btn.getAttribute('data-filter');
          btns.forEach(function (b) {
            var active = b === btn;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-pressed', active ? 'true' : 'false');
          });
          items.forEach(function (el) {
            var cats = (el.getAttribute('data-cat') || '').split(' ');
            el.hidden = !(val === 'all' || cats.indexOf(val) !== -1);
          });
        });
      });
    });
  });
})();
