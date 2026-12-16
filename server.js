const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/news', (req, res) => {
  const items = [
    {
      id: 1,
      title: 'Chrome улучшает производительность расширений',
      category: 'Браузеры',
      summary: 'Новые инструменты помогают разработчикам оптимизировать работу расширений.'
    },
    {
      id: 2,
      title: 'JavaScript получает новые возможности',
      category: 'JavaScript',
      summary: 'Современные обновления языка упрощают разработку веб-приложений.'
    },
    {
      id: 3,
      title: 'PWA становятся удобнее',
      category: 'Веб-разработка',
      summary: 'Прогрессивные веб-приложения расширяют возможности офлайн-работы.'
    },
    {
      id: 4,
      title: 'Node.js обновляет инструменты',
      category: 'Backend',
      summary: 'Разработчики получают улучшения производительности и безопасности.'
    },
    {
      id: 5,
      title: 'CSS развивается',
      category: 'CSS',
      summary: 'Новые возможности CSS позволяют создавать адаптивные интерфейсы.'
    },
    {
      id: 6,
      title: 'Service Worker помогает работать офлайн',
      category: 'PWA',
      summary: 'Кэширование позволяет приложению загружаться без подключения к сети.'
    },
    {
      id: 7,
      title: 'Веб-манифест упрощает установку',
      category: 'PWA',
      summary: 'Манифест описывает название, значки и режим отображения приложения.'
    }
  ];

  res.json({
    items,
    serverTime: new Date().toISOString()
  });
});

app.get('/api/tips', (req, res) => {
  const tips = [
    'Используйте Lighthouse для проверки качества PWA.',
    'Кэшируйте статические файлы для быстрой загрузки.',
    'Обрабатывайте ошибки сети для поддержки офлайн-режима.',
    'Обновляйте версии кэша при изменении файлов.',
    'Проверяйте Service Worker в инструментах разработчика.'
  ];

  setTimeout(() => {
    res.json({
      tips,
      updatedAt: new Date().toISOString()
    });
  }, 700);
});

app.listen(PORT, () => {
  console.log(`DevPulse server running at http://localhost:${PORT}`);
});
