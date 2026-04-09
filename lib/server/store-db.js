import fs from "node:fs/promises";
import path from "node:path";
import { products as seedProducts, syncCatalog } from "../store-data";

const dataDir = path.join(process.cwd(), "data");
const storeFile = path.join(dataDir, "store.json");

const initialStore = {
  catalog: seedProducts,
  orders: []
};

function toPositiveNumber(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

function cleanText(value, maxLength = 160) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

function formatOrderDate(date) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(date);
}

function createSortableOrderReference(existingOrders, date = new Date()) {
  const datePart = [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0")
  ].join("");
  const prefix = `SSO-${datePart}-`;
  const sequence = existingOrders.reduce((highest, order) => {
    if (!String(order.reference || "").startsWith(prefix)) {
      return highest;
    }

    const parsed = Number(String(order.reference).slice(prefix.length));
    return Number.isFinite(parsed) ? Math.max(highest, parsed) : highest;
  }, 0);

  return `${prefix}${String(sequence + 1).padStart(3, "0")}`;
}

function normalizeOrder(order, existingOrders) {
  const now = new Date();
  const items = Array.isArray(order.items)
    ? order.items
        .map((item) => ({
          productId: cleanText(item?.productId, 120),
          name: cleanText(item?.name, 160),
          quantity: Math.max(1, Math.floor(Number(item?.quantity) || 0))
        }))
        .filter((item) => item.productId && item.name)
    : [];

  return {
    reference: createSortableOrderReference(existingOrders, now),
    name: cleanText(order.name, 120),
    phone: cleanText(order.phone, 32),
    email: cleanText(order.email, 160),
    method: cleanText(order.method || "WhatsApp", 32),
    subtotal: toPositiveNumber(order.subtotal),
    status: cleanText(order.status || "Pending review", 40),
    paymentStatus: cleanText(order.paymentStatus || "Awaiting confirmation", 40),
    createdAt: formatOrderDate(now),
    items
  };
}

async function ensureStoreFile() {
  await fs.mkdir(dataDir, { recursive: true });

  try {
    await fs.access(storeFile);
  } catch {
    await fs.writeFile(storeFile, JSON.stringify(initialStore, null, 2), "utf8");
  }
}

export async function readStore() {
  await ensureStoreFile();
  const raw = await fs.readFile(storeFile, "utf8");

  try {
    const parsed = JSON.parse(raw);
    return {
      catalog: syncCatalog(parsed.catalog || seedProducts),
      orders: Array.isArray(parsed.orders) ? parsed.orders : []
    };
  } catch {
    return initialStore;
  }
}

export async function writeStore(store) {
  await ensureStoreFile();
  const nextStore = {
    catalog: syncCatalog(store.catalog || seedProducts),
    orders: Array.isArray(store.orders) ? store.orders : []
  };

  await fs.writeFile(storeFile, JSON.stringify(nextStore, null, 2), "utf8");
  return nextStore;
}

export async function getCatalog() {
  const store = await readStore();
  return store.catalog;
}

export async function getOrders() {
  const store = await readStore();
  return store.orders;
}

export async function createOrder(order) {
  const store = await readStore();
  const normalizedOrder = normalizeOrder(order, store.orders);
  const nextStore = await writeStore({
    ...store,
    orders: [...store.orders, normalizedOrder]
  });

  return nextStore.orders.at(-1);
}

export async function updateOrder(reference, updater) {
  const store = await readStore();
  const nextOrders = store.orders.map((order) =>
    order.reference === reference ? updater(order) : order
  );
  const nextStore = await writeStore({ ...store, orders: nextOrders });
  return nextStore.orders.find((order) => order.reference === reference) || null;
}

export async function updateCatalog(updater) {
  const store = await readStore();
  const nextStore = await writeStore({
    ...store,
    catalog: updater(store.catalog)
  });

  return nextStore.catalog;
}

export async function createCatalogProduct(product) {
  const store = await readStore();
  const nextStore = await writeStore({
    ...store,
    catalog: [...store.catalog, product]
  });

  return nextStore.catalog.at(-1);
}
