import { MessageFlags, SlashCommandBuilder } from 'discord.js';

export default {
    data: new SlashCommandBuilder()
    .setName('play')
    .setDescription('Plays a game of rock paper scissors.')
    .addIntegerOption(option =>
        option
        .setName('difficulty')
        .setDescription('Sets the difficulty of the game. 1 for easy, 2 for medium, 3 for hard, 4 for impossible')
        .setRequired(true)
        .setMinValue(1)
        .setMaxValue(3)

    ),
    async execute (interaction) {
        const difficulty = interaction.options.getInteger()
    }
}