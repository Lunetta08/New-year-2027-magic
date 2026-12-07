const express = require('express');
const path = require('path');
const app = express();
app.use(express.json({limit:'20kb'}));
app.use(express.static(path.join(__dirname, 'public')));
app.post('/api/answer', async (req,res) => {
  const { type, name, dates, comment } = req.body || {};
  if (!process.env.TELEGRAM_BOT_TOKEN || !process.env.TELEGRAM_CHAT_ID) {
    return res.status(503).json({error:'Telegram is not configured'});
  }
  let message = '';
  if (type === 'name' && typeof name === 'string' && name.trim()) {
    message = `🎄 Новое имя на сайте\\nИмя: ${name.trim().slice(0,60)}`;
  } else if (type === 'meeting') {
    const safeName = typeof name === 'string' && name.trim() ? name.trim().slice(0,60) : 'Не указано';
    const safeDates = Array.isArray(dates) ? dates.filter(x => /^2026-12-(3[01])$|^2027-01-(0[1-9]|1[0-6])$/.test(x)).slice(0,18) : [];
    const safeComment = typeof comment === 'string' ? comment.trim().slice(0,1000) : '';
    if (!safeDates.length && !safeComment) return res.status(400).json({error:'Empty response'});
    message = `❄️ Ответ о встрече\\nИмя: ${safeName}\\nДаты: ${safeDates.length ? safeDates.join(', ') : 'Не выбраны'}\\nКомментарий: ${safeComment || 'Нет'}`;
  } else return res.status(400).json({error:'Invalid payload'});
  try {
    const tg = await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({chat_id:process.env.TELEGRAM_CHAT_ID,text:message})
    });
    const data = await tg.json();
    if (!tg.ok || !data.ok) throw new Error('Telegram API error');
    res.json({ok:true});
  } catch (e) { console.error(e); res.status(502).json({error:'Telegram delivery failed'}); }
});
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Listening on ${port}`));
