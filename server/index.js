const express = require("express");
const cors = require("cors");
const path = require("path");
const { loadEnv } = require("./loadEnv");
const { runServerValidation } = require("./lib/serverValidation.js");
loadEnv();
const {
  productDummyData,
  storesDummyData,
  dummyStoreData,
  orderDummyData,
  couponDummyData,
  dummyAdminDashboardData,
  dummyStoreDashboardData,
  addressDummyData,
  categories,
} = require("./lib/data");

const app = express();
const PORT = process.env.PORT || 4000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:3000";

app.use(
  cors({
    origin: [CLIENT_URL, "http://localhost:3000", "http://127.0.0.1:3000"],
  }),
);
app.use(express.json());
runServerValidation();

app.use("/media", express.static(path.join(__dirname, "../assets")));

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "gocart-api" });
});

app.get("/api/products", (_req, res) => {
  res.json(productDummyData);
});

app.get("/api/products/:id", (req, res) => {
  const product = productDummyData.find((p) => p.id === req.params.id);
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.json(product);
});

app.get("/api/stores", (_req, res) => {
  res.json(storesDummyData);
});

app.get("/api/stores/username/:username", (req, res) => {
  const store =
    storesDummyData.find((s) => s.username === req.params.username) ||
    (req.params.username === dummyStoreData.username ? dummyStoreData : null);
  if (!store) return res.status(404).json({ error: "Store not found" });
  const products = productDummyData.filter(
    (p) => p.store?.username === store.username || p.storeId === "seller_1",
  );
  res.json({ store, products });
});

app.get("/api/store/me", (_req, res) => {
  res.json(dummyStoreData);
});

app.get("/api/store/dashboard", (_req, res) => {
  res.json(dummyStoreDashboardData);
});

app.get("/api/orders", (_req, res) => {
  res.json(orderDummyData);
});

app.get("/api/coupons", (_req, res) => {
  res.json(couponDummyData);
});

app.get("/api/admin/dashboard", (_req, res) => {
  res.json(dummyAdminDashboardData);
});

app.get("/api/address", (_req, res) => {
  res.json([addressDummyData]);
});

app.get("/api/categories", (_req, res) => {
  res.json(categories);
});

app.listen(PORT, () => {
  console.log(`GoCart API server running at http://localhost:${PORT}`);
});
