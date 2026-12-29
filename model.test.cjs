const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () => assert.equal(calculate(50, 45, 15, 10, 25).balance, 2500000));
test("all tokens assigned", () => assert.equal(calculate(50, 45, 15, 10, 30).balance, 0));
test("over budget is visible", () => assert.equal(calculate(1, 80, 10, 10, 10).balance, -100000));
test("rejects invalid percentages", () => assert.throws(() => calculate(5, -2, 20, 20, 50)));
