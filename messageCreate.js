const {
    Events
} = require('discord.js');

const fs =
    require('fs');

const xpFile =
    './xp.json';

// LOAD XP
let xp = {};

if (
    fs.existsSync(xpFile)
) {

    xp = JSON.parse(
        fs.readFileSync(xpFile)
    );

}

const cooldown =
    new Map();

const allowedChannels = [

    '1500235668469846154',
    '1500235668939477133',
    '1500235668939477134',
    '1500235668939477135',
    '1500235668939477136',
    '1500235668939477137',
    '1500235668939477138',
    '1500235668939477139',

];

const sanewsRole =
    '1500235665957326952';

module.exports = {

    name: Events.MessageCreate,

    async execute(message) {

        if (
            message.author.bot
        ) return;

        if (
            !allowedChannels.includes(
                message.channel.id
            )
        ) return;

        if (
            !message.member.roles.cache.has(
                sanewsRole
            )
        ) return;

        const now =
            Date.now();

        const userCooldown =
            cooldown.get(
                message.author.id
            );

        if (
            userCooldown &&
            now - userCooldown <
                60000
        ) return;

        cooldown.set(
            message.author.id,
            now
        );

        if (
            !xp[
                message.author.id
            ]
        ) {

            xp[
                message.author.id
            ] = 0;

        }

        xp[
            message.author.id
        ] += 5;

        fs.writeFileSync(
            xpFile,
            JSON.stringify(
                xp,
                null,
                2
            )
        );

    }

};