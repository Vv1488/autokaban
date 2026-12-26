// Серверная отправка заявок в Telegram. Токен и chat_id берутся из переменных окружения Vercel.
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false });
  }

  const token = process.env.BOT_TOKEN;
  const chatId = process.env.CHAT_ID;
  if (!token || !chatId) {
    return res.status(500).json({ ok: false, error: "not configured" });
  }

  const text = req.body && req.body.text;
  if (typeof text !== "string" || text.trim().length < 5 || text.length > 3500) {
    return res.status(400).json({ ok: false });
  }

  try {
    const tg = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text }),
    });
    return res.status(tg.ok ? 200 : 502).json({ ok: tg.ok });
  } catch {
    return res.status(502).json({ ok: false });
  }
}
