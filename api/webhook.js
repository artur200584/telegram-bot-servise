

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(200).send("Bot is running");
  }

  const message = req.body?.message;

  if (message?.text === "/start") {
    const chatId = message.chat.id;

    try {
      await fetch(
        `https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            chat_id: chatId,
            text: `<pre>🔎 Вас приветствует Дом Сервис🛠
🔍 Заявка обработана
📩 Персональное приглашение готово 🎉
📍 Номер определения приглашения: PL 107-623
✅ Перешлите данное сообщение ответственному менеджеру, чтобы он мог определить вашу заявку и добавить вас в чат.</pre>`,
          }),
        }
      );
    } catch (error) {
      console.error(error);
      return res.status(500).send("Error");
    }
  }

  return res.status(200).send("OK");
}

