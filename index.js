require("dotenv").config();

const { App } = require("@slack/bolt");

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true
});

app.command("/louisa-ping", async ({ command, ack, respond }) => {
  const start = Date.now();
  await ack();
  const latency = Date.now() - start;
  await respond({ text: `Pong!\nLatency: ${latency}ms` });
});

(async () => {
  await app.start();
  console.log("bot is running!");
})();

app.command("/louisa-help", async ({ ack, respond }) => {
  await ack();
  await respond({
    text:
`Available Commands:
/louisa-ping - Check bot latency
/louisa-animalsfact - Shows a random animal fact`
  });
});

app.command("/louisa-animalsfact",async({ack, respond})=>{
  await ack();

  try{
    const response = await axios.get("")
    await respond({ text: 'animalsfact:\n${response.data.fact}' });
  } catch (err) {
    await respond({ text:"Failed to fetch animals facts"});
  }
});

