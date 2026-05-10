const {
    SlashCommandBuilder,
    EmbedBuilder
} = require('discord.js');

const fs =
    require('fs');

const xpFile =
    './xp.json';

module.exports = {

    data: new SlashCommandBuilder()
        .setName(
            'xpleaderboard'
        )
        .setDescription(
            'Lihat leaderboard XP SANews'
        ),

    async execute(interaction) {

        let xp = {};

        if (
            fs.existsSync(xpFile)
        ) {

            xp = JSON.parse(
                fs.readFileSync(xpFile)
            );

        }

        const sorted =
            Object.entries(xp)
                .sort(
                    (a, b) =>
                        b[1] - a[1]
                )
                .slice(0, 10);

        let desc = '';

        for (
            let i = 0;
            i < sorted.length;
            i++
        ) {

            const [
                userId,
                amount
            ] = sorted[i];

            desc +=
                `**#${i + 1}** <@${userId}> — ${amount} XP\n`;

        }

        if (!desc) {

            desc =
                'Belum ada data XP.';

        }

        const embed =
            new EmbedBuilder()
                .setColor(
                    '#D4AF37'
                )
                .setTitle(
                    '🏆 SANews XP Leaderboard'
                )
                .setDescription(
                    desc
                )
                .setFooter({
                    text:
                        'SANews Activity System'
                })
                .setTimestamp();

        await interaction.reply({
            embeds: [embed]
        });

    }

};