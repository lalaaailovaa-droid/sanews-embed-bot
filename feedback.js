const {
SlashCommandBuilder,
EmbedBuilder,
ActionRowBuilder,
ButtonBuilder,
ButtonStyle
} = require('discord.js');

module.exports = {

data: new SlashCommandBuilder()
    .setName('feedbackpanel')
    .setDescription(
        'Create SANews feedback panel'
    ),

async execute(interaction) {

    const embed =
        new EmbedBuilder()
            .setColor('#D4AF37')
            .setTitle(
                'SANews Public Feedback'
            )
            .setDescription(
`📋 **Criticism**
Kritik yang kamu berikan akan dibaca langsung oleh Management SANews. Setiap masukan memiliki peran besar dalam membantu perkembangan SANews ke depannya.

📑 **Suggestion**
Saran dari kamu akan kami dengarkan dan pertimbangkan sebaik mungkin demi mendukung kemajuan SANews secara keseluruhan.

💫 **Rating Staff**
Penilaian terhadap staff SANews sangat berpengaruh, baik untuk perkembangan individu maupun evaluasi performa staff tersebut ke depannya.

⚠️ Jangan takut untuk menyampaikan suaramu. Semua masukan yang diberikan berarti untuk kemajuan kita bersama.`
            );

    const row =
        new ActionRowBuilder()
            .addComponents(

                new ButtonBuilder()
                    .setCustomId(
                        'kritik_saran'
                    )
                    .setLabel(
                        'Kritik & Saran'
                    )
                    .setStyle(
                        ButtonStyle.Primary
                    ),

                new ButtonBuilder()
                    .setCustomId(
                        'staff_rating'
                    )
                    .setLabel(
                        'Rate Staff'
                    )
                    .setStyle(
                        ButtonStyle.Success
                    )

            );

    await interaction.reply({
        embeds: [embed],
        components: [row]
    });

}

};
