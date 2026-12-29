const name = "Sam";       // immutable reference
let count = 0;            // reassignable
// var — avoid in modern code (function-scoped, hoisting surprises)   


// Declaration
function add(a, b) {
  return a + b;
}

// Arrow function (concise, no own `this`)
const multiply = (a, b) => a * b;

// Higher-order: functions as arguments
const apply = (fn, x, y) => fn(x, y);
console.log(apply(add, 3, 4));   // 7   




const prices = [10, 20, 30];

const withTax  = prices.map(p => p * 1.1);          // [11, 22, 33]
const expensive = prices.filter(p => p > 15);       // [20, 30]
const total   = prices.reduce((sum, p) => sum + p, 0); // 60   





const user = { name: "Alice", age: 28, role: "admin" };

// Destructuring with default
const { name, role = "user" } = user;
console.log(name);  // "Alice"

// Optional chaining + nullish coalescing
const city = user.address?.city ?? "Unknown";   