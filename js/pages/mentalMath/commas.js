// Thousands commas in every number of a line: "1524 + 300" is "1,524 + 300".
export const commas = s => s.replace(/(?<![\d,.])\d{4,}/g, n => Number(n).toLocaleString('en-US'));
