const {
SlashCommandBuilder,
EmbedBuilder
} = require('discord.js');

const Groq =
require('groq-sdk');

const groq =
new Groq({
apiKey:
process.env
.GROQ_API_KEY
});

module.exports = {

data: new SlashCommandBuilder()
    .setName('sanai')
    .setDescription(
        'SANews AI Assistant'
    )

    .addStringOption(
        option =>
            option
                .setName(
                    'mode'
                )
                .setDescription(
                    'AI Mode'
                )
                .setRequired(
                    true
                )
                .addChoices(

                    {
                        name:
                            'Generate Headline',
                        value:
                            'headline'
                    },

                    {
                        name:
                            'Fix News',
                        value:
                            'fix'
                    },

                    {
                        name:
                            'Summarize',
                        value:
                            'summary'
                    }

                )
    )

    .addStringOption(
        option =>
            option
                .setName(
                    'text'
                )
                .setDescription(
                    'Input text'
                )
                .setRequired(
                    true
                )
    ),

async execute(interaction) {

    await interaction.deferReply();

    try {

        const mode =
            interaction.options.getString(
                'mode'
            );

        const text =
            interaction.options.getString(
                'text'
            );

        let prompt = '';

        if (
            mode ===
            'headline'
        ) {

            prompt =
                `Buatkan headline berita SANews yang profesional dan menarik dari teks berikut:\n\n${text}`;

        }

        if (
            mode ===
            'fix'
        ) {

            prompt =
                `Rapihkan dan perbaiki penulisan berita berikut agar terlihat profesional seperti newsroom:\n\n${text}`;

        }

        if (
            mode ===
            'summary'
        ) {

            prompt =
                `Ringkas berita berikut menjadi versi singkat broadcast SANews:\n\n${text}`;

        }

        const response =
            await groq.chat.completions.create({

                model:
                    'llama-3.1-8b-instant',

                messages: [

                    {
                        role:
                            'system',

                        content:
                            'Kamu adalah SANews AI Assistant untuk newsroom roleplay profesional.'
                    },

                    {
                        role:
                            'user',

                        content:
                            prompt
                    }

                ]

            });

        const result =
            response.choices[0]
                .message.content;

        const embed =
            new EmbedBuilder()
                .setColor(
                    '#D4AF37'
                )
                .setTitle(
                    '🤖 SAN AI Result'
                )
                .setDescription(
                    result
                )
                .setFooter({
                    text:
                        'SANews Artificial Intelligence'
                })
                .setTimestamp();

        await interaction.editReply({
            embeds: [embed]
        });

    } catch (err) {

        console.log(err);

        await interaction.editReply({
            content:
                'SAN AI sedang error.'
        });

    }

}

};
