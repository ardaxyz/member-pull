import { addMember } from "./function/addMember";
const config = require("./settings.json");
const number = 0;

config.Users.map((row) => {
  addMember(row.guildId, row.userId, config.BotToken, row.access_token);
  number + 1;
});

if (number < 0) {
  console.log(`Es wurden ${number} Users zu der Guild hinzugefügt!`);
} else {
  console.log(`Es wurden keine Users zu der Guild hinzugefügt!`);
}
