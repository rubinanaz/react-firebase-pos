export function getSubtotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function getTaxAmount(subtotal, taxRate) {
  return subtotal * (taxRate / 100);
}

export function getTotal(subtotal, taxRate) {
  const tax = getTaxAmount(subtotal, taxRate);
  return subtotal + tax;
}

export function getChange(cashReceived, total) {
  return cashReceived - total;
}
