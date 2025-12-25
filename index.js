require("dotenv").config();

const {
  Client,
  GatewayIntentBits,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  Events
} = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

const TOKEN = process.env.TOKEN;
const ROLE_ID = process.env.ROLE_ID;
const CHANNEL_ID = process.env.CHANNEL_ID;

client.once(Events.ClientReady, async () => {
  console.log(`✅ Logged in as ${client.user.tag}`);

  const channel = await client.channels.fetch(CHANNEL_ID);

  const embed = new EmbedBuilder()
    .setTitle("🔐 אימות לשרת")
    .setDescription("לחץ על הכפתור למטה כדי לקבל גישה מלאה לשרת")
    .setColor(0x2ecc71);

  const button = new ButtonBuilder()
    .setCustomId("verify_button")
    .setLabel("אימות")
    .setEmoji("✅")
    .setStyle(ButtonStyle.Success);

  const row = new ActionRowBuilder().addComponents(button);

  await channel.send({
    embeds: [embed],
    components: [row]
  });
});

client.on(Events.InteractionCreate, async interaction => {
  if (!interaction.isButton()) return;

  if (interaction.customId === "verify_button") {
    const role = interaction.guild.roles.cache.get(ROLE_ID);
    if (!role) {
      return interaction.reply({ content: "❌ רול לא נמצא", ephemeral: true });
    }

    if (interaction.member.roles.cache.has(ROLE_ID)) {
      return interaction.reply({ content: "⚠️ אתה כבר מאומת", ephemeral: true });
    }

    await interaction.member.roles.add(role);
    await interaction.reply({ content: "✅ אומתת בהצלחה!", ephemeral: true });
  }
});

client.login(TOKEN);
