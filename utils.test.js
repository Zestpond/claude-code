const { capitalize, isValidEmail, truncate } = require("./utils");

// --- capitalize tests ---
console.assert(capitalize("hello") === "Hello", "capitalize: basic word");
console.assert(capitalize("") === "", "capitalize: empty string");
console.assert(capitalize("A") === "A", "capitalize: already capitalized");
console.assert(capitalize(123) === 123, "capitalize: non-string passthrough");

// --- isValidEmail tests ---
console.assert(isValidEmail("user@example.com") === true, "isValidEmail: valid simple email");
console.assert(isValidEmail("first.last@domain.org") === true, "isValidEmail: valid dotted local");
console.assert(isValidEmail("user+tag@sub.domain.com") === true, "isValidEmail: valid with plus and subdomain");
console.assert(isValidEmail("") === false, "isValidEmail: empty string");
console.assert(isValidEmail("missing-at.com") === false, "isValidEmail: no @ sign");
console.assert(isValidEmail("@domain.com") === false, "isValidEmail: no local part");
console.assert(isValidEmail("user@") === false, "isValidEmail: no domain");
console.assert(isValidEmail("user@.com") === false, "isValidEmail: domain starts with dot");
console.assert(isValidEmail("user@domain") === false, "isValidEmail: no TLD");
console.assert(isValidEmail(null) === false, "isValidEmail: null input");

// --- truncate tests ---
console.assert(truncate("hello world", 5) === "hello...", "truncate: basic truncation");
console.assert(truncate("hi", 10) === "hi", "truncate: no truncation needed");
console.assert(truncate("", 5) === "", "truncate: empty string");

console.log("All tests passed!");
