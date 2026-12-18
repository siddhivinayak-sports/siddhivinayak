/**
 * @sv/domain — the ONLY writer. Apps never touch collections directly.
 */
export { getDb, closeDb, ensureIndexes, readDbEnv, COLLECTIONS } from './connection.js';
export { DomainError } from './errors.js';
export {
  listProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} from './products.js';
export type { ProductFilters } from './products.js';
export { listCatalog } from './catalog.js';
export {
  createOrder,
  getOrderByNo,
  listOrders,
  setOrderStatus,
  deleteOrder,
} from './orders.js';
