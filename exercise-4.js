// Exercise #4 - Query Operators & Logical Operators
// รันคำสั่งใน mongosh หลังจาก use practice-mongo

// 1) quantity < 5 และ credit_card_type เป็น mastercard
db.pizzaOrders.find({
  quantity: { $lt: 5 },
  credit_card_type: "mastercard",
});

// 2) size เล็ก (small) และ quantity อยู่ระหว่าง 1 - 5
db.pizzaOrders.find({
  size: "small",
  quantity: { $gte: 1, $lte: 5 },
});

// 3) quantity > 10 และไม่ได้จ่ายด้วย Credit Card (credit_card_type เป็น null)
db.pizzaOrders.find({
  quantity: { $gt: 10 },
  credit_card_type: null,
});
