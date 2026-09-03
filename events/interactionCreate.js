const { Events, MessageFlags } = require('discord.js');

// events listener
module.exports = {
  // 'name' states which event this file is for
  name: Events.InteractionCreate,
  async execute(interaction) {
    // make sure the interaction is a slash command (MessageComponent interaction)
    if (!interaction.isChatInputCommand()) return;

    // interaction object already has all the necessary data to search
    // for the relevant command

    // Client instance is always available via 'interaction.client'
    // I believe this is important since different bots will have different
    // clients ids (and hence client instances) and you can (technically?) have
    // 1 central server controlling multiple bots (and you would want the corresponding clients)

    // while we have the corresponding client instance right now, it is safer
    // to use the one from the interaction as below
    const command = interaction.client.commands.get(interaction.commandName);

    if (!command) {
      console.error(`No command matching ${interaction.commandName} was found.`);
      return;
    }

    try {
      await command.execute(interaction);
    } catch (error) {
      console.error(error);
      if (interaction.replied || interaction.deferred) {
        await interaction.followUp({
          content: 'There was an error while executing this command!',
          flags: MessageFlags.Ephemeral,
        });
      } else {
        // we need to reply if the interaction wasn't replied
        // since discord mandates that every interaction needs to be replied
        // no matter the outcome (success or fail)
        await interaction.reply({
          content: 'There was an error while executing this command!',
          flags: MessageFlags.Ephemeral,
        });
      }
    }
  },
};
