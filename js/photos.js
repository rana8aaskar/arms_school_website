/* Visual photo-to-wing assigner for the school team */
(function () {
  'use strict';
  var grid = document.getElementById('phGrid');
  var counts = document.getElementById('phCounts');
  var state = {};
  var order = [];
  var filterIndex = 0;
  var filters = ['All', 'Play only', 'Senior only', 'Both', 'Unassigned'];
  var current = null;

  function label(file) {
    var m = file.match(/photo-(\d+)/);
    return m ? 'Photo #' + m[1] : file.split('/').pop();
  }

  function render() {
    grid.innerHTML = '';
    var nPlay = 0, nSenior = 0, nBoth = 0;
    order.forEach(function (file) {
      var s = state[file];
      if (s.play && s.senior) nBoth++;
      else if (s.play) nPlay++;
      else if (s.senior) nSenior++;
    });
    counts.innerHTML = '<span class="play">Litera Kids: ' + (nPlay + nBoth) + '</span>' +
      '<span class="senior">Senior Wing: ' + (nSenior + nBoth) + '</span>' +
      '<span>Both: ' + nBoth + ' · Unassigned: ' + (order.length - nPlay - nSenior - nBoth) + '</span>';

    order.forEach(function (file) {
      var s = state[file];
      var show = filterIndex === 0 ||
        (filterIndex === 1 && s.play && !s.senior) ||
        (filterIndex === 2 && s.senior && !s.play) ||
        (filterIndex === 3 && s.play && s.senior) ||
        (filterIndex === 4 && !s.play && !s.senior);
      if (!show) return;

      var card = document.createElement('div');
      card.className = 'ph-card';
      card.innerHTML = '<img src="' + file + '" alt="' + label(file) + '" loading="lazy" />' +
        '<div class="ph-card-body"><span class="ph-num">' + label(file) + '</span>' +
        '<input type="text" value="' + s.caption.replace(/"/g, '&quot;') + '" aria-label="Caption for ' + label(file) + '" />' +
        '<div class="ph-btns"><button type="button" class="pb ' + (s.play ? 'on-play' : '') + '">✿ Litera Kids</button>' +
        '<button type="button" class="ps ' + (s.senior ? 'on-senior' : '') + '">◆ Senior Wing</button></div>' +
        '<span class="ph-status"></span></div>';
      card.querySelector('input').addEventListener('input', function (e) { s.caption = e.target.value; });
      card.querySelector('.pb').addEventListener('click', function () {
        s.play = !s.play; render();
      });
      card.querySelector('.ps').addEventListener('click', function () {
        s.senior = !s.senior; render();
      });
      grid.appendChild(card);
    });
  }

  function buildJson() {
    var play = [], senior = [], all = [];
    order.forEach(function (file) {
      var item = { file: file, caption: state[file].caption };
      all.push(item);
      if (state[file].play) play.push(item);
      if (state[file].senior) senior.push(item);
    });
    function hero(list) { return list.length ? list[0].file : null; }
    return {
      _comment: "Photo assignments for ARMS School. Edited with photos.html — replace images/gallery.json with this file.",
      play: play,
      senior: senior,
      all: all,
      heroes: { play: hero(play), senior: hero(senior) }
    };
  }

  function load(json) {
    current = json;
    order = (json.all || []).map(function (i) { return i.file; });
    var playFiles = (json.play || []).map(function (i) { return i.file; });
    var seniorFiles = (json.senior || []).map(function (i) { return i.file; });
    var captions = {};
    (json.all || []).concat(json.play || [], json.senior || []).forEach(function (i) { captions[i.file] = i.caption; });
    state = {};
    order.forEach(function (f) {
      state[f] = {
        play: playFiles.indexOf(f) !== -1,
        senior: seniorFiles.indexOf(f) !== -1,
        caption: captions[f] || label(f)
      };
    });
    render();
  }

  document.getElementById('phFilter').addEventListener('click', function () {
    filterIndex = (filterIndex + 1) % filters.length;
    this.textContent = 'Filter: ' + filters[filterIndex];
    render();
  });
  document.getElementById('phBoth').addEventListener('click', function () {
    order.forEach(function (f) { state[f].play = true; state[f].senior = true; });
    render();
  });
  document.getElementById('phReset').addEventListener('click', function () { load(current); });
  document.getElementById('phDownload').addEventListener('click', function () {
    var blob = new Blob([JSON.stringify(buildJson(), null, 2)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'gallery.json';
    a.click();
    URL.revokeObjectURL(a.href);
    var msg = document.getElementById('phMsg');
    if (msg) msg.textContent = 'Downloaded! Replace images/gallery.json and push.';
  });

  fetch('images/gallery.json').then(function (r) { return r.json(); }).then(load)
    .catch(function () { grid.textContent = 'Could not load images/gallery.json — serve this folder over HTTP.'; });
})();
