// fs is node's native file system module
const fs = require('node:fs');
// path is node's native path module
const path = require('node:path');

// Require the necessary discord.js classes
const { Client, Collection, Events, GatewayIntentBits, MessageFlags } = require('discord.js');
const { token } = require('./config.json');

// Create a new client instance
const client = new Client({ intents: [GatewayIntentBits.Guilds] });

// When the client is ready, run this code (only once).
// The distinction between `client: Client<boolean>` and `readyClient: Client<true>` is important for TypeScript developers.
// It makes some properties non-nullable.
client.once(Events.ClientReady, (readyClient) => {
	console.log(`Ready! Logged in as ${readyClient.user.tag}`);
});

// set a new property called command and have it as a Collection
// Collection is discord.js's extension on JS's native Map class and includes
// more extensive and useful functionality.

client.commands = new Collection();

// foldersPath = ~/~/pwd/commands where '~' means arbitrary number of 
// previous folders and pwd means present working directory
const foldersPath = path.join(__dirname, 'commands');
// fs.readdirSync(path) reads the path to the directory given
// and returns an array of all the folder names (or file names) it contains
const commandFolders = fs.readdirSync(foldersPath);

for (const folder of commandFolders) {
  const commandsPath = path.join(foldersPath, folder);
  // same with above but the filter will filter only files that ends with '.js'
  // and not put any other files in the array
  const commandFiles = fs.readdirSync(commandsPath).filter((file) => file.endsWith('.js');
  for (const file of commandFiles) {
    const filePath = path.join(commandsPath, file);
    // since we got to our command file, require gives us the things inside
    // module.exports (or more specifically, gives us module.exports as a whole)
    const command = require(filePath);
    // Set a new item in the Collection with the key as the command name
    // and the value as the exported module
    if ('data' in command && 'execute' in command) {
      client.commands.set(command.data.name, command);
    } else {
      console.log(`[WARNING] The command at ${filePath} is missing a required "data" or "execute" property.`);
    }
  }
  )
}

// Log in to Discord with your client's token
client.login(token);

// event listener
client.on(Events.InteractionCreate, (interaction) => {
  // make sure the interaction is a slash command (MessageComponent interaction)
  if (!interaction.isChatInputCommand()) return;
  console.log(interaction);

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
        content: 'There was an error while executing this command',
        flags: MessageFlags.Ephemeral,
      })
    }
  }
})
