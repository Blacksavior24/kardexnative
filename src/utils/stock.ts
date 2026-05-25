export function calcWeightedAverageCost(
  currentStock: number,
  currentAvgCost: number,
  incomingQty: number,
  incomingUnitCost: number,
): number {
  if (incomingQty <= 0) {
    return currentAvgCost;
  }
  const newStock = currentStock + incomingQty;
  if (newStock <= 0) {
    return incomingUnitCost;
  }
  const currentValue = currentStock * currentAvgCost;
  const incomingValue = incomingQty * incomingUnitCost;
  return (currentValue + incomingValue) / newStock;
}

export function isLowStock(
  stockActual: number,
  stockMinimo?: number,
): boolean {
  if (stockMinimo == null || stockMinimo <= 0) {
    return false;
  }
  return stockActual <= stockMinimo;
}

export function roundMoney(value: number): number {
  return Math.round(value * 100) / 100;
}

export function calcLineSubtotal(
  cantidad: number,
  precioUnitario: number,
): number {
  return roundMoney(cantidad * precioUnitario);
}
