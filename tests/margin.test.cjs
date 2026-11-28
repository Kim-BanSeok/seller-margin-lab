const test = require("node:test");
const assert = require("node:assert/strict");
const { calculateMargin, getTrafficLightStatus } = require("../.margin-test/calc.js");
const { calculateTargetPrice, simulateSales } = require("../.margin-test/calc-extended.js");

const sample = {
  salePrice: 20_000, receivedShipping: 3_000, cost: 18_500, shipOut: 3_500,
  packaging: 0, adCostPerOrder: 0, otherVariable: 0, returnRate: 0, returnShipBack: 0,
  baseFeeRate: .03, linkageFeeRate: .03, shippingFeeRate: .03, taxType: "general", vatRate: 0,
};

test("shipping case produces a loss while platform payout remains positive", () => {
  const r = calculateMargin(sample);
  assert.equal(r.gmv, 23_000);
  assert.equal(r.totalFees, 1290);
  assert.equal(r.netPayout, 21_710);
  assert.equal(r.netProfit, -290);
  assert.equal(r.netMarginRate, -290 / 23_000 * 100);
  assert.equal(getTrafficLightStatus(r.netProfit, r.netMarginRate), "RED");
  assert.equal(r.bep, 20_309);
});

test("lower fees preserve a genuinely profitable order", () => {
  const r = calculateMargin({ ...sample, linkageFeeRate: .01 });
  assert.equal(r.netProfit, 110);
  assert.equal(getTrafficLightStatus(r.netProfit, r.netMarginRate), "YELLOW");
});

test("all operating costs and the existing VAT estimate flow into profit and sales totals", () => {
  const input = { ...sample, packaging: 200, adCostPerOrder: 600, otherVariable: 40, returnRate: 5, returnShipBack: 4000, vatRate: 10 };
  const r = calculateMargin(input);
  assert.equal(r.totalCosts, 23_040);
  assert.equal(r.expectedReturnCost, 200);
  assert.ok(Math.abs(r.vat - 1500 / 11) < 1e-8);
  assert.ok(Math.abs(r.netProfit - (-1330 - 1500 / 11)) < 1e-8);
  const sales = simulateSales(input, 12);
  assert.equal(sales.totalRevenue, 276_000);
  assert.equal(sales.netProfit, 12 * r.netProfit);
});

test("break-even and 15% thresholds agree with the calculator at the adjacent won", () => {
  for (const input of [sample, { ...sample, vatRate: 10 }, { ...sample, receivedShipping: 12_000, vatRate: 10 }]) {
    const p = calculateMargin(input).bep;
    assert.ok(p > 0);
    assert.ok(calculateMargin({ ...input, salePrice: p }).netProfit >= 0);
    assert.ok(calculateMargin({ ...input, salePrice: p - 1 }).netProfit < 0);
    const target = calculateTargetPrice(input, 15);
    assert.ok(target > 0);
    assert.ok(calculateMargin({ ...input, salePrice: target }).netMarginRate >= 15);
    assert.ok(calculateMargin({ ...input, salePrice: target - 1 }).netMarginRate < 15);
  }
});

test("zero and unreachable prices remain distinct", () => {
  assert.equal(calculateMargin({ ...sample, baseFeeRate: 1 }).bep, null);
  assert.equal(calculateMargin({ ...sample, receivedShipping: 25_000 }).bep, 0);
  assert.equal(calculateMargin({ ...sample, salePrice: 0, receivedShipping: 0 }).netMarginRate, 0);
  assert.equal(calculateTargetPrice(sample, 100), null);
});
