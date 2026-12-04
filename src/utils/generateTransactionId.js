export function generateTransactionId() {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substr(2, 8);
  return `TXN-${timestamp}-${random}`;
}
