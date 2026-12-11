import mongoose from 'mongoose'

const orderItemSchema = new mongoose.Schema(
  {
    product:   { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    seller:    { type: mongoose.Schema.Types.ObjectId, ref: 'User',    required: true },
    shop:      { type: mongoose.Schema.Types.ObjectId, ref: 'Shop',    required: true },
    name:      { type: String, required: true },      // snapshot at order time
    imageUrl:  { type: String, default: '' },
    price:     { type: Number, required: true },      // price at time of purchase
    quantity:  { type: Number, required: true, min: 1 },
    subtotal:  { type: Number, required: true },
  },
  { _id: false }
)

const deliveryAddressSchema = new mongoose.Schema(
  {
    fullAddress: { type: String, default: '' },
    city:        { type: String, default: 'Dar es Salaam' },
    region:      { type: String, default: 'Dar es Salaam' },
    lat:         { type: Number, default: null },
    lng:         { type: Number, default: null },
    notes:       { type: String, default: '' },
  },
  { _id: false }
)

const orderSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    items:    [orderItemSchema],
    delivery: deliveryAddressSchema,
    total: {
      type: Number,
      required: true,
    },
    paymentMethod: {
      type: String,
      enum: ['cash_on_delivery'],
      default: 'cash_on_delivery',
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'],
      default: 'pending',
    },
    statusHistory: [
      {
        status:    String,
        changedAt: { type: Date, default: Date.now },
        note:      String,
      },
    ],
    customerNote: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
)

orderSchema.index({ customer: 1 })
orderSchema.index({ 'items.seller': 1 })
orderSchema.index({ status: 1 })

export default mongoose.model('Order', orderSchema)
