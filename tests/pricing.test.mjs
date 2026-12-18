import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateOrder } from '../src/pricing.mjs';

test('无优惠券时按票价计算', () => assert.equal(calculateOrder(3).total, 360));
test('未达到满减门槛不能抵扣', () => assert.equal(calculateOrder(2, 'MAN300').total, 240));
test('零张票不产生抵扣', () => assert.equal(calculateOrder(0, 'MAN300').discount, 0));
test('非法票数被拒绝', () => { for (const q of [-1, 1.5, 21, NaN]) assert.throws(() => calculateOrder(q)); });
test('订单满 300 只减 50：3 张票应付 310（基线预期失败）', () => {
  assert.equal(calculateOrder(3, 'MAN300').discount, 50);
  assert.equal(calculateOrder(3, 'MAN300').total, 310);
});
