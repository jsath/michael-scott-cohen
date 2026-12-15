import test from "node:test";
import assert from "node:assert/strict";
import { pricePickup } from "../src/lib/pickup.ts";

test("fee is charged on actual refunds and includes expenses in hourly earnings", () => {
  assert.deepEqual(pricePickup(1800, 20, 60, 6), { fee: 360, retained: 1440, balance: 300, perHour: 50 });
  assert.equal(pricePickup(5000, 20, 0, 1).retained, 4000);
  assert.equal(pricePickup(1500, 20, 60, 6).perHour, 40);
  assert.equal(pricePickup(0, 20, 60, 6).perHour, -10);
  assert.equal(pricePickup(200, 20, 60, 6).balance, -20);
  assert.equal(pricePickup(300, 20, 60, 6).balance, 0);
  assert.equal(pricePickup(45.23, 20, 0, 1).fee, 9.05);
});
test("missing, out-of-range and non-finite inputs never yield apparent earnings", () => {
  for (const values of [[NaN,20,0,6],[100,101,0,2],[100,20,-5,2],[100,20,10,0],[100,-1,0,1],[Infinity,20,60,1]]) {
    assert.equal(pricePickup(...values), null);
  }
});
