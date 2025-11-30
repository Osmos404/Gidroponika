import Koa from 'koa';
import { koaBody } from 'koa-body';
import Unblocker from 'unblocker';
import http from 'http';
import https from 'https';
import dotenv from 'dotenv';

dotenv.config();

const PORT = 3001;
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

// Инициализация Koa приложения
const app = new Koa();

// Middleware для парсинга тела запроса
app.use(koaBody({
  json: true,
  text: false,
  urlencoded: false,
  multipart: false,
  formidable: false,
  includeUnparsed: false
}));

// Конфигурация Unblocker
const unblocker = new Unblocker({
  prefix: '/proxy/',
  requestMiddleware: [
    (data) => {
      data.headers['user-agent'] = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36';
      data.headers['accept-language'] = 'en-US,en;q=0.9';
      return data;
    }
  ]
});

// CORS middleware
app.use(async (ctx, next) => {
  const allowedOrigins = ['http://localhost:5173', 'http://localhost:5174'];
  const origin = ctx.headers.origin;

  if (allowedOrigins.includes(origin)) {
    ctx.set('Access-Control-Allow-Origin', origin);
  }

  ctx.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  ctx.set('Access-Control-Allow-Headers', 'Content-Type');
  ctx.set('Access-Control-Allow-Credentials', 'true');

  if (ctx.method === 'OPTIONS') {
    ctx.status = 204;
    return;
  }

  await next();
});

// Обработка POST запросов
app.use(async (ctx) => {
  if (ctx.method === 'POST' && ctx.path === '/api/submit-form') {
    try {
      console.log('Received body:', ctx.request.body);
      
      const payload = ctx.request.body;
      
      if (!payload?.email || !payload?.name) {
        throw new Error('Email and name are required fields');
      }

      const telegramMessage = formatMessage(payload);
      console.log('Formatted message:', telegramMessage);

      try {
        console.log('Trying direct Telegram API...');
        await sendToTelegram(telegramMessage);
      } catch (directError) {
        console.log('Direct send failed, trying proxy...', directError);
        await sendToTelegramViaProxy(telegramMessage);
      }
      
      ctx.status = 200;
      ctx.body = {
        success: true,
        message: 'Form submitted successfully!'
      };
    } catch (error) {
      console.error('Error processing request:', error);
      ctx.status = error.message.includes('required') ? 400 : 500;
      ctx.body = {
        success: false,
        message: error.message || 'Internal server error'
      };
    }
  }
});

// Форматирование сообщения для Telegram
function formatMessage(data) {
  if (data.type === 'consultation') {
    return `
🌿 Новая заявка на консультацию по гидропонной системе:

📊 Конфигурация системы:
• Ярусы: ${data.tiers || 'Не указано'}
• Мест под растения: ${data.plants || 'Не указано'}
• Лампы: ${data.lamps || 'Не указано'}
• Цветовая температура: ${data.colorTemp || '5000'} К
• Досветка: ${getLightingText(data.lighting)}
• Туманообразующая установка: ${getFogSystemText(data.fogSystem)}

👤 Контактная информация:
• Имя: ${data.name}
• Email: ${data.email}

📅 ${new Date().toLocaleString()}
    `;
  } else {
    return `
📌 Новая заявка на услугу:
    
🛠 Service: ${data.service || 'Not specified'}
👤 Name: ${data.name || 'Not specified'}
📞 Phone: ${data.phone || 'Not specified'}
📧 Email: ${data.email || 'Not specified'}
💬 Comment: ${data.comment || 'Not specified'}
    
📅 ${new Date().toLocaleString()}
    `;
  }
}

function getLightingText(lighting) {
  const lightingMap = {
    '740': '740 нм',
    '660': '660 нм',
    '440': '440 нм',
    '390': '390 нм',
    'none': 'Отсутствует'
  };
  return lightingMap[lighting] || lighting;
}

function getFogSystemText(fogSystem) {
  const fogMap = {
    'yes': 'Да',
    'no': 'Нет',
    'partial': 'Частично'
  };
  return fogMap[fogSystem] || fogSystem;
}

// Отправка в Telegram напрямую
async function sendToTelegram(message) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({
      chat_id: TELEGRAM_CHAT_ID,
      text: message,
      parse_mode: 'Markdown'
    });

    const options = {
      hostname: 'api.telegram.org',
      path: `/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(data)
      },
      timeout: 5000
    };

    const req = https.request(options, (res) => {
      let response = '';
      
      res.on('data', (chunk) => {
        response += chunk;
      });
      
      res.on('end', () => {
        if (res.statusCode === 200) {
          resolve(response);
        } else {
          reject(new Error(`Telegram API error: ${response}`));
        }
      });
    });

    req.on('error', reject);
    req.on('timeout', () => {
      req.destroy();
      reject(new Error('Request timeout'));
    });
    
    req.write(data);
    req.end();
  });
}

// Отправка в Telegram через прокси
async function sendToTelegramViaProxy(message) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({
      chat_id: TELEGRAM_CHAT_ID,
      text: message,
      parse_mode: 'Markdown'
    });

    const proxyPath = `/proxy/https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
    const options = {
      hostname: 'localhost',
      port: PORT,
      path: proxyPath,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(data)
      },
      timeout: 10000
    };

    const req = http.request(options, (res) => {
      let response = '';
      
      res.on('data', (chunk) => {
        response += chunk;
      });
      
      res.on('end', () => {
        if (res.statusCode === 200) {
          resolve(response);
        } else {
          reject(new Error(`Proxy Telegram API error: ${response}`));
        }
      });
    });

    req.on('error', reject);
    req.on('timeout', () => {
      req.destroy();
      reject(new Error('Proxy request timeout'));
    });
    
    req.write(data);
    req.end();
  });
}

// Создание отдельного Koa приложения для прокси
const proxyApp = new Koa();
proxyApp.use((ctx) => {
  unblocker.onRequest(ctx.req, ctx.res);
  ctx.respond = false;
});

// Создание HTTP сервера
const server = http.createServer((req, res) => {
  if (req.url?.startsWith('/proxy/')) {
    proxyApp.callback()(req, res);
  } else {
    app.callback()(req, res);
  }
});

// Запуск сервера
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// Обработка необработанных исключений
process.on('unhandledRejection', (err) => {
  console.error('Unhandled rejection:', err);
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught exception:', err);
});