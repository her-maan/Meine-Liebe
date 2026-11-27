const daySelect = document.querySelector('#day');
const timeContainer = document.querySelector('#times');
const now = new Date();
const mondayOffset = ((8 - now.getDay()) % 7) || 7;
const firstMonday = new Date(now.getFullYear(), now.getMonth(), now.getDate() + mondayOffset);

for (let i = 0; i < 3; i++) {
  const date = new Date(firstMonday);
  date.setDate(firstMonday.getDate() + i);
  const option = document.createElement('option');
  option.value = date.toISOString().slice(0, 10);
  option.textContent = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }).format(date);
  daySelect.append(option);
}

for (let minutes = 18 * 60; minutes <= 21 * 60; minutes += 30) {
  const hour = String(Math.floor(minutes / 60)).padStart(2, '0');
  const minute = String(minutes % 60).padStart(2, '0');
  const label = `${hour}:${minute}`;
  const wrapper = document.createElement('label');
  wrapper.className = 'time-option';
  wrapper.innerHTML = `<input type="radio" name="time" value="${label}" required><span>${label}</span>`;
  timeContainer.append(wrapper);
}

document.querySelector('#date-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const chosen = new Date(`${form.get('day')}T12:00:00`);
  const date = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }).format(chosen);
  const subject = 'Your date invitation ♥';
  const body = `Hi love,\n\nI would love to go on a date with you!\n\nMy choice: ${date} at ${form.get('time')}\nDress code: Elegant\n\nI can’t wait. ♥`;
  window.location.href = `mailto:druramai1@hotmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
