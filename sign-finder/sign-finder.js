/* ---------------------------
💎 Sign Finder Challenge
------------------------------
Create a Node.js app that determines the astrological and zodiac signs for the user based on their birthday.

Read the instructions in the README.md file in this folder.
---------------------------- */
// import horoscope node module
import horoscope from "horoscope";
import { getSign, getZodiac } from "horoscope";

// birthday input from the command line with `process.argv`
const month = Number(process.argv[2]);
const day = Number(process.argv[3]);
const year = Number(process.argv[4]);


// outputs a friendly message with the result
console.log(`Your astrological sign is ${getSign({ month, day })} and your zodiac sign is ${getZodiac(year)}`);