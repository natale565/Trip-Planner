// Formats <time class="js-time"> elements in the visitor's own time zone.
// The server renders a fallback, but it runs in UTC on Vercel, so local formatting is more accurate.
document.addEventListener('DOMContentLoaded', () => {
  const formats = {
    date: { weekday: 'short', month: 'short', day: 'numeric' },
    time: { hour: 'numeric', minute: '2-digit' },
    datetime: { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' },
  };

  document.querySelectorAll('time.js-time').forEach((el) => {
    const date = new Date(el.getAttribute('datetime'));
    if (Number.isNaN(date.getTime())) return;
    const options = formats[el.dataset.format] || formats.datetime;
    el.textContent = date.toLocaleString(undefined, options);
  });
});
