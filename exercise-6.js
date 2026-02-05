// Exercise #6 - Update
// รันคำสั่งใน mongosh หลังจาก use practice-mongo

// 1) updateMany - ทุก Document ของลูกค้าชื่อ Jack เพิ่ม isAdmin: false
db.pizzaOrders.updateMany(
  { customer_name: "Jack" },
  { $set: { isAdmin: false } }
);

// 2) updateMany - ทุก Document เพิ่ม country: "Thailand"
db.pizzaOrders.updateMany({}, { $set: { country: "Thailand" } });

// 3) updateOne กับ upsert - ลูกค้าชื่อ M ถ้าไม่มีให้สร้างใหม่
db.pizzaOrders.updateOne(
  { customer_name: "M" },
  {
    $set: {
      size: "large",
      total_price: 200000,
      quantity: 20,
      customer_name: "M",
      credit_card_type: "mastercard",
      created_at: new Date("2022-01-01T10:48:40Z"),
    },
  },
  { upsert: true }
);
