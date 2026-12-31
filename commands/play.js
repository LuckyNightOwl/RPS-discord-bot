import { MessageFlags, SlashCommandBuilder } from 'discord.js';
import { getRandomInt } from '../utils/random';

export default {
    data: new SlashCommandBuilder()
    .setName('play')
    .setDescription('Plays a game of rock paper scissors.')
    .addIntegerOption((option) =>
        option
        .setName('difficulty')
        .setDescription('Sets the difficulty of the game.')
        .addChoices(
            { name: 'Impossible', value: 1},
        ))
    .addIntegerOption((option) =>
        option
            .setName('choice')
            .setDescription('The choice for the game. Rock, paper, or scissors.')
            .setRequired(true)
            .addChoices(
                { name: 'Rock', value: 1 },
                { name: 'Paper', value: 2 },
                { name: 'Scissors', value: 3 }
            )),

    async execute (interaction) {
        const difficulty = interaction.options.getInteger('difficulty') ?? 0; // 1 if impossible, 0 otherwise
        const choice = interaction.options.getInteger('choice');

        switch (difficulty) {
            case 0:
                const botChoice = getRandomInt(1, 3);
                const result = validate(choice, botChoice);
                await interaction.reply({
                    content: '',
                    flags: MessageFlags.Ephemeral
                })
                break;
            case 1:

                break;
        }
    },
}

function validate(playerInput, botInput) {
    if (playerInput === botInput) {
        return "tie";
    }

    const compare = botInput - playerInput;

    // if bot input is only 1 more than the player, based on our choices (as listed above),
    // the bot wins
    // the only way the bot wins another way is if bot is rock and player is scissors in which case,
    // bot - player would be -2
    if (compare === 1 || compare === -2) {
        return "bot wins";
    } 

    // every other choice would be player's win (since there's only 2 left same as above argument)
    return "player wins";
}

function returnChoice(int) {
    if (int === 1) return 'Rock'
    if (int === 2) return 'Paper'
    if (int === 3) return 'Scissors'
}