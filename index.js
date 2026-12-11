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
/louisa-catfact - Shows a random cat fact
/louisa-weather - Show weather of locationinput
Note-When using the "/louisa-weather" commandput your city in in a plain text.Do not add any quotes.`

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

//weather command
app.command("/louisa-weather", async ({ack, respond, command}) => {
  await ack();

  try{
    const city = command.text || "Burlington";
    const geo = await axios.get("https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(city) + "&count=1&language=en&format=json");

    if(!geo.data.results || geo.data.results.length === 0) {
      await respond("Sorry I cant find your '" + city + "'. Try another city!");
      return;
    }
    const place = geo.data.results[0];
    const lat = place.latitude;
    const lon = place.longitude;
    const realName = place.name + ", " + place.country;

    const response = await axios.get("https://api.open-meteo.com/v1/forecast?latitude=" + lat + "&longitude=" + lon + "&current=temperature_2m,relative_humidity_2m,wind_speed_10m");
    const current = response.data.current;
    const temp = current.temperature_2m;
    const humidity = current.relative_humidity_2m;
    const wind = current.wind_speed_10m;

    let condition ="Cloudy";
    if(current.weather_code === 0) condition = "Clear Sky";
    if(current.weather_code === 1) condition ="Mostly Clear;"
    if(current.weather_code === 2) condition = "Partly Cloudy";
    if(current.weather_code === 3) condition = "Overcast";
    if(current.weather_code >= 51 && current.weather_code <= 67) condition ="Rainy";
    if(current.weather_code >= 71 && current.weather_code <= 77) condition = "Thunderstorm";

    await respond("Weather for "+ realName.toUpperCase() + "\n\nCondition:" + condition + "\nTemperature:" + temp +"C\nHumidity:" + humidity + "%\nWind:" + wind + "km/h" );
  } catch (err) {
    await respond ("Weather is down try again");
  }
});

(async () => {
  await app.start();
  console.log("bot is running!");
})();
