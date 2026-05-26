import type { Product } from '../types/product';
import type { Purchase } from '../types/purchase';
import type { Sale } from '../types/sale';
import type { KardexMovement } from '../types/kardex';
import { generateId } from '../utils/format';
import { setUserCollectionById } from './tenant';
import { calcWeightedAverageCost, roundMoney } from '../utils/stock';
import dayjs from 'dayjs';

export async function seedUserData(userId: string): Promise<void> {
  const now = dayjs();
  const p1Id = generateId();
  const p2Id = generateId();
  const p3Id = generateId();

  const products: Product[] = [
    {
      id: p1Id,
      codigo: 'ARZ-001',
      nombre: 'Arroz costeño 1kg',
      unidadCodigo: 'KGM',
      unidadNombre: 'Kilogramo',
      stockActual: 0,
      costoPromedio: 0,
      precioVenta: 4.5,
      stockMinimo: 10,
      activo: true,
      createdAt: now.subtract(30, 'day').toISOString(),
      updatedAt: now.toISOString(),
    },
    {
      id: p2Id,
      codigo: 'ACE-001',
      nombre: 'Aceite vegetal 1L',
      unidadCodigo: 'LTR',
      unidadNombre: 'Litro',
      stockActual: 0,
      costoPromedio: 0,
      precioVenta: 12,
      stockMinimo: 5,
      activo: true,
      createdAt: now.subtract(30, 'day').toISOString(),
      updatedAt: now.toISOString(),
    },
    {
      id: p3Id,
      codigo: 'GAL-001',
      nombre: 'Galletas surtidas',
      unidadCodigo: 'PK',
      unidadNombre: 'Paquete',
      stockActual: 0,
      costoPromedio: 0,
      precioVenta: 3.2,
      stockMinimo: 20,
      activo: true,
      createdAt: now.subtract(30, 'day').toISOString(),
      updatedAt: now.toISOString(),
    },
  ];

  const purchases: Purchase[] = [];
  const sales: Sale[] = [];
  const movements: KardexMovement[] = [];

  const purchaseData = [
    {
      fecha: now.subtract(20, 'day'),
      proveedor: 'Distribuidora Lima',
      lines: [
        {
          productId: p1Id,
          nombre: 'Arroz costeño 1kg',
          unidad: 'KGM' as const,
          unidadNombre: 'Kilogramo',
          qty: 50,
          cost: 3.2,
        },
        {
          productId: p2Id,
          nombre: 'Aceite vegetal 1L',
          unidad: 'LTR' as const,
          unidadNombre: 'Litro',
          qty: 30,
          cost: 9.5,
        },
      ],
    },
    {
      fecha: now.subtract(10, 'day'),
      proveedor: 'Mayorista Norte',
      lines: [
        {
          productId: p3Id,
          nombre: 'Galletas surtidas',
          unidad: 'PK' as const,
          unidadNombre: 'Paquete',
          qty: 100,
          cost: 2.1,
        },
        {
          productId: p1Id,
          nombre: 'Arroz costeño 1kg',
          unidad: 'KGM' as const,
          unidadNombre: 'Kilogramo',
          qty: 30,
          cost: 3.3,
        },
      ],
    },
  ];

  for (const pd of purchaseData) {
    const purchaseId = generateId();
    const lineas = pd.lines.map(l => ({
      productId: l.productId,
      productNombre: l.nombre,
      unidadCodigo: l.unidad,
      unidadNombre: l.unidadNombre,
      cantidad: l.qty,
      precioUnitario: l.cost,
      subtotal: roundMoney(l.qty * l.cost),
    }));
    const total = roundMoney(lineas.reduce((s, x) => s + x.subtotal, 0));

    for (const line of lineas) {
      const product = products.find(p => p.id === line.productId)!;
      const newStock = product.stockActual + line.cantidad;
      const newCost = calcWeightedAverageCost(
        product.stockActual,
        product.costoPromedio,
        line.cantidad,
        line.precioUnitario,
      );
      product.stockActual = newStock;
      product.costoPromedio = roundMoney(newCost);
      product.updatedAt = pd.fecha.toISOString();

      movements.push({
        id: generateId(),
        productId: product.id,
        productNombre: product.nombre,
        tipo: 'COMPRA',
        fecha: pd.fecha.toISOString(),
        cantidadEntrada: line.cantidad,
        cantidadSalida: 0,
        costoUnitario: line.precioUnitario,
        totalCosto: line.subtotal,
        saldoCantidad: product.stockActual,
        saldoValor: roundMoney(product.stockActual * product.costoPromedio),
        referenciaId: purchaseId,
        referenciaTipo: 'purchase',
        createdAt: pd.fecha.toISOString(),
      });
    }

    purchases.push({
      id: purchaseId,
      fecha: pd.fecha.toISOString(),
      proveedor: pd.proveedor,
      lineas,
      subtotal: total,
      total,
      createdAt: pd.fecha.toISOString(),
    });
  }

  const saleData = [
    {
      fecha: now.subtract(15, 'day'),
      cliente: 'Cliente varios',
      lines: [
        {
          productId: p1Id,
          nombre: 'Arroz costeño 1kg',
          unidad: 'KGM' as const,
          unidadNombre: 'Kilogramo',
          qty: 15,
          price: 4.5,
        },
        {
          productId: p2Id,
          nombre: 'Aceite vegetal 1L',
          unidad: 'LTR' as const,
          unidadNombre: 'Litro',
          qty: 10,
          price: 12,
        },
      ],
    },
    {
      fecha: now.subtract(5, 'day'),
      cliente: 'Bodega San Martín',
      lines: [
        {
          productId: p3Id,
          nombre: 'Galletas surtidas',
          unidad: 'PK' as const,
          unidadNombre: 'Paquete',
          qty: 40,
          price: 3.2,
        },
        {
          productId: p1Id,
          nombre: 'Arroz costeño 1kg',
          unidad: 'KGM' as const,
          unidadNombre: 'Kilogramo',
          qty: 20,
          price: 4.5,
        },
      ],
    },
  ];

  for (const sd of saleData) {
    const saleId = generateId();
    const lineas = sd.lines.map(l => ({
      productId: l.productId,
      productNombre: l.nombre,
      unidadCodigo: l.unidad,
      unidadNombre: l.unidadNombre,
      cantidad: l.qty,
      precioUnitario: l.price,
      subtotal: roundMoney(l.qty * l.price),
    }));
    const total = roundMoney(lineas.reduce((s, x) => s + x.subtotal, 0));

    for (const line of lineas) {
      const product = products.find(p => p.id === line.productId)!;
      const costoSalida = product.costoPromedio;
      product.stockActual = Math.max(0, product.stockActual - line.cantidad);
      product.updatedAt = sd.fecha.toISOString();

      movements.push({
        id: generateId(),
        productId: product.id,
        productNombre: product.nombre,
        tipo: 'VENTA',
        fecha: sd.fecha.toISOString(),
        cantidadEntrada: 0,
        cantidadSalida: line.cantidad,
        costoUnitario: costoSalida,
        totalCosto: roundMoney(line.cantidad * costoSalida),
        saldoCantidad: product.stockActual,
        saldoValor: roundMoney(product.stockActual * product.costoPromedio),
        referenciaId: saleId,
        referenciaTipo: 'sale',
        createdAt: sd.fecha.toISOString(),
      });
    }

    sales.push({
      id: saleId,
      fecha: sd.fecha.toISOString(),
      cliente: sd.cliente,
      lineas,
      subtotal: total,
      total,
      createdAt: sd.fecha.toISOString(),
    });
  }

  await setUserCollectionById(userId, 'products', products);
  await setUserCollectionById(userId, 'purchases', purchases);
  await setUserCollectionById(userId, 'sales', sales);
  await setUserCollectionById(userId, 'kardexMovements', movements);
  await setUserCollectionById(userId, 'categories', []);
  await setUserCollectionById(userId, 'clients', []);
  await setUserCollectionById(userId, 'suppliers', []);
}
