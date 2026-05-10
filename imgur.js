const {
SlashCommandBuilder
} = require('discord.js');

const axios = require('axios');
const FormData = require('form-data');

module.exports = {

data: new SlashCommandBuilder()
    .setName('imgur')
    .setDescription('Upload image to ImageBB')
    .addAttachmentOption(option =>
        option
            .setName('image')
            .setDescription('Upload image')
            .setRequired(true)
    ),

async execute(interaction) {

    await interaction.deferReply({
        ephemeral: true
    });

    const attachment =
        interaction.options.getAttachment('image');

    try {

        const form = new FormData();

        form.append('image', attachment.url);

        const response = await axios.post(
            `https://api.imgbb.com/1/upload?key=${process.env.IMGBB_API_KEY}`,
            form,
            {
                headers: form.getHeaders()
            }
        );

        const imageUrl =
            response.data.data.url;

        await interaction.editReply({
            content:
                'Image Link:\n' + imageUrl
        });

    } catch (error) {

        console.log(error.response?.data || error);

        await interaction.editReply({
            content: 'Gagal upload image.'
        });

    }

}

};
