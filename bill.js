//JavaScript დავალება — მეგობრები რესტორნის ანგარიშს ინაწილებენ.

const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);

const leftover = bill % friends;
const share = (bill - leftover) / friends;

const isEven = friends % 2 === 0;

console.log("სრული ანგარიში:", bill);
console.log("მეგობრების რაოდენობა:", friends);
console.log("თითოეულის მთელი წილი:", share);
console.log("ნაშთი:", leftover);
console.log("მეგობრების რაოდენობა ლუწია:", isEven);

const canPay = wallet >= share && bill > 0;
console.log("საფულეში საკმარისი თანხაა და ანგარიში 0-ზე მეტია:", canPay);

console.log("ანგარიში 87-ის ტოლია:", bill === 87);

const invalidNumber = Number("ten");
console.log('Number("ten"):', invalidNumber);
