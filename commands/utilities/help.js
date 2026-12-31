import { MessageFlags, SlashCommandBuilder } from 'discord.js';
import getAllCommands from '../../utils/get-all-commands.js';

export default {
  data: new SlashCommandBuilder().setName('help').setDescription('Returns the list of commands.'),
  async execute(interaction) {
    // get all the commands data (name and description at the time of writing)
    const commands = await getAllCommands();
    let commandInfo = '';

    // write out the huge string
    for (const command of commands) {
      commandInfo += command.name + ': ' + command.description + '\n';
    }

    await interaction.reply({
      content: commandInfo,
      flags: MessageFlags.Ephemeral,
    });
  },
};
