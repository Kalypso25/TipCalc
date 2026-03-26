// TIP CALC //
let mealCost = parseFloat(prompt("Enter meal cost: ")); //user enters meal cost

let tipPercentage = parseFloat(prompt("Enter tip percentage: ")); //tip percentage

let tipAmount = tipPercentage / 100 * mealCost; //converts tip to decimal
tipAmount = Number(tipAmount.toFixed(2));
let total = mealCost + tipAmount; //gets total
let totalCost = Number(total.toFixed(2)); //truncates total by 2 decimal places 

let message = `Your meal cost is: $${mealCost}\nThe tip percentage you've selected is: ${tipPercentage}%\n
The tip amount is: ${tipAmount}\nThe total cost is: ${totalCost}`; //user display

alert(message); // Message invocation 

alert("\u2605 Tip calculated! \u2605 \nLike what you see?\u263A\nThere's more on my Github: github.com/Kalypso25 \u2665");