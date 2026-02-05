db.pizzaOrders.find({quantity: {$lt : 5}, credit_card_type:'mastercard'})
db.pizzaOrders.find({ size: 'small', quantity: { $gte: 1, $lte:5 } });
db.pizzaOrders.find({ credit_card_type:null, quantity: { $gte: 10 } });