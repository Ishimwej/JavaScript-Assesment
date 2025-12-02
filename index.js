// =====================================================
// DAY 2 ASSIGNMENT – STRING MANIPULATION EXERCISES
// =====================================================

// ---------------------------------------------
// 1. STRING CONCATENATION CHALLENGE
// ---------------------------------------------
const dealerName = "Karibu Suppliers Ltd";
const location = "kayaka II refugee settlement";
const product = "Tourism& Hospitality Supplies";
// Using + operator
const message = "Dealer: " + dealerName + " | Location: " + location + " | Product: " + product;
console.log("Exercise 1 Output:");
console.log(message);
console.log("--------------------------------------------------");
// ---------------------------------------------
// 2. TEMPLATE LITERAL PRACTICE
// ---------------------------------------------
const message2 = `Dealer: ${dealerName} | Location: ${location} | Product: ${product}`;
console.log("Exercise 2 Output:");
console.log(message2);
console.log("--------------------------------------------------");
// ---------------------------------------------
// 3. TYPE CHECKING AND CONVERSION
// ---------------------------------------------
const price = "10000";  // string
const quantity = 50; // number

// Type checking

console.log("Exercise 3 Output:");
console.log("Type of price:", typeof price);        // string
console.log("Type of quantity:", typeof quantity);  // number

// Conversions
const priceNumber = Number(price);    // Convert string to number
const qtyString = String(quantity);   // Convert number to string
const truthValue = Boolean("Welcome");  // true (non-empty string)

console.log("Converted price to number:", priceNumber);
console.log("Converted quantity to string:", qtyString);
console.log("Boolean truth value:", truthValue);
console.log("--------------------------------------------------");

// ---------------------------------------------
// 4. STRING METHOD CHALLENGE
// ---------------------------------------------
let rawProduct = "  Quality food in Bukere, kyaka II Refugee Settlement  ";

// Using multiple string methods
const cleaned = rawProduct.trim();
const upper = cleaned.toUpperCase();
const lower = cleaned.toLowerCase();
const hasKabale = cleaned.includes("Bukere");
const replaced = cleaned.replace("Bukere", "Kyaka II R/S");
const words = cleaned.split(" ");

console.log("Exercise 4 Output:");
console.log("Trimmed:", cleaned);
console.log("Uppercase:", upper);
console.log("Lowercase:", lower);
console.log("Includes 'Bukere'? →", hasBukere);
console.log("Replaced Bukere → Kyaka II:", replaced);
console.log("Split into words:", words);
console.log("--------------------------------------------------");



// ---------------------------------------------
// 5. KGL DATA FORMATTING TASK
// ---------------------------------------------

let dealerNameRaw = "   Karibu Suppliers ltd ";
let productCodeRaw = " prd-2024-restaurant-supplies ";
let recordRaw = "50 plates supplied by Karibu Suppliers ltd in Kayaka II Refugee settlement";

// Clean and format dealer name
const dealerNameClean = dealerNameRaw.trim().toUpperCase();

// Clean and format product code
const productCodeClean = productCodeRaw.trim().toUpperCase().replace("-", "_");

// Validate data
const nameIsValid = dealerNameClean.length > 0;
const codeIsValid = productCodeClean.includes("PRD");

// Process procurement record
const recordWords = recordRaw.split("");

// Final formatted summary
const formattedRecord = `
=== KGL FORMATTED DATA ===
DEALER: ${dealerNameClean}
PRODUCT CODE: ${productCodeClean}
VALID NAME: ${nameIsValid}
VALID PRODUCT CODE: ${codeIsValid}
RECORD WORDS: ${recordWords}
`;

console.log("Exercise 5 Output:");
console.log(formattedRecord);
console.log("--------------------------------------------------");