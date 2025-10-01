/*
  ДЗ 19.1. Віджет погоди

  За допомогою запиту вивести виджет погоди. Ресурс API https://openweathermap.org/current
  Також потрібно додати кнопку оновлення данних.
*/

const apiKey = '63318673a5f8ccb0e0839335f913323a';
const city = 'Dnipro';
const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=ua`;

const widget = document.getElementById('weather-widget');

const title = document.createElement('h3');
const description = document.createElement('p');
const temp = document.createElement('p');
const humidity = document.createElement('p');
const wind = document.createElement('p');
const errorText = document.createElement('p');
const loadingText = document.createElement('p');
const refreshBtn = document.createElement('button');
refreshBtn.id = 'refresh-btn';
refreshBtn.textContent = 'Оновити погоду';
refreshBtn.addEventListener('click', getWeather);

widget.appendChild(title);
widget.appendChild(description);
widget.appendChild(temp);
widget.appendChild(humidity);
widget.appendChild(wind);
widget.appendChild(errorText);
widget.appendChild(loadingText);
widget.appendChild(refreshBtn);

async function getWeather() {
  hideAll();

  loadingText.textContent = 'Завантаження погоди...';
  loadingText.classList.remove('hidden');

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Помилка HTTP: ${response.status}`);
    }

    const data = await response.json();
    showWeather(data);
  } catch (error) {
    showError(error.message);
  }
}

function showWeather(data) {
  hideAll();

  title.textContent = `Погода ${data.name}`;
  description.innerHTML = `<strong>${data.weather[0].description}</strong>`;
  temp.textContent = `Температура: ${data.main.temp}°C`;
  humidity.textContent = `Вологість: ${data.main.humidity}%`;
  wind.textContent = `Вітер: ${data.wind.speed} м/с`;

  showAll();
}

function showError(message) {
  hideAll();

  errorText.textContent = message;
  errorText.classList.remove('hidden');
  refreshBtn.classList.remove('hidden');
}

function hideAll() {
  title.classList.add('hidden');
  description.classList.add('hidden');
  temp.classList.add('hidden');
  humidity.classList.add('hidden');
  wind.classList.add('hidden');
  errorText.classList.add('hidden');
  loadingText.classList.add('hidden');
  refreshBtn.classList.add('hidden');
}

function showAll() {
  title.classList.remove('hidden');
  description.classList.remove('hidden');
  temp.classList.remove('hidden');
  humidity.classList.remove('hidden');
  wind.classList.remove('hidden');
  refreshBtn.classList.remove('hidden');
}

getWeather();