// Example of using brazilian-values-v2 in a modern TypeScript/JavaScript project

import {
  formatToBRL,
  formatToCEP,
  formatToCNPJ,
  formatToCNPJAlphanumeric,
  // Formatters
  formatToCPF,
  formatToCPFOrCNPJ,
  formatToDate,
  formatToPhone,
  isCEP,
  isCNPJ,
  isCNPJAlphanumeric,
  // Validators
  isCPF,
  isCPFOrCNPJ,
  isDate,
  isPhone,
  parseToArray,
  parseToDate,
  // Parsers
  parseToNumber,
} from "brazilian-values-v2";

// Formatting examples
console.log("=== FORMATTERS ===");
console.log("CPF:", formatToCPF("12345678900")); // 123.456.789-00
console.log("CNPJ (numeric):", formatToCNPJ("12345678000190")); // 12.345.678/0001-90
console.log("CNPJ (alphanumeric):", formatToCNPJAlphanumeric("AB12CD34EF5602")); // AB.12C.D34/EF56-02
console.log("CPF or CNPJ:", formatToCPFOrCNPJ("AB12CD34EF5602")); // AB.12C.D34/EF56-02 (auto-detect)
console.log("CEP:", formatToCEP("12345678")); // 12345-678
console.log("Money:", formatToBRL(1234.56)); // R$ 1.234,56
console.log("Phone:", formatToPhone("11987654321")); // (11) 98765-4321
console.log("Date:", formatToDate(new Date())); // DD/MM/YYYY

// Validation examples
console.log("\n=== VALIDATORS ===");
console.log("Is valid CPF?", isCPF("123.456.789-00")); // false (invalid checksum)
console.log("Is valid CPF?", isCPF("366.418.768-70")); // true
console.log("Is valid CNPJ (numeric)?", isCNPJ("12.345.678/0001-90")); // false (invalid checksum)
console.log("Is valid CNPJ (numeric)?", isCNPJ("41.142.260/0001-89")); // true
console.log(
  "Is valid CNPJ (alphanumeric)?",
  isCNPJAlphanumeric("AB12CD34EF5602")
); // true
console.log("Is valid CNPJ (any)?", isCNPJ("AB12CD34EF5602")); // true (accepts both)
console.log("Is valid CPF or CNPJ?", isCPFOrCNPJ("AB12CD34EF5602")); // true
console.log("Is valid CEP?", isCEP("12345-678")); // true
console.log("Is valid phone?", isPhone("(11) 98765-4321")); // true
console.log("Is valid date?", isDate("31/12/2025")); // true

// Parsing examples
console.log("\n=== PARSERS ===");
console.log("Parse number:", parseToNumber("1.234,56")); // 1234.56
console.log("Parse date:", parseToDate("31/12/2025")); // Date object
console.log("Parse list:", parseToArray("João, Maria e José")); // ['João', 'Maria', 'José']

// TypeScript type safety
const cpf: string = formatToCPF("12345678900");
const isValid: boolean = isCPF(cpf);
const number: number = parseToNumber("1.234,56");

// New alphanumeric CNPJ features (2026+)
console.log("\n=== ALPHANUMERIC CNPJ (2026+) ===");
const alphanumericCNPJ = "AB12CD34EF5602";
console.log("Raw:", alphanumericCNPJ);
console.log("Formatted:", formatToCNPJAlphanumeric(alphanumericCNPJ));
console.log("Is valid?:", isCNPJAlphanumeric(alphanumericCNPJ));
console.log("Works with isCNPJ?:", isCNPJ(alphanumericCNPJ)); // true
console.log("Works with isCPFOrCNPJ?:", isCPFOrCNPJ(alphanumericCNPJ)); // true

console.log("\n=== TYPE SAFETY ===");
console.log("CPF (string):", typeof cpf === "string");
console.log("isValid (boolean):", typeof isValid === "boolean");
console.log("number (number):", typeof number === "number");
