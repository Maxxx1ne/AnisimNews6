const newsList = document.getElementById('news-list');
const tipsList = document.getElementById('tips-list');
const serverTime = document.getElementById('server-time');
const networkStatus = document.getElementById('network-status');
const networkIndicator = document.getElementById('network-indicator');
const swStatus = document.getElementById('sw-status');
const refreshButton = document.getElementById('refresh-button');
const installButton = document.getElementById('install-button');

let deferredInstallPrompt = null;

async function loadNews() {
  try {
    const response = await fetch('/api/news');

    if (!response.ok) {
      throw new Error('Не удалось загрузить новости');
    }

    const data = await response.json();

    newsList.innerHTML = '';

    data.items.forEach((item) => {
      const article = document.createElement('article');
      article.className = 'news-card';

      const category = document.createElement('span');
      category.className = 'category';
      category.textContent = item.category;

      const title = document.createElement('h3');
      title.textContent = item.title;

      const summary = document.createElement('p');
      summary.textContent = item.summary;

      article.append(category, title, summary);
      newsList.appendChild(article);
    });

    serverTime.textContent = `Время ответа сервера: ${data.serverTime}`;
  } catch (error) {
    newsList.textContent = 'Не удалось загрузить новости. Проверьте подключение.';
    serverTime.textContent = 'Время ответа сервера: недоступно';
  }
}

async function loadTips() {
  try {
    const response = await fetch('/api/tips');

    if (!response.ok) {
      throw new Error('Не удалось загрузить советы');
    }

    const data = await response.json();

    tipsList.innerHTML = '';

    data.tips.forEach((tip) => {
      const item = document.createElement('div');
      item.className = 'tip-item';
      item.textContent = tip;
      tipsList.appendChild(item);
    });
  } catch (error) {
    tipsList.textContent = 'Не удалось загрузить советы.';
  }
}

function updateNetworkStatus() {
  const online = navigator.onLine;

  networkStatus.textContent = online ? 'В сети' : 'Нет подключения';
  networkIndicator.className = online ? 'status-dot online' : 'status-dot offline';
}

async function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) {
    swStatus.textContent = 'Service Worker не поддерживается';
    return;
  }

  try {
    const registration = await navigator.serviceWorker.register('/sw.js');
    swStatus.textContent = 'Service Worker: зарегистрирован';

    if (registration.installing) {
      swStatus.textContent = 'Service Worker: установка...';
    }
  } catch (error) {
    swStatus.textContent = 'Ошибка регистрации Service Worker';
  }
}

refreshButton.addEventListener('click', async () => {
  refreshButton.disabled = true;
  refreshButton.textContent = 'Загрузка...';

  await Promise.all([loadNews(), loadTips()]);

  refreshButton.disabled = false;
  refreshButton.textContent = 'Обновить данные';
});

window.addEventListener('online', updateNetworkStatus);
window.addEventListener('offline', updateNetworkStatus);

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  installButton.hidden = false;
});

installButton.addEventListener('click', async () => {
  if (!deferredInstallPrompt) {
    return;
  }

  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;

  deferredInstallPrompt = null;
  installButton.hidden = true;
});

window.addEventListener('appinstalled', () => {
  installButton.hidden = true;
  deferredInstallPrompt = null;
});

updateNetworkStatus();
registerServiceWorker();
loadNews();
loadTips();
