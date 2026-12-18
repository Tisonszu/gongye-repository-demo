export const UNIT_PRICE = 120;

// 业务规则：订单满 300 元，MAN300 优惠券整单只减 50 元。
// 演示基线故意保留重复抵扣问题，请通过修复分支和 PR 解决。
export function calculateOrder(quantity, coupon = '') {
  if (!Number.isInteger(quantity) || quantity < 0 || quantity > 20) {
    throw new RangeError('票数必须是 0 至 20 的整数');
  }
  const subtotal = UNIT_PRICE * quantity;
  const eligible = coupon.trim().toUpperCase() === 'MAN300' && subtotal >= 300;
  const discount = eligible ? Math.min(subtotal, 50 * quantity) : 0;
  return { quantity, unitPrice: UNIT_PRICE, subtotal, discount, total: subtotal - discount };
}
