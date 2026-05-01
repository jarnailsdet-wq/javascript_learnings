//normal function

const user = ["alex", "bob", "carol"];
for (let i = 0; i < user.length; i++) {
    console.log(`hello ${user[i]}`);
}

//normal array function
user.forEach(name => {
    console.log(`hello ${name}`);
});


//map function
const prices = [100, 200, 300];
const doubledPrices = prices.map(price => price * 2);
console.log(doubledPrices);


// filter method
const numbers = [1, 2, 3, 4, 5];
const evenNumbers = numbers.filter(num => num % 2 === 0);
console.log(evenNumbers);

//reduce method
const sum = numbers.reduce((total, i) => total + i, 0);
console.log(sum);


//async function
function sayhi(){
    return "helloo";
}
console.log(sayhi());

async function sayhiAsync(){
    return "helloo";
}
console.log(sayhiAsync());  
console.log(sayhiAsync().then(result => console.log(result))); // to get the result of the async function wait for the promise to resolve and then log the result
