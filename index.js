let raceNumber = Math.floor(Math.random() * 1000);
const registeredEarly = true;
const age = 18;

if (registeredEarly && age >= 18) {
  raceNumber += 1000;
}

if (registeredEarly && age >= 18) {
  console.log(`You will race at 9:30 am. Your race number is ${raceNumber}.`);
} else if (!registeredEarly && age >= 18) {
  console.log(`You will race at 11:00 am. Your race number is ${raceNumber}.`);
} else if (age < 18) {
  console.log(`Youth racers will race at 12:30 pm. Your race number is ${raceNumber}.`);
} else {
  console.log('Please see the registration desk.');
}
