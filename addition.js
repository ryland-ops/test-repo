/**
 * Add two numbers.
 * @param {number} a - The first number.
 * @param {number} b - The number to add.
 * @returns {number} The sum of the numbers.
 * @see subtraction - the inverse of this function.
 */
function addition(a, b){
  return a + b;
}

/**
 * Subtract one number from another.
 * @param {number} a - The number to subtract from.
 * @param {number} b - The number to subtract.
 * @returns {number} The difference of the numbers.
 * @see addition - the inverse of this function.
 */
function subtraction(a, b){
  return a - b;
}

module.exports = { addition, subtraction };
