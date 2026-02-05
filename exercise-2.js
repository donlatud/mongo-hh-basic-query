// Exercise #2 - findOne + projection (Transform ให้เหลือแค่ total_price และ customer_name)
// รันคำสั่งใน mongosh หลังจาก use practice-mongo

db.pizzaOrders.findOne(
  { customer_name: "Zoe" },
  { total_price: 1, customer_name: 1, _id: 0 }
);
