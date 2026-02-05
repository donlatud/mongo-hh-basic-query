// Exercise #1 - ใช้ findOne และ find
// รันคำสั่งใน mongosh (MongoDB Compass) หลังจาก use practice-mongo

// 1) findOne - หา Document ของลูกค้าชื่อ Cherlyn
db.pizzaOrders.findOne({ customer_name: "Cherlyn" });

// 2) find - Document ทั้งหมดที่จ่ายด้วย mastercard
db.pizzaOrders.find({ credit_card_type: "mastercard" });

// 3) find - Pizza ขนาด medium, limit 5
db.pizzaOrders.find({ size: "medium" }).limit(5);
