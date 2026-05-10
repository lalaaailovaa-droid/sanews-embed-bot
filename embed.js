const {
SlashCommandBuilder,
EmbedBuilder,
ActionRowBuilder,
ButtonBuilder,
ButtonStyle,
ChannelSelectMenuBuilder,
ChannelType
} = require('discord.js');

module.exports = {

data: new SlashCommandBuilder()
    .setName('embed')
    .setDescription('SANews Embed Builder'),

async execute(interaction) {

    const embed = new EmbedBuilder()
        .setColor('#D4AF37')
        .setTitle('SANews Embed Builder')
        .setDescription(
            'Gunakan tombol di bawah untuk edit embed.'
        );

    const row1 =
        new ActionRowBuilder()
            .addComponents(

                new ButtonBuilder()
                    .setCustomId('edit_title')
                    .setLabel('Title')
                    .setStyle(ButtonStyle.Primary),

                new ButtonBuilder()
                    .setCustomId('edit_desc')
                    .setLabel('Description')
                    .setStyle(ButtonStyle.Primary),

                new ButtonBuilder()
                    .setCustomId('edit_author')
                    .setLabel('Author')
                    .setStyle(ButtonStyle.Primary),

                new ButtonBuilder()
                    .setCustomId('edit_media')
                    .setLabel('Image/Thumbnail')
                    .setStyle(ButtonStyle.Primary)

            );

    const row2 =
        new ActionRowBuilder()
            .addComponents(

                new ButtonBuilder()
                    .setCustomId('edit_footer')
                    .setLabel('Footer')
                    .setStyle(ButtonStyle.Primary),

                new ButtonBuilder()
                    .setCustomId('edit_field')
                    .setLabel('Field')
                    .setStyle(ButtonStyle.Primary),

                new ButtonBuilder()
                    .setCustomId('edit_timestamp')
                    .setLabel('Date')
                    .setStyle(ButtonStyle.Primary),

                new ButtonBuilder()
                    .setCustomId('set_webhook')
                    .setLabel('Webhook')
                    .setStyle(ButtonStyle.Primary),

                new ButtonBuilder()
                    .setCustomId('send_embed')
                    .setLabel('Send')
                    .setStyle(ButtonStyle.Success)

            );

    const row3 =
        new ActionRowBuilder()
            .addComponents(

                new ChannelSelectMenuBuilder()
                    .setCustomId(
                        'select_channel'
                    )
                    .setPlaceholder(
                        'Select target channel'
                    )
                    .addChannelTypes(
                        ChannelType.GuildText
                    )

            );

    await interaction.reply({
        embeds: [embed],
        components: [
            row1,
            row2,
            row3
        ]
    });

}

};
