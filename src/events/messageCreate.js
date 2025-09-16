const { Events } = require("discord.js");

module.exports = {
    name: Events.MessageCreate,
    once: false,
    execute(message) {
        if(message.attachments.size > 0){
            message.react("1️⃣");
            message.react("2️⃣");
            message.react("3️⃣");
            message.react("4️⃣");
            message.react("5️⃣");
        }
    }
}