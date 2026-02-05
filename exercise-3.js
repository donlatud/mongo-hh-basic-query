// Exercise #3 - Sort
// รันคำสั่งใน mongosh หลังจาก use practice-mongo

// 1) Sort total_price จากมากไปน้อย
db.pizzaOrders.find().sort({ total_price: -1 });

// 2) Sort created_at จากเก่าไปใหม่
db.pizzaOrders.find().sort({ created_at: 1 });
