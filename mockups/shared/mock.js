/* Shared helpers for the Neon Grid design mockups: icons, placeholder
   artwork, card building, sample data and the options panel wiring. */
(function () {
  'use strict';

  var ICONS = {
    play: 'M8 5v14l11-7z',
    check: 'M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
    heart: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
    more: 'M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z',
    menu: 'M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z',
    search: 'M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
    cast: 'M21 3H3c-1.1 0-2 .9-2 2v3h2V5h18v14h-7v2h7c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM1 18v3h3c0-1.66-1.34-3-3-3zm0-4v2c2.76 0 5 2.24 5 5h2c0-3.87-3.13-7-7-7zm0-4v2c4.97 0 9 4.03 9 9h2c0-6.08-4.93-11-11-11z',
    group: 'M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z',
    home: 'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z',
    movie: 'M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z',
    tv: 'M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 1.99-.9 1.99-2L23 5c0-1.1-.9-2-2-2zm0 14H3V5h18v12z',
    collections: 'M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H8V4h12v12z',
    dashboard: 'M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z',
    settings: 'M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.488.488 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z',
    logout: 'M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z',
    person: 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z',
    chevron: 'M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z',
    back: 'M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z',
    chevronLeft: 'M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z',
    shuffle: 'M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z',
    sort: 'M3 18h6v-2H3v2zM3 6v2h18V6H3zm0 7h12v-2H3v2z',
    filter: 'M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z',
    view: 'M4 11h5V5H4v6zm0 7h5v-6H4v6zm6 0h5v-6h-5v6zm6 0h5v-6h-5v6zm-6-7h5V5h-5v6zm6-6v6h5V5h-5z',
    star: 'M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z',
    pause: 'M6 19h4V5H6v14zm8-14v14h4V5h-4z',
    skipPrevious: 'M6 6h2v12H6zm3.5 6l8.5 6V6z',
    skipNext: 'M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z',
    rewind: 'M11 18V6l-8.5 6 8.5 6zm.5-6l8.5 6V6l-8.5 6z',
    forward: 'M4 18l8.5-6L4 6v12zm9-12v12l8.5-6L13 6z',
    subtitles: 'M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zM4 12h4v2H4v-2zm10 6H4v-2h10v2zm6 0h-4v-2h4v2zm0-4H10v-2h10v2z',
    audio: 'M12 3v9.28c-.47-.17-.97-.28-1.5-.28C8.01 12 6 14.01 6 16.5S8.01 21 10.5 21c2.31 0 4.2-1.75 4.45-4H15V6h4V3h-7z',
    volume: 'M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z',
    fullscreen: 'M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z',
    queue: 'M15 6H3v2h12V6zm0 4H3v2h12v-2zM3 16h8v-2H3v2zM17 6v8.18c-.31-.11-.65-.18-1-.18-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3V8h3V6h-5z',
    repeat: 'M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z',
    add: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
    edit: 'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a.996.996 0 0 0 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z',
    trash: 'M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z',
    refresh: 'M17.65 6.35A7.958 7.958 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z',
    devices: 'M4 6h18V4H4c-1.1 0-2 .9-2 2v11H0v3h14v-3H4V6zm19 2h-6c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h6c.55 0 1-.45 1-1V9c0-.55-.45-1-1-1zm-1 9h-4v-7h4v7z',
    folder: 'M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z',
    extension: 'M20.5 11H19V7c0-1.1-.9-2-2-2h-4V3.5a2.5 2.5 0 0 0-5 0V5H4c-1.1 0-1.99.9-1.99 2v3.8H3.5c1.49 0 2.7 1.21 2.7 2.7s-1.21 2.7-2.7 2.7H2V20c0 1.1.9 2 2 2h3.8v-1.5c0-1.49 1.21-2.7 2.7-2.7 1.49 0 2.7 1.21 2.7 2.7V22H17c1.1 0 2-.9 2-2v-4h1.5a2.5 2.5 0 0 0 0-5z',
    close: 'M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z'
  };

  function icon(name) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + ICONS[name] + '"/></svg>';
  }

  function hydrateIcons(root) {
    Array.prototype.forEach.call((root || document).querySelectorAll('[data-icon]'), function (node) {
      node.classList.add('icon');
      node.innerHTML = icon(node.getAttribute('data-icon'));
    });
  }

  function escapeXml(text) {
    return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  /* Placeholder artwork: generated SVG covers with shapes, fine detail and a title. */
  function artwork(item, width, height) {
    var ink = item.light ? '#16161c' : '#ffffff';
    var shapes = '';
    var cx = width / 2;
    var i;
    switch (item.style) {
      case 0:
        shapes = '<circle cx="' + cx + '" cy="' + height * 0.36 + '" r="' + width * 0.26 + '" fill="' + item.c3 + '"/>' +
          '<rect x="0" y="' + height * 0.56 + '" width="' + width + '" height="3" fill="' + ink + '" opacity=".7"/>' +
          '<rect x="0" y="' + height * 0.6 + '" width="' + width + '" height="2" fill="' + ink + '" opacity=".4"/>';
        break;
      case 1:
        for (i = -4; i < 10; i++) {
          shapes += '<rect x="' + i * 70 + '" y="-80" width="26" height="' + height * 1.6 + '" fill="' + item.c3 +
            '" opacity=".55" transform="rotate(24 ' + cx + ' ' + height / 2 + ')"/>';
        }
        break;
      case 2:
        shapes = '<polygon points="0,' + height * 0.66 + ' ' + width * 0.3 + ',' + height * 0.3 + ' ' + width * 0.55 + ',' + height * 0.66 + '" fill="' + item.c3 + '"/>' +
          '<polygon points="' + width * 0.3 + ',' + height * 0.66 + ' ' + width * 0.7 + ',' + height * 0.2 + ' ' + width + ',' + height * 0.66 + '" fill="' + item.c3 + '" opacity=".7"/>' +
          '<circle cx="' + width * 0.2 + '" cy="' + height * 0.16 + '" r="' + width * 0.07 + '" fill="' + ink + '" opacity=".85"/>';
        break;
      case 5:
        shapes = '<circle cx="' + cx + '" cy="' + height * 0.36 + '" r="' + width * 0.2 + '" fill="' + item.c3 + '"/>' +
          '<ellipse cx="' + cx + '" cy="' + height * 0.98 + '" rx="' + width * 0.4 + '" ry="' + height * 0.36 + '" fill="' + item.c3 + '"/>';
        break;
      case 3:
        for (i = 1; i <= 6; i++) {
          shapes += '<circle cx="' + cx + '" cy="' + height * 0.4 + '" r="' + i * width * 0.07 + '" fill="none" stroke="' + item.c3 + '" stroke-width="5"/>';
        }
        break;
      default:
        var heights = [0.3, 0.46, 0.24, 0.52, 0.36, 0.44, 0.28, 0.5];
        for (i = 0; i < heights.length; i++) {
          shapes += '<rect x="' + i * (width / 8) + '" y="' + height * (0.7 - heights[i]) + '" width="' + (width / 8 - 6) +
            '" height="' + height * heights[i] + '" fill="' + item.c3 + '" opacity="' + (0.55 + (i % 3) * 0.2) + '"/>';
        }
    }
    var lines = [''];
    item.title.toUpperCase().split(' ').forEach(function (word) {
      var last = lines.length - 1;
      if ((lines[last] + ' ' + word).trim().length > 13 && lines[last]) { lines.push(word); } else { lines[last] = (lines[last] + ' ' + word).trim(); }
    });
    var size = width * 0.105;
    var startY = height * 0.8 - (lines.length - 1) * size * 0.55;
    var text = lines.map(function (line, index) {
      return '<text x="' + cx + '" y="' + (startY + index * size * 1.08) + '" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="' + size +
        '" letter-spacing="2" fill="' + ink + '">' + escapeXml(line) + '</text>';
    }).join('');
    var credits = '';
    for (i = 0; i < 3; i++) {
      credits += '<rect x="' + width * (0.2 + i * 0.03) + '" y="' + (height * 0.93 + i * 7) + '" width="' + width * (0.6 - i * 0.06) + '" height="2.5" fill="' + ink + '" opacity=".6"/>';
    }
    if (item.untitled) { text = ''; credits = ''; }
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + width + '" height="' + height + '" viewBox="0 0 ' + width + ' ' + height + '">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="' + item.c1 + '"/><stop offset="1" stop-color="' + item.c2 + '"/></linearGradient></defs>' +
      '<rect width="' + width + '" height="' + height + '" fill="url(#g)"/>' + shapes + text + credits + '</svg>';
    return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
  }

  function buildCard(item, shape) {
    var card = document.createElement('div');
    card.className = 'card';
    card.tabIndex = 0;
    var image = item.image
      ? 'url("' + item.image + '")'
      : (shape === 'portrait' ? artwork(item, 400, 600) : artwork(item, 640, 360));
    var indicator = '';
    if (item.played) { indicator = '<div class="playedIndicator">' + icon('check') + '</div>'; }
    if (item.count) { indicator = '<div class="countIndicator">' + item.count + '</div>'; }
    var progress = item.progress
      ? '<div class="itemProgressBar"><div class="itemProgressBarForeground" style="width:' + item.progress + '%"></div></div>'
      : '';
    var buttons = (item.image || item.plain) ? '' :
      '<button type="button" class="cardOverlayFab-primary" tabindex="-1" aria-label="Play">' + icon('play') + '</button>' +
      '<button type="button" class="cardOverlayButton btn-played" tabindex="-1" aria-label="Mark played">' + icon('check') + '</button>' +
      '<button type="button" class="cardOverlayButton btn-fav" tabindex="-1" aria-label="Favourite">' + icon('heart') + '</button>' +
      '<button type="button" class="cardOverlayButton btn-menu" tabindex="-1" aria-label="More">' + icon('more') + '</button>';
    card.innerHTML =
      '<div class="cardBox">' +
        '<div class="cardScalable">' +
          '<div class="cardPadder"></div>' +
          '<div class="cardImageContainer">' + indicator + progress + '</div>' +
          '<div class="cardOverlayContainer">' + buttons + '</div>' +
        '</div>' +
        '<div class="cardText">' + escapeXml(item.title) + '</div>' +
        (item.sub ? '<div class="cardText cardText-secondary">' + escapeXml(item.sub) + '</div>' : '') +
      '</div>';
    card.querySelector('.cardImageContainer').style.backgroundImage = image;
    return card;
  }

  function fill(id, shape, items) {
    var container = document.getElementById(id);
    if (!container) { return; }
    items.forEach(function (item) { container.appendChild(buildCard(item, shape)); });
  }

  /* Options panel: each .seg group sets a body class (data-prefix) or a root variable (data-var). */
  function initControls() {
    Array.prototype.forEach.call(document.querySelectorAll('.seg'), function (group) {
      var prefix = group.getAttribute('data-prefix');
      var variable = group.getAttribute('data-var');
      if (!prefix && !variable) { return; }
      var buttons = Array.prototype.slice.call(group.querySelectorAll('button'));

      function current() {
        if (variable) { return getComputedStyle(document.documentElement).getPropertyValue(variable).trim(); }
        var match = buttons.filter(function (button) {
          return document.body.classList.contains(prefix + button.getAttribute('data-value'));
        })[0];
        return match ? match.getAttribute('data-value') : null;
      }

      function render() {
        var value = current();
        buttons.forEach(function (button) {
          button.setAttribute('aria-pressed', String(button.getAttribute('data-value') === value));
        });
      }

      buttons.forEach(function (button) {
        button.addEventListener('click', function () {
          var value = button.getAttribute('data-value');
          if (variable) {
            document.documentElement.style.setProperty(variable, value);
          } else {
            buttons.forEach(function (other) { document.body.classList.remove(prefix + other.getAttribute('data-value')); });
            document.body.classList.add(prefix + value);
          }
          render();
        });
      });
      render();
    });
  }

  /* Shared header in its approved form. tabs: labels, active: index of the current tab. */
  function renderHeader(tabs, active, options) {
    var header = document.createElement('header');
    header.className = 'skinHeader hdr-shared';
    var lead = options && options.back ? 'back' : 'menu';
    header.innerHTML =
      '<button type="button" class="headerButton" aria-label="' + lead + '" data-icon="' + lead + '"></button>' +
      '<a class="pageTitleWithLogo" href="02-header-home-drawer.html" aria-label="Ankh+"></a>' +
      '<nav class="headerTabs">' + tabs.map(function (label, index) {
        return '<a class="emby-tab-button' + (index === active ? ' emby-tab-button-active' : '') + '" href="#">' + escapeXml(label) + '</a>';
      }).join('') + '</nav>' +
      '<div class="headerRight">' +
        '<button type="button" class="headerButton optional" aria-label="SyncPlay" data-icon="group"></button>' +
        '<button type="button" class="headerButton optional" aria-label="Cast" data-icon="cast"></button>' +
        '<button type="button" class="headerButton" aria-label="Search" data-icon="search"></button>' +
        '<button type="button" class="headerUserButton" aria-label="User menu">N</button>' +
      '</div>';
    document.body.insertBefore(header, document.body.firstChild);
    hydrateIcons(header);
  }

  /* Top part of an item detail page: backdrop, poster, title block, buttons, overview, details. */
  function renderDetail(config) {
    document.getElementById('backdrop').style.backgroundImage =
      artwork({ title: '', untitled: true, c1: config.art.c1, c2: config.art.c2, c3: config.art.c3, style: config.art.style, light: config.art.light }, 1600, 900);

    var misc = (config.misc || []).map(function (entry) { return '<span>' + escapeXml(entry) + '</span>'; }).join('');
    if (config.official) { misc += '<span class="mediaInfoOfficialRating">' + escapeXml(config.official) + '</span>'; }
    if (config.rating) { misc += '<span class="starRating">' + '<span class="icon">' + icon('star') + '</span>' + escapeXml(config.rating) + '</span>'; }

    document.getElementById('primary').innerHTML =
      '<div class="detailImageContainer portrait"><div class="cardScalable"><div class="cardPadder"></div>' +
        '<div class="cardImageContainer" id="detailPoster"></div></div></div>' +
      '<h1 class="itemName">' + escapeXml(config.title) + '</h1>' +
      (config.original ? '<h3 class="itemName originalTitle">' + escapeXml(config.original) + '</h3>' : '') +
      '<div class="itemMiscInfo">' + misc + '</div>' +
      '<div class="mainDetailButtons">' +
        '<button type="button" class="raised button-submit"><span class="icon">' + icon('play') + '</span>' + escapeXml(config.playLabel || 'Play') + '</button>' +
        '<button type="button" class="detailButton" aria-label="Trailer">' + icon('movie') + '</button>' +
        '<button type="button" class="detailButton' + (config.played ? ' is-played' : '') + '" aria-label="Played">' + icon('check') + '</button>' +
        '<button type="button" class="detailButton' + (config.favourite ? ' is-favourite' : '') + '" aria-label="Favourite">' + icon('heart') + '</button>' +
        '<button type="button" class="detailButton" aria-label="More">' + icon('more') + '</button>' +
      '</div>';
    document.getElementById('detailPoster').style.backgroundImage = artwork(config.art, 400, 600);

    var details = (config.details || []).map(function (row) {
      return '<div class="detailsGroupItem"><div class="label">' + escapeXml(row[0]) + '</div><div class="content">' +
        row[1].split(', ').map(function (value) { return '<a href="#">' + escapeXml(value) + '</a>'; }).join(', ') + '</div></div>';
    }).join('');
    var selects = (config.selects || []).map(function (row) {
      return '<div class="selectContainer"><label class="selectLabel">' + escapeXml(row[0]) + '</label>' +
        '<select class="emby-select"><option>' + escapeXml(row[1]) + '</option></select></div>';
    }).join('');
    document.getElementById('content').innerHTML =
      (config.tagline ? '<h3 class="tagline">' + escapeXml(config.tagline) + '</h3>' : '') +
      '<p class="overview">' + escapeXml(config.overview) + '</p>' +
      (details ? '<div class="itemDetailsGroup">' + details + '</div>' : '') +
      (selects ? '<div class="trackSelections">' + selects + '</div>' : '');
  }

  /* Episode rows for the season view. */
  function fillEpisodeList(id, art, episodes) {
    var container = document.getElementById(id);
    episodes.forEach(function (episode, index) {
      var row = document.createElement('div');
      row.className = 'listItem';
      row.tabIndex = 0;
      row.innerHTML =
        '<div class="listItemImage">' +
          (episode.played ? '<div class="playedIndicator">' + icon('check') + '</div>' : '') +
          (episode.progress ? '<div class="itemProgressBar"><div class="itemProgressBarForeground" style="width:' + episode.progress + '%"></div></div>' : '') +
        '</div>' +
        '<div class="listItemBody">' +
          '<div class="listItemBodyText">' + (index + 1) + '. ' + escapeXml(episode.title) + '</div>' +
          '<div class="secondary">' + escapeXml(episode.meta) + '</div>' +
          '<div class="listItem-overview">' + escapeXml(episode.overview) + '</div>' +
        '</div>' +
        '<div class="listItemButtons">' +
          '<button type="button" class="paper-icon-button-light optional" aria-label="Played">' + icon('check') + '</button>' +
          '<button type="button" class="paper-icon-button-light optional" aria-label="Favourite">' + icon('heart') + '</button>' +
          '<button type="button" class="paper-icon-button-light" aria-label="More">' + icon('more') + '</button>' +
        '</div>';
      row.querySelector('.listItemImage').style.backgroundImage =
        artwork({ title: '', untitled: true, c1: art.c1, c2: art.c2, c3: art.c3, style: (art.style + index) % 5, light: art.light }, 640, 360);
      container.appendChild(row);
    });
  }

  function people(names) {
    var tints = [['#23304f', '#0b0f1c', '#5f7bb8'], ['#3b2330', '#140a10', '#b86a86'], ['#2f3324', '#0e100a', '#a3ad6f'], ['#2b2b3d', '#0c0c14', '#8d8fc4']];
    return names.map(function (entry, index) {
      var tint = tints[index % tints.length];
      return { title: entry[0], sub: entry[1], c1: tint[0], c2: tint[1], c3: tint[2], style: 5, untitled: true, plain: true };
    });
  }

  var LIB = '../assets/library/';
  var DATA = {
    libraries: [
      { title: 'Film', image: LIB + 'film.png' },
      { title: 'Serie TV', image: LIB + 'serie-tv.png' },
      { title: 'Collezioni', image: LIB + 'collezioni.png' }
    ],
    movies: [
      { title: 'Blade Runner 2049', sub: '2017', c1: '#f08a24', c2: '#3a1466', c3: '#ffd166', style: 0, played: true },
      { title: 'Mad Max: Fury Road', sub: '2015', c1: '#d9480f', c2: '#3b1b0a', c3: '#ffb703', style: 2, progress: 42 },
      { title: 'Alien', sub: '1979', c1: '#0b1f17', c2: '#020705', c3: '#39d98a', style: 3 },
      { title: 'Aliens', sub: '1986', c1: '#0a1a2f', c2: '#01060d', c3: '#4cc9f0', style: 3, played: true },
      { title: 'The Matrix', sub: '1999', c1: '#062b12', c2: '#010a04', c3: '#2dd36f', style: 1 },
      { title: 'The Matrix Reloaded', sub: '2003', c1: '#0c3320', c2: '#020a06', c3: '#7ae582', style: 1 },
      { title: 'Dune', sub: '2021', c1: '#c98b4a', c2: '#4a2c17', c3: '#f2d0a4', style: 2 },
      { title: 'Arrival', sub: '2016', c1: '#5c677d', c2: '#1b1f2a', c3: '#c0c7d6', style: 3, progress: 78 },
      { title: 'Interstellar', sub: '2014', c1: '#10243f', c2: '#02040a', c3: '#e0e6f2', style: 0 },
      { title: 'Drive', sub: '2011', c1: '#ff4fa3', c2: '#231040', c3: '#4de3ff', style: 4 },
      { title: 'The Grand Budapest Hotel', sub: '2014', c1: '#ffd6e0', c2: '#f4a9c0', c3: '#c8553d', style: 4, light: true },
      { title: 'Paddington', sub: '2014', c1: '#fdf6e3', c2: '#f3e3b3', c3: '#2a6fdb', style: 0, light: true, played: true }
    ],
    shows: [
      { title: 'Severance', sub: '2022 - Present', c1: '#dfeaf2', c2: '#9fb8cc', c3: '#1d4e89', style: 4, light: true, count: 9 },
      { title: 'Dark', sub: '2017 - 2020', c1: '#1c1f26', c2: '#050608', c3: '#e9c46a', style: 3, count: 26 },
      { title: 'The Expanse', sub: '2015 - 2022', c1: '#14213d', c2: '#03060f', c3: '#fca311', style: 0, played: true },
      { title: 'Chernobyl', sub: '2019', c1: '#3a4a3f', c2: '#0c120e', c3: '#d4e09b', style: 2, count: 5 },
      { title: 'Fargo', sub: '2014 - 2024', c1: '#f4f4f6', c2: '#cfd4de', c3: '#b3001b', style: 2, light: true, count: 12 },
      { title: 'Arcane', sub: '2021 - 2024', c1: '#5a189a', c2: '#10002b', c3: '#ff6d00', style: 1, played: true }
    ],
    collections: [
      { title: 'Alien Collection', c1: '#0b1f17', c2: '#020705', c3: '#39d98a', style: 3 },
      { title: 'The Matrix Collection', c1: '#062b12', c2: '#010a04', c3: '#2dd36f', style: 1 },
      { title: 'Mad Max Collection', c1: '#d9480f', c2: '#3b1b0a', c3: '#ffb703', style: 2 },
      { title: 'Dune Collection', c1: '#c98b4a', c2: '#4a2c17', c3: '#f2d0a4', style: 2 }
    ],
    episodes: [
      { title: 'Dark', sub: 'S1:E4 - Double Lives', c1: '#1c1f26', c2: '#050608', c3: '#e9c46a', style: 3, progress: 35 },
      { title: 'Severance', sub: 'S1:E2 - Half Loop', c1: '#dfeaf2', c2: '#9fb8cc', c3: '#1d4e89', style: 4, light: true, progress: 60 },
      { title: 'Chernobyl', sub: 'S1:E1 - 1:23:45', c1: '#3a4a3f', c2: '#0c120e', c3: '#d4e09b', style: 2, progress: 12 },
      { title: 'Arcane', sub: 'S2:E3 - Finally Got the Name Right', c1: '#5a189a', c2: '#10002b', c3: '#ff6d00', style: 1, progress: 88 }
    ]
  };

  /* Embedded previews (mobile overview) hide the options panel. */
  if (/[?&]embed/.test(window.location.search)) { document.documentElement.classList.add('is-embed'); }

  window.NeonMock = {
    icon: icon,
    hydrateIcons: hydrateIcons,
    artwork: artwork,
    buildCard: buildCard,
    fill: fill,
    initControls: initControls,
    renderHeader: renderHeader,
    renderDetail: renderDetail,
    fillEpisodeList: fillEpisodeList,
    people: people,
    DATA: DATA
  };
}());
