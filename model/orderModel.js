const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  totalAmount: { 
    type: Number 
},
  contactNumber: {
    type: String,
  },
  items:{
    itemName:{
        type:String,
    },
    quantity:{
        type:String,
    },
  },
  cName:{
    type:String,
  },
  city:{
    type:String,
  },
  street:{
    type:String,
  },
  deliveryDescription:{
    type:String,
  },
  status:{
    type:String,
    default:"pending",
  }
});
const order = mongoose.model("order",orderSchema);
module.exports = order;