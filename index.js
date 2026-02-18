const bedrock = require('bedrock-protocol');
const http = require('http');

// 1. إنشاء سيرفر ويب بسيط لإيهام Render أن البوت "تطبيق ويب" نشط
http.createServer((req, res) => {
  res.write("Bot is Running!");
  res.end();
}).listen(8080);

// 2. إعدادات اتصال البوت بالسيرفر
const client = bedrock.createClient({
  host: client.falixnodes.net',   // ضع هنا IP السيرفر
  port: 24241,              // البورت الافتراضي للبيدروك
  username: 'BedrockBot',   // اسم البوت
  offline: true,            // اجعلها true إذا كان السيرفر بدون Xbox Live
  version: '1.26.0'         // الإصدار الذي طلبته
});

client.on('text', (packet) => {
  console.log(`Message: ${packet.message}`);
});

console.log("Bot is starting...");