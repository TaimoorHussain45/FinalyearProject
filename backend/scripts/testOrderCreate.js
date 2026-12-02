import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../.env") });

const base = "http://localhost:5000/api";

// Login as test user (register if needed)
const email = `ordertest_${Date.now()}@test.com`;
const password = "password123";

await fetch(`${base}/auth/register`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ username: `user${Date.now()}`, email, password }),
});

const loginRes = await fetch(`${base}/auth/login`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ email, password }),
});
const login = await loginRes.json();
const token = login.token;
console.log("Login:", loginRes.status, token ? "ok" : login.message);

const productsRes = await fetch(`${base}/products`);
const { products } = await productsRes.json();
const productId = products[0]?._id;
console.log("Product:", products[0]?.title, productId);

const orderRes = await fetch(`${base}/orders`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  },
  body: JSON.stringify({
    items: [{ product: productId, quantity: 1, price: products[0].price }],
    total: products[0].price,
    subtotal: products[0].price,
    discount: 0,
    deliveryFee: 0,
    shippingAddress: {
      firstName: "Test",
      lastName: "User",
      email,
      phone: "03001234567",
      address: "123 Test St",
      city: "Lahore",
      state: "Punjab",
      postalCode: "54000",
      country: "Pakistan",
    },
    billingAddress: {
      firstName: "Test",
      lastName: "User",
      email,
      phone: "03001234567",
      address: "123 Test St",
      city: "Lahore",
      state: "Punjab",
      postalCode: "54000",
      country: "Pakistan",
    },
    paymentInfo: { method: "stripe", status: "pending", transactionId: "" },
  }),
});
const orderBody = await orderRes.json();
console.log("Create order:", orderRes.status, orderBody.success ? orderBody.order?.orderNumber : orderBody.message);
