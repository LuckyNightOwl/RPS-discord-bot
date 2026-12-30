// fs is node's native file system module
import fs from 'node:fs';
// path is node's native path module
import path from 'node:path';

// Require the necessary discord.js classes
import { Client, Collection, Events, GatewayIntentBits, MessageFlags } from 'discord.js';
import config from './config.json' with { type: 'json' };
const { token } = config;

// Create a new client instance
const client = new Client({ intents: [GatewayIntentBits.Guilds] });

// set a new property called command and have it as a Collection
// Collection is discord.js's extension on JS's native Map class and includes
// more extensive and useful functionality.

client.commands = new Collection();

// foldersPath = ~/~/pwd/commands where '~' means arbitrary number of 
// previous folders and pwd means present working directory
const foldersPath = path.join(import.meta.dirname, 'commands');
// fs.readdirSync(path) reads the path to the directory given
// and returns an array of all the folder names (or file names) it contains
const commandFolders = fs.readdirSync(foldersPath);

for (const folder of commandFolders) {
  const commandsPath = path.join(foldersPath, folder);
  // same with above but the filter will filter only files that ends with '.js'
  // and not put any other files in the array
  const commandFiles = fs.readdirSync(commandsPath).filter((file) => file.endsWith('.js'));
  for (const file of commandFiles) {
    const filePath = path.join(commandsPath, file);
    // since we got to our command file, require gives us the things inside
    // module.exports (or more specifically, gives us module.exports as a whole)
    const commandModule = await import(filePath);
    const command = commandModule.default;
    // Set a new item in the Collection with the key as the command name
    // and the value as the exported module
    if (command && 'data' in command && 'execute' in command) {
      client.commands.set(command.data.name, command);
    } else {
      console.log(`[WARNING] The command at ${filePath} is missing a required "data" or "execute" property.`);
    }
  }
}

const eventsPath = path.join(import.meta.dirname, 'events');
const eventFiles = fs.readdirSync(eventsPath).filter((file) => file.endsWith('.js'));

for (const file of eventFiles) {
  const filePath = path.join(eventsPath, file);

  const eventModule = await import(filePath);
  const event = eventModule.default;
  if (event.once) {
    client.once(event.name, (...args) => event.execute(...args));
  } else {
    client.on(event.name, (...args) => event.execute(...args));
  }
}

// Log in to Discord with your client's token
client.login(token);

