import 'server-only';
import ExcelJS from 'exceljs';
import type { ProductRow } from '@/db/schema';
import type { OrderRecord } from '@/types';

function styleHeaderRow(sheet: ExcelJS.Worksheet) {
  const headerRow = sheet.getRow(1);
  headerRow.font = { bold: true, color: { argb: 'FF0A0A0B' } };
  headerRow.fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FFC6FF3D' },
  };
  headerRow.alignment = { vertical: 'middle' };
  headerRow.height = 24;
}

function safeCell(value: string): string {
  if (!value) return '';
  return /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
}

export async function buildOrdersExcelBuffer(orders: OrderRecord[]): Promise<Uint8Array> {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'Coachak Admin';
  workbook.created = new Date();

  const ordersSheet = workbook.addWorksheet('Orders');
  ordersSheet.columns = [
    { header: 'Order #', key: 'orderNumber', width: 14 },
    { header: 'Status', key: 'status', width: 14 },
    { header: 'Customer Name', key: 'customerName', width: 24 },
    { header: 'Phone', key: 'phone', width: 18 },
    { header: 'Email', key: 'email', width: 26 },
    { header: 'City', key: 'city', width: 18 },
    { header: 'Address', key: 'address', width: 32 },
    { header: 'Subtotal ($)', key: 'subtotal', width: 14 },
    { header: 'Shipping ($)', key: 'shippingFee', width: 14 },
    { header: 'Total ($)', key: 'total', width: 14 },
    { header: 'Customer Notes', key: 'notes', width: 28 },
    { header: 'Internal Notes', key: 'internalNotes', width: 28 },
    { header: 'Created At', key: 'createdAt', width: 24 },
  ];
  styleHeaderRow(ordersSheet);

  const itemsSheet = workbook.addWorksheet('Order Items');
  itemsSheet.columns = [
    { header: 'Order #', key: 'orderNumber', width: 14 },
    { header: 'Product Name', key: 'productName', width: 32 },
    { header: 'Size', key: 'size', width: 16 },
    { header: 'Color', key: 'color', width: 18 },
    { header: 'Quantity', key: 'quantity', width: 12 },
    { header: 'Unit Price ($)', key: 'unitPrice', width: 15 },
    { header: 'Line Total ($)', key: 'lineTotal', width: 15 },
  ];
  styleHeaderRow(itemsSheet);

  for (const order of orders) {
    ordersSheet.addRow({
      orderNumber: safeCell(order.orderNumber),
      status: safeCell(order.status),
      customerName: safeCell(order.customerName),
      phone: safeCell(order.phone),
      email: safeCell(order.email ?? ''),
      city: safeCell(order.city),
      address: safeCell(order.address),
      subtotal: order.subtotal,
      shippingFee: order.shippingFee,
      total: order.total,
      notes: safeCell(order.notes),
      internalNotes: safeCell(order.internalNotes),
      createdAt: order.createdAt,
    });

    for (const item of order.items ?? []) {
      itemsSheet.addRow({
        orderNumber: safeCell(order.orderNumber),
        productName: safeCell(item.productName),
        size: safeCell(item.size),
        color: safeCell(item.color),
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        lineTotal: Number((item.unitPrice * item.quantity).toFixed(2)),
      });
    }
  }

  const buffer = await workbook.xlsx.writeBuffer();
  return new Uint8Array(buffer);
}

export async function buildProductsExcelBuffer(products: ProductRow[]): Promise<Uint8Array> {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'Coachak Admin';
  workbook.created = new Date();

  const sheet = workbook.addWorksheet('Products');
  sheet.columns = [
    { header: 'ID', key: 'id', width: 20 },
    { header: 'Slug', key: 'slug', width: 28 },
    { header: 'Name (EN)', key: 'nameEn', width: 28 },
    { header: 'Name (AR)', key: 'nameAr', width: 28 },
    { header: 'Category', key: 'category', width: 16 },
    { header: 'Price ($)', key: 'price', width: 12 },
    { header: 'Compare At ($)', key: 'compareAtPrice', width: 14 },
    { header: 'Stock', key: 'stock', width: 10 },
    { header: 'Active', key: 'isActive', width: 10 },
    { header: 'Featured', key: 'isFeatured', width: 10 },
    { header: 'Sizes', key: 'sizes', width: 24 },
    { header: 'Images', key: 'images', width: 36 },
    { header: 'Updated At', key: 'updatedAt', width: 24 },
  ];
  styleHeaderRow(sheet);

  for (const product of products) {
    sheet.addRow({
      id: safeCell(product.id),
      slug: safeCell(product.slug),
      nameEn: safeCell(product.name_en),
      nameAr: safeCell(product.name_ar),
      category: safeCell(product.category),
      price: product.price,
      compareAtPrice: product.compare_at_price ?? '',
      stock: product.stock,
      isActive: product.is_active ? 'Yes' : 'No',
      isFeatured: product.is_featured ? 'Yes' : 'No',
      sizes: safeCell(Array.isArray(product.sizes) ? product.sizes.join(', ') : ''),
      images: safeCell(Array.isArray(product.images) ? product.images.join(', ') : ''),
      updatedAt: product.updated_at,
    });
  }

  const buffer = await workbook.xlsx.writeBuffer();
  return new Uint8Array(buffer);
}
