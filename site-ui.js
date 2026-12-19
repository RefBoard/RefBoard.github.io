(function () {
  'use strict';

  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('rb-museum-theme'); } catch (e) {}
  if (saved === 'dark' || saved === 'light') {
    root.setAttribute('data-theme', saved);
  }

  function syncThemeIcons() {
    var isDark = root.getAttribute('data-theme') === 'dark';
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.setAttribute('aria-label', isDark ? '밝은 갤러리 모드로 전환' : '어두운 야간 갤러리 모드로 전환');
      btn.setAttribute('title', isDark ? '갤러리 라이트 모드' : '나이트 다크 모드');
      btn.innerHTML = isDark
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4 1.4-1.4"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>';
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    syncThemeIcons();
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        try { localStorage.setItem('rb-museum-theme', next); } catch (e) {}
        syncThemeIcons();
      });
    });

    // Hero Museum Color-Block Poster Switcher
    var heroPoster = document.getElementById('heroPoster');
    var posterTabs = document.querySelectorAll('[data-poster-tab]');
    var posterSlides = document.querySelectorAll('[data-poster-slide]');
    posterTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var key = tab.getAttribute('data-poster-tab');
        var tone = tab.getAttribute('data-poster-tone') || 'cobalt';
        if (heroPoster) heroPoster.setAttribute('data-poster-tone', tone);
        posterTabs.forEach(function (t) {
          var active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        posterSlides.forEach(function (s) {
          s.hidden = s.getAttribute('data-poster-slide') !== key;
        });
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

    // Exhibition & Blog Category Filters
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
