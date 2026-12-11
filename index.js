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


//Command list
app.command("/louisa-help", async ({ ack, respond }) => {
  await ack();
  await respond({
    text:
`Available Commands:
/louisa-ping - Check bot latency
/louisa-hello - Greet someone
/louisa-quote - Shows random quote
/louisa-trivia - Shows a random trivia question
/louisa-joke -  Get a random joke
/louisa-pandafact - Shows a random panda fact
/louisa-birdfact - Shows a random bird fact
/louisa-catfact - Shows a random cat fact`

  });
});
//hello command
app.command("/louisa-hello", async ({ ack, respond, command }) =>{
  await ack();

  const who = command.text;
  if(!who) {
    await respond(`Hello <@${command.user_id}>! How are you doing today?`);
  } else {
    await respond(`Hello ${who} <@${command.user_id}>! says hi!`);
  }
});
//quote command
app.command("/louisa-quote", async ({ack, respond })=> {
  await ack();

try{
  const response = await axios.get("https://dummyjson.com/quotes/random");
  await respond( `"${response.data.quote}" - ${response.data.author}`)
 } catch (err) {
  await respond({ text:"Failed to load quote"});
 }
});
//trivia command
app.command("/louisa-trivia", async ({ ack, respond })=> {
  await ack();

  try{
    const response = await axios.get("https://the-trivia-api.com/v2/questions");
    const trivia = response.data[0]
    await respond(`TRIVIA TIME!\n\n*Question:* ${trivia.question.text}\n\n*Think...
      think...\n\n*Answer:* ${trivia.correctAnswer}`);
 } catch (err) {
  await respond({ text:"Failed toload trivia"});
 }
});

//joke command
app.command("/louisa-joke", async ({ack, respond})=> {
  await ack();

  try{
    const response = await axios.get("https://v2.jokeapi.dev/joke/Any?type=twopart&safe-mode");
    await respond(`JOKE TIME!\n\n*${response.data.setup}*\n\n*${response.data.delivery}*`);
  } catch (err) {
    await respond({ text: "Failed to fetch joke."});
  }
})
//cat fact command
app.command("/louisa-catfact", async ({ ack, respond }) => {
  await ack();

  try {
    const response = await axios.get("https://catfact.ninja/fact");
    await respond({ text: `Cat Fact:\n${response.data.fact}` });
  } catch (err) {
    await respond({ text: "Failed to fetch a cat fact." });
  }
});
//panda fact command
app.command("/louisa-pandafact",async({ack, respond})=>{
  await ack();

  try{
    const response = await axios.get("https://some-random-api.com/animal/panda");
    await respond({ text: `Panda Fact:\n${response.data.fact}` });
  } catch (err) {
    await respond({ text:"Failed to fetch pandas facts"});
  }
});
//bird fact command
app.command("/louisa-birdfact",async({ack, respond})=>{
  await ack();

  try{
    const response = await axios.get("https://some-random-api.com/animal/bird");
    await respond({ text:`Bird Fact:\n${response.data.fact}`});
  } catch (err) {
    awaitrespond({ text:"Failed to fetch bird facts"});
  }
});
(async () => {
  await app.start();
  console.log("bot is running!");
})();
