/**
 * Returns a random integer between min and max inclusive
 * @param {number} min min value 
 * @param {number} max max value
 * @returns 
 */
export function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}