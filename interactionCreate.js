const {
    Events,
    ModalBuilder,
    TextInputBuilder,
    TextInputStyle,
    ActionRowBuilder,
    EmbedBuilder
} = require('discord.js');

module.exports = {

    name: Events.InteractionCreate,

    async execute(interaction) {

        const kritikChannel =
            '1503161666785902812';

        const ratingChannel =
            '1503161666785902812';

        // =========================
        // SLASH COMMAND
        // =========================

        if (
            interaction.isChatInputCommand()
        ) {

            const command =
                interaction.client.commands.get(
                    interaction.commandName
                );

            if (!command) return;

            return await command.execute(
                interaction
            );

        }

        // =========================
        // BUTTONS
        // =========================

        if (interaction.isButton()) {

            // KRITIK & SARAN

            if (
                interaction.customId ===
                'kritik_saran'
            ) {

                const modal =
                    new ModalBuilder()
                        .setCustomId(
                            'kritik_modal'
                        )
                        .setTitle(
                            'Kritik & Saran'
                        );

                const title =
                    new TextInputBuilder()
                        .setCustomId(
                            'kritik_title'
                        )
                        .setLabel(
                            'Judul'
                        )
                        .setStyle(
                            TextInputStyle.Short
                        )
                        .setRequired(true);

                const suggestion =
                    new TextInputBuilder()
                        .setCustomId(
                            'kritik_desc'
                        )
                        .setLabel(
                            'Isi Kritik / Saran'
                        )
                        .setStyle(
                            TextInputStyle.Paragraph
                        )
                        .setRequired(true);

                modal.addComponents(

                    new ActionRowBuilder()
                        .addComponents(
                            title
                        ),

                    new ActionRowBuilder()
                        .addComponents(
                            suggestion
                        )

                );

                return interaction.showModal(
                    modal
                );

            }

            // STAFF RATING

            if (
                interaction.customId ===
                'staff_rating'
            ) {

                const modal =
                    new ModalBuilder()
                        .setCustomId(
                            'rating_modal'
                        )
                        .setTitle(
                            'Staff Rating'
                        );

                const staff =
                    new TextInputBuilder()
                        .setCustomId(
                            'staff_name'
                        )
                        .setLabel(
                            'Nama Staff'
                        )
                        .setStyle(
                            TextInputStyle.Short
                        )
                        .setRequired(true);

                const rating =
                    new TextInputBuilder()
                        .setCustomId(
                            'staff_rating_value'
                        )
                        .setLabel(
                            'Rating 1-5'
                        )
                        .setStyle(
                            TextInputStyle.Short
                        )
                        .setRequired(true);

                const review =
                    new TextInputBuilder()
                        .setCustomId(
                            'staff_review'
                        )
                        .setLabel(
                            'Review'
                        )
                        .setStyle(
                            TextInputStyle.Paragraph
                        )
                        .setRequired(true);

                modal.addComponents(

                    new ActionRowBuilder()
                        .addComponents(
                            staff
                        ),

                    new ActionRowBuilder()
                        .addComponents(
                            rating
                        ),

                    new ActionRowBuilder()
                        .addComponents(
                            review
                        )

                );

                return interaction.showModal(
                    modal
                );

            }

        }

        // =========================
        // MODAL SUBMIT
        // =========================

        if (
            interaction.isModalSubmit()
        ) {

            // KRITIK & SARAN

            if (
                interaction.customId ===
                'kritik_modal'
            ) {

                try {

                    const channel =
                        interaction.guild.channels.cache.get(
                            kritikChannel
                        );

                    if (!channel) {

                        return interaction.reply({
                            content:
                                'Channel kritik tidak ditemukan.',
                            ephemeral: true
                        });

                    }

                    const embed =
                        new EmbedBuilder()
                            .setColor(
                                '#D4AF37'
                            )
                            .setTitle(
                                '📩 Kritik & Saran'
                            )
                            .addFields(
                                {
                                    name:
                                        'Pengirim',
                                    value:
                                        `<@${interaction.user.id}>`
                                },
                                {
                                    name:
                                        'Judul',
                                    value:
                                        interaction.fields.getTextInputValue(
                                            'kritik_title'
                                        )
                                },
                                {
                                    name:
                                        'Isi',
                                    value:
                                        interaction.fields.getTextInputValue(
                                            'kritik_desc'
                                        )
                                }
                            )
                            .setTimestamp();

                    await channel.send({
                        embeds: [embed]
                    });

                    return interaction.reply({
                        content:
                            'Kritik & saran berhasil dikirim.',
                        ephemeral: true
                    });

                } catch (err) {

                    console.log(err);

                    return interaction.reply({
                        content:
                            'Terjadi error saat mengirim kritik.',
                        ephemeral: true
                    });

                }

            }

            // STAFF RATING

            if (
                interaction.customId ===
                'rating_modal'
            ) {

                try {

                    const channel =
                        interaction.guild.channels.cache.get(
                            ratingChannel
                        );

                    if (!channel) {

                        return interaction.reply({
                            content:
                                'Channel rating tidak ditemukan.',
                            ephemeral: true
                        });

                    }

                    const embed =
                        new EmbedBuilder()
                            .setColor(
                                '#D4AF37'
                            )
                            .setTitle(
                                '⭐ Staff Rating'
                            )
                            .addFields(
                                {
                                    name:
                                        'Pengirim',
                                    value:
                                        `<@${interaction.user.id}>`
                                },
                                {
                                    name:
                                        'Staff',
                                    value:
                                        interaction.fields.getTextInputValue(
                                            'staff_name'
                                        )
                                },
                                {
                                    name:
                                        'Rating',
                                    value:
                                        interaction.fields.getTextInputValue(
                                            'staff_rating_value'
                                        ) + '/5'
                                },
                                {
                                    name:
                                        'Review',
                                    value:
                                        interaction.fields.getTextInputValue(
                                            'staff_review'
                                        )
                                }
                            )
                            .setTimestamp();

                    await channel.send({
                        embeds: [embed]
                    });

                    return interaction.reply({
                        content:
                            'Rating berhasil dikirim.',
                        ephemeral: true
                    });

                } catch (err) {

                    console.log(err);

                    return interaction.reply({
                        content:
                            'Terjadi error saat mengirim rating.',
                        ephemeral: true
                    });

                }

            }

        }

    }

};