const express = require("express");

const app = express();

app.use(express.json());

const BOT_TOKEN = process.env.BOT_TOKEN;

const API =
  `https://api.telegram.org/bot${BOT_TOKEN}`;

const PORT = process.env.PORT || 3000;

async function sendMessage(chatId, text) {
  await fetch(`${API}/sendMessage`, {
    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({
      chat_id: chatId,
      text: text
    })
  });
}

app.post("/webhook", async (req, res) => {

  res.sendStatus(200);

  try {

    const message = req.body.message;

    if (!message) return;

    const chatId = message.chat.id;

    const text = message.text || "";

    if (text === "/start") {

      await sendMessage(
        chatId,
        `🚀 BOOSTIFY GO

━━━━━━━━━━━━━━━━━━
⚡ Automation Center
━━━━━━━━━━━━━━━━━━

👋 Welcome!

Commands:

▶️ /run
Start process

📊 /status
Show status

🔥 Ready to launch?`
      );

    } else if (text === "/status") {

      await sendMessage(
        chatId,
        `📊 BOOSTIFY GO

🟢 Bot: ONLINE

⚡ Server: ONLINE

👥 Accounts: 2

🎯 Target: PLAYER123`
      );

    } else if (text === "/run") {

      await sendMessage(
        chatId,
        `🚀 BOOSTIFY GO

⚡ PROCESS STARTED

👤 Account 1
🔐 Login: SUCCESS
🔎 Search: SUCCESS
❤️ Action: SUCCESS
🚪 Logout: SUCCESS

👤 Account 2
🔐 Login: SUCCESS
🔎 Search: SUCCESS
❤️ Action: SUCCESS
🚪 Logout: SUCCESS

🏁 PROCESS COMPLETED`
      );

    } else {

      await sendMessage(
        chatId,
        "❓ Unknown command.\n\nUse /start"
      );

    }

  } catch (error) {

    console.error(error);

  }

});

app.get("/", (req, res) => {
  res.send("🚀 BOOSTIFY GO ONLINE");
});

app.listen(PORT, () => {
  console.log(`BOOSTIFY GO running on port ${PORT}`);
});
