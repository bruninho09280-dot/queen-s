const { Client, GatewayIntentBits } = require('discord.js');
const { joinVoiceChannel } = require('@discordjs/voice');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildVoiceStates
  ]
});

client.on('messageCreate', msg => {
  if (msg.content === '!join') {
    const canal = msg.member.voice.channel;
    if (!canal) return msg.reply('Entra na call!');

    joinVoiceChannel({
      channelId: canal.id,
      guildId: canal.guild.id,
      adapterCreator: canal.guild.voiceAdapterCreator,
    });

    msg.reply('Entrei 😈');
  }
});

client.login(process.env.TOKEN);
