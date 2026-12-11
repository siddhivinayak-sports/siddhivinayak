/**
 * @sv/domain — the ONLY writer. Apps never touch collections directly.
 */
export { getDb, getClient, closeDb, ensureIndexes, readDbEnv, COLLECTIONS } from './connection.js';
export { DomainError } from './errors.js';
export {
  listProducts,
  getProduct,
  createProduct,
  updateProduct,
  archiveProduct,
  deleteProduct,
} from './products.js';
export type { ProductFilters } from './products.js';
export { listCatalog } from './catalog.js';
export {
  getOnHand,
  getOnHandMap,
  getStockLevels,
  getLedger,
  writeLedgerRow,
  adjustStock,
} from './stock.js';
export type { WriteLedgerInput } from './stock.js';
export {
  createOrder,
  getOrderByNo,
  listOrders,
  setOrderStatus,
  patchOrderNotes,
  deleteOrder,
} from './orders.js';
