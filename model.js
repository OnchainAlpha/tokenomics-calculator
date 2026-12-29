function calculate(millions, ...shares) {
  if (
    !Number.isInteger(millions) ||
    millions < 1 ||
    millions > 250 ||
    shares.length !== 4 ||
    !shares.every((n) => Number.isInteger(n) && n >= 0 && n <= 100)
  )
    throw new RangeError("Check supply and percentages");
  const supply = millions * 1e6;
  const amounts = shares.map((p) => (supply * p) / 100);
  const percent = shares.reduce((a, b) => a + b, 0);
  return { supply, percent, amounts, balance: supply - amounts.reduce((a, b) => a + b, 0) };
}
if (typeof module !== "undefined") module.exports = { calculate };
