const { Events, ActivityType } = require("discord.js");

module.exports = {
    name: Events.ClientReady,
    once: true,
    execute(client){
        console.log(`Ready! Logged In As `+client.user.tag);

        client.user.setActivity({
            name: 'Rating Celebs',
            type: ActivityType.Competing
        });
    }
}