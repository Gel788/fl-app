const REQUIRED = ['name', 'telegram', 'phone', 'company', 'projectType', 'budget', 'timeline', 'message']

const PROJECT_LABELS = {
  web: 'Веб-сайт',
  mobile: 'Мобильное приложение',
  ecommerce: 'Интернет-магазин',
  saas: 'SaaS платформа',
  crm: 'CRM система',
  'it-audit': 'Аудит IT отдела',
  'project-audit': 'Аудит проекта',
  other: 'Другое',
}

const BUDGET_LABELS = {
  'under-5k': 'До $5,000',
  '5k-10k': '$5,000 – $10,000',
  '10k-25k': '$10,000 – $25,000',
  '25k-50k': '$25,000 – $50,000',
  'over-50k': 'Свыше $50,000',
}

const TIMELINE_LABELS = {
  asap: 'Как можно скорее',
  '1-month': 'В течение месяца',
  '2-3-months': '2–3 месяца',
  '3-6-months': '3–6 месяцев',
  flexible: 'Гибкие сроки',
}

function json(res, status, body) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.end(JSON.stringify(body))
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body
  const chunks = []
  for await (const chunk of req) chunks.push(chunk)
  const raw = Buffer.concat(chunks).toString('utf8')
  return raw ? JSON.parse(raw) : {}
}

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    res.statusCode = 200
    res.end()
    return
  }

  if (req.method !== 'POST') {
    json(res, 405, { success: false, message: 'Method not allowed' })
    return
  }

  const token = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID
  if (!token || !chatId) {
    json(res, 503, {
      success: false,
      message: 'Форма временно недоступна. Напишите на info@ga-dev.ru или в Telegram.',
    })
    return
  }

  let input
  try {
    input = await readBody(req)
  } catch {
    json(res, 400, { success: false, message: 'Некорректный JSON' })
    return
  }

  for (const field of REQUIRED) {
    if (!input[field] || String(input[field]).trim() === '') {
      json(res, 400, { success: false, message: `Поле ${field} обязательно для заполнения` })
      return
    }
  }

  if (!input.privacy) {
    json(res, 400, { success: false, message: 'Нужно согласие с политикой конфиденциальности' })
    return
  }

  const telegram = String(input.telegram).trim()
  if (!/^@?[a-zA-Z0-9_]{3,32}$/.test(telegram)) {
    json(res, 400, { success: false, message: 'Некорректный Telegram никнейм' })
    return
  }

  const ip =
    req.headers['x-forwarded-for']?.toString().split(',')[0].trim() ||
    req.socket?.remoteAddress ||
    'неизвестно'

  const text = [
    '🎯 <b>Новая заявка с сайта GA-DEV</b>',
    '',
    `👤 <b>Имя:</b> ${escapeHtml(input.name)}`,
    `📱 <b>Telegram:</b> ${escapeHtml(telegram)}`,
    `📞 <b>Телефон:</b> ${escapeHtml(input.phone)}`,
    `🏢 <b>Компания:</b> ${escapeHtml(input.company)}`,
    `🎯 <b>Тип проекта:</b> ${escapeHtml(PROJECT_LABELS[input.projectType] || input.projectType)}`,
    `💰 <b>Бюджет:</b> ${escapeHtml(BUDGET_LABELS[input.budget] || input.budget)}`,
    `⏰ <b>Сроки:</b> ${escapeHtml(TIMELINE_LABELS[input.timeline] || input.timeline)}`,
    '',
    '📝 <b>Описание проекта:</b>',
    escapeHtml(input.message),
    '',
    `🕐 <b>Время заявки:</b> ${escapeHtml(new Date().toLocaleString('ru-RU'))}`,
    `🌐 <b>IP:</b> ${escapeHtml(ip)}`,
  ].join('\n')

  try {
    const tg = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
    })
    const data = await tg.json()
    if (!tg.ok || !data.ok) {
      json(res, 502, { success: false, message: 'Ошибка отправки в Telegram' })
      return
    }
    json(res, 200, { success: true, message: 'Заявка успешно отправлена!' })
  } catch {
    json(res, 502, { success: false, message: 'Ошибка соединения с Telegram' })
  }
}
