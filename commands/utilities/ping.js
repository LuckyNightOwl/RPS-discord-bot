import { MessageFlags, SlashCommandBuilder } from 'discord.js';

export default {
  data: new SlashCommandBuilder().setName('ping').setDescription('Replies with Pong!'),
  // module.exports is an object like everything in js,
  // so you can have data or functions inside.
  // if you declared this function above (outside module.exports)
  // then you can just put the function as function_name: function_name
  async execute(interaction) {
    await interaction.reply( {
      content: 'Pong!',
      flags: MessageFlags.Ephemeral,
    });
  },
};

// // module.exports is commonExport Node natively uses
// module.exports = {
//   data: new SlashCommandBuilder().setName('ping').setDescription('Replies with Pong!'),
//   // module.exports is an object like everything in js,
//   // so you can have data or functions inside.
//   // if you declared this function above (outside module.exports)
//   // then you can just put the function as function_name: function_name
//   async execute(interaction) {
//     await interaction.reply('Pong!');
//   },
// };
