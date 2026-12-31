import fs from 'node:fs';
import path from 'node:path';

/**
 * Get all existing and working commands. Working is defined as properly described data and an execute function
 * @returns A list of existing commands name and description in JSON format
 */
export default async function getAllCommands() {
  const commands = [];
  // Grab all the command folders from the commands directory I created earlier
  const parentFolder = path.dirname(import.meta.dirname); // should be ../ (which is .../discordBot)
  const foldersPath = path.join(parentFolder, 'commands');
  const commandFolders = fs.readdirSync(foldersPath);

  for (const folder of commandFolders) {
    // Grab all the command files from the commands directory
    const commandsPath = path.join(foldersPath, folder);
    const commandFiles = fs.readdirSync(commandsPath).filter((file) => file.endsWith('.js'));
    // Grab the SlashCommandBuilder#toJSON() output of each command's data for deployment
    for (const file of commandFiles) {
      const filePath = path.join(commandsPath, file);
      const commandModule = await import(filePath);
      const command = commandModule.default;
      if (command && 'data' in command && 'execute' in command) {
        commands.push(command.data.toJSON());
      } else {
        // log the error
        console.log(`[WARNING] The command at ${filePath} is missing a required "data" or "execute" property.`);
      }
    }
  }

  return commands;
}

