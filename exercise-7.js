// Exercise #7 - Delete
// รันคำสั่งใน mongosh หลังจาก use practice-mongo

// Delete Document ของลูกค้าชื่อ Jack ทั้งหมด
db.pizzaOrders.deleteMany({ customer_name: "Jack" });
