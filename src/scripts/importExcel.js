// src/scripts/importExcel.js
require('dotenv').config();
const path = require('path');
const XLSX = require('xlsx');
const { sequelize } = require('../db');
const { QueryTypes } = require('sequelize');

function toNum(v) {
  if (v === null || v === undefined || v === '') return null;
  if (typeof v === 'number') return v;
  const cleaned = String(v).replace(/[^0-9.,-]/g, '').replace(',', '.');
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

async function upsertItem(t, item) {
  const by = item.sku ? 'sku' : 'name';
  const exists = await sequelize.query(
    `SELECT id, stock FROM inventory_items WHERE ${by} = :val LIMIT 1`,
    { replacements: { val: item[by] }, type: QueryTypes.SELECT, transaction: t }
  );

  if (exists.length) {
    const id = exists[0].id;
    await sequelize.query(
      `UPDATE inventory_items
       SET sku = COALESCE(:sku, sku),
           name = :name,
           unit = :unit,
           min_stock = :min_stock,
           avg_cost = :avg_cost,
           updated_at = NOW()
       WHERE id = :id`,
      { replacements: { ...item, id }, type: QueryTypes.UPDATE, transaction: t }
    );
    return { id, prevStock: Number(exists[0].stock || 0) };
  }

  const [insertId] = await sequelize.query(
    `INSERT INTO inventory_items (sku, name, unit, stock, min_stock, avg_cost, created_at, updated_at)
     VALUES (:sku, :name, :unit, 0, :min_stock, :avg_cost, NOW(), NOW())`,
    { replacements: item, type: QueryTypes.INSERT, transaction: t }
  );
  return { id: insertId, prevStock: 0 };
}

(async () => {
  try {
    const excelPath = process.argv[2];
    if (!excelPath) {
      console.error('Uso: node src/scripts/importExcel.js <ruta/archivo.xlsm|xlsx>');
      process.exit(1);
    }
    const abs = path.resolve(excelPath);
    const wb = XLSX.readFile(abs, { cellDates: true });

    // Usa la hoja "CONTROL DE INVENTARIO" si existe; si no, la primera
    const preferred = wb.SheetNames.find(n => n.toLowerCase().includes('control') && n.toLowerCase().includes('inventario'));
    const sheetName = preferred || wb.SheetNames[0];
    const ws = wb.Sheets[sheetName];
    const rows = XLSX.utils.sheet_to_json(ws, { defval: '' });

    if (!rows.length) {
      console.error(`La hoja "${sheetName}" está vacía.`);
      process.exit(1);
    }

    await sequelize.transaction(async (t) => {
      for (const r of rows) {
        // Mapea encabezados reales del archivo
        // Soporta variantes con/ sin acento/ espacios extra
        const CODIGO = r['CODIGO'] ?? r['Código'] ?? r['Codigo'] ?? r['CÓDIGO'] ?? '';
        const ARTICULO = r['ARTICULO'] ?? r['Artículo'] ?? r['Articulo'] ?? r['ARTÍCULO'] ?? '';
        const EXISTENCIA = r['EXISTENCIA'] ?? r['Existencia'] ?? r['existencia'] ?? null;
        const ENTRADAS = r['ENTRADAS'] ?? r['Entradas'] ?? r['entradas'] ?? null;
        const SALIDAS = r['SALIDAS'] ?? r['Salidas'] ?? r['salidas'] ?? null;
        const STOCK = r['STOCK'] ?? r['Stock'] ?? r['stock'] ?? null;
        // Campos opcionales si algún día los agregas:
        const SUPPLIER = r['PROVEEDOR'] ?? r['Proveedor'] ?? null;
        const CATEGORY = r['CATEGORIA'] ?? r['Categoría'] ?? r['Categoria'] ?? null;

        const name = (ARTICULO || '').toString().trim();
        const sku = (CODIGO || '').toString().trim();
        if (!name && !sku) continue; // fila no válida

        // Calcula stock objetivo: usa STOCK si viene, si no EXISTENCIA + ENTRADAS - SALIDAS
        let targetStock = toNum(STOCK);
        if (targetStock === null) {
          const ex = toNum(EXISTENCIA) || 0;
          const en = toNum(ENTRADAS) || 0;
          const sa = toNum(SALIDAS) || 0;
          targetStock = ex + en - sa;
        }

        const item = {
          sku: sku || null,
          name,
          unit: 'unid',
          min_stock: 0,
          avg_cost: 0,
          supplier: SUPPLIER || null,
          category: CATEGORY || null
        };

        // UPSERT item
        const { id, prevStock } = await upsertItem(t, item);

        // Ajuste de stock con movimiento
        if (targetStock !== null && targetStock !== undefined) {
          const delta = Number(targetStock) - Number(prevStock);
          if (delta !== 0) {
            const kind = delta > 0 ? 'in' : 'out';
            const qty = Math.abs(delta);
            await sequelize.query(
              `INSERT INTO inventory_movements (item_id, kind, qty, reason, ref_type, ref_id, created_at, updated_at)
               VALUES (:item_id, :kind, :qty, :reason, :ref_type, :ref_id, NOW(), NOW())`,
              {
                replacements: {
                  item_id: id,
                  kind,
                  qty,
                  reason: 'excel_import',
                  ref_type: 'initial_adjust',
                  ref_id: null
                },
                type: QueryTypes.INSERT,
                transaction: t
              }
            );
            const newStock = kind === 'in' ? prevStock + qty : prevStock - qty;
            await sequelize.query(
              `UPDATE inventory_items SET stock = :stock, 
                 supplier = COALESCE(:supplier, supplier), 
                 category = COALESCE(:category, category),
                 updated_at = NOW() WHERE id = :id`,
              { replacements: { stock: newStock, supplier: item.supplier, category: item.category, id }, type: QueryTypes.UPDATE, transaction: t }
            );
          } else {
            // No cambia stock, pero actualiza supplier/category si vinieron
            if (item.supplier || item.category) {
              await sequelize.query(
                `UPDATE inventory_items SET 
                   supplier = COALESCE(:supplier, supplier), 
                   category = COALESCE(:category, category),
                   updated_at = NOW() WHERE id = :id`,
                { replacements: { supplier: item.supplier, category: item.category, id }, type: QueryTypes.UPDATE, transaction: t }
              );
            }
          }
        }
      }
    });

    console.log(`✅ Importación completa desde hoja "${sheetName}".`);
    process.exit(0);
  } catch (err) {
    console.error('❌ Error importando Excel:', err);
    process.exit(1);
  }
})();
