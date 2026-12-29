/* Open / closed status for KAM Drywall Services. Hours from the Google listing (Dec 2026).
   Mon-Fri 7:00-17:30, Sat 9:00-15:30, Sun closed. Times in America/Toronto. */
(function () {
  var HOURS = { 0: null, 1: [420, 1050], 2: [420, 1050], 3: [420, 1050], 4: [420, 1050], 5: [420, 1050], 6: [540, 930] };
  var NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  function torontoNow() {
    try { return new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Toronto' })); }
    catch (e) { return new Date(); }
  }
  function fmt(min) {
    var h = Math.floor(min / 60), m = min % 60, ap = h >= 12 ? 'pm' : 'am';
    h = h % 12; if (h === 0) h = 12;
    return h + (m ? ':' + (m < 10 ? '0' + m : m) : '') + ' ' + ap;
  }

  var now = torontoNow();
  var day = now.getDay();
  var mins = now.getHours() * 60 + now.getMinutes();
  var today = HOURS[day];
  var text, open = false;

  if (today && mins >= today[0] && mins < today[1]) {
    open = true;
    text = 'Open now until ' + fmt(today[1]);
  } else if (today && mins < today[0]) {
    text = 'Closed now. Opens today at ' + fmt(today[0]);
  } else {
    var d = (day + 1) % 7, guard = 0, next = null;
    while (guard < 8) { if (HOURS[d]) { next = { day: d, start: HOURS[d][0], days: guard + 1 }; break; } d = (d + 1) % 7; guard++; }
    if (next) text = 'Closed now. Opens ' + (next.days === 1 ? 'tomorrow' : SHORT[next.day]) + ' at ' + fmt(next.start);
    else text = 'Closed now';
  }

  var el = document.getElementById('status-text');
  if (el) el.textContent = text;
  var dot = document.querySelector('.status-dot');
  if (dot && !open) dot.classList.add('is-closed');

  var rows = document.querySelectorAll('.hours [data-day]');
  for (var i = 0; i < rows.length; i++) {
    if (Number(rows[i].getAttribute('data-day')) === day) rows[i].classList.add('is-today');
  }
})();
