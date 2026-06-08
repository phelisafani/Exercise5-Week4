//TODO: Create a multiline string using template literals
const name = "Phelisa";
const course = "Front-End Web Development";

const introMessage = `Hello ${name},
Welcome to the ${course} module.
Template literals make multiline strings easy
without using \n or string concatenation.`;

console.log("1. Multiline String:");
console.log(introMessage);
console.log("-------------------");

//TODO: Create a function that uses template literals for HTML generation
function createCard(user) {
  return `
    <div class="card">
      <h2>${user.name}</h2>
      <p>Role: ${user.role}</p>
      <p>Email: ${user.email}</p>
    </div>
  `;
}

const userData = { name: "Phelisa Fani", role: "Student", email: "phelisa@gmail.com" };
console.log("2. HTML Generation with Template Literals:");
console.log(createCard(userData));
console.log("-------------------");

//TODO: Convert regular functions to arrow functions
// Regular function version:
// function add(a, b) { return a + b; }

// Arrow function version
const add = (a, b) => a + b;

const multiply = (x, y) => {
  const result = x * y;
  return result;
};

console.log("3. Arrow Functions:");
console.log(`5 + 3 = ${add(5, 3)}`);
console.log(`4 * 7 = ${multiply(4, 7)}`);
console.log("-------------------");

//TODO: Use arrow functions with array methods
const scores = [85, 92, 78, 90, 88];

// Filter scores >= 80
const passedScores = scores.filter(score => score >= 80);

// Map scores to pass/fail status
const results = scores.map(score => 
  score >= 80 ? `${score}: Pass` : `${score}: Fail`
);

// Reduce to get total
const totalScore = scores.reduce((sum, score) => sum + score, 0);
const average = totalScore / scores.length;

console.log("4. Arrow Functions with Array Methods:");
console.log("Original scores:", scores);
console.log("Passed scores:", passedScores);
console.log("Results:", results);
console.log(`Average score: ${average}`);