const axios = require("axios")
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
/louisa-hello
/louisa-pandafact - Shows a random panda fact
/louisa-birdfact - Shows a random bird fact
/louisa-catfact - Shows a random cat fact`
  });
});

app.command("/louisa-hello", async ({ ack, respond, command }) =>{
  await ack();

  const who = command.text;
  if(!who) {
    await respond(`Hello <@${command.user_id}>! How are you doing today?`);
  } else {
    await respond(`Hello ${who} <@${command.user_id}>! says hi!`);
  }
});

app.command("/louisa-catfact", async ({ ack, respond }) => {
  await ack();

  try {
    const response = await axios.get("https://catfact.ninja/fact");
    await respond({ text: `Cat Fact:\n${response.data.fact}` });
  } catch (err) {
    await respond({ text: "Failed to fetch a cat fact." });
  }
});

app.command("/louisa-pandafact",async({ack, respond})=>{
  await ack();

  try{
    const response = await axios.get("https://some-api.com/animal/panda");
    await respond({ text: `Panda Fact:\n${response.data.fact}` });
  } catch (err) {
    await respond({ text:"Failed to fetch pandas facts"});
  }
});

app.command("/louisa-birdfact",async({ack, respond})=>{
  await ack();

  try{
    const response = await axios.get("https://some-api.com/animal/bird");
    await respond({ text:`Bird Fact:\n${response.data.fact}`});
  } catch (err) {
    awaitrespond({ text:"Failed to fetch bird facts"});
  }
});

