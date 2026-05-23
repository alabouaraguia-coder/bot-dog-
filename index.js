const mineflayer = require('mineflayer');

function createBot() {
    const bot = mineflayer.createBot({
        host: '1234-UFJs.aternos.me', // سيرفرك الخاص
        port: 42566,                  // البورت الخاص بك
        username: 'Aternos_24_Bot',   // اسم البوت داخل اللعبة
        version: '26.1'               // تم التحديث لآخر إصدار رئيسي لجافا
    });

    bot.on('spawn', () => {
        console.log('تم دخول البوت إلى سيرفرك بنجاح!');
        
        // حركة عشوائية (قفز) كل 30 ثانية لمنع الطرد بسبب الخمول
        setInterval(() => {
            bot.setControlState('jump', true);
            setTimeout(() => bot.setControlState('jump', false), 1000);
        }, 30000);
    });

    bot.on('end', () => {
        console.log('انفصل البوت عن السيرفر، جاري إعادة الاتصال بعد 5 ثوانٍ...');
        setTimeout(createBot, 5000);
    });

    bot.on('error', (err) => console.log('حدث خطأ في البوت:', err));
}

createBot();
