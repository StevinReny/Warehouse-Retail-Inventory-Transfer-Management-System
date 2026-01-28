import Joi from "joi";
import { Order, OrderType } from "../entities/Order.entity";

export const productSchema = Joi.object({
  productName: Joi.string().trim().min(3).required().messages({
    "string.empty": "Product name cannot be empty",
    "string.min": "Product name must have atleast 3 letters",
    "any.required": "Product name is a required field",
  }),
  productPrice: Joi.number().min(1).required().messages({
    "number.base": "Price must be a number",
    "number.min": "Price cannot be less than 1",
    "any.required": "Price is required",
  }),
});


export const purchaseSchema=Joi.object({
  products:Joi.array().items(
    Joi.object({
        productId:Joi.string().uuid().required(),
        quantity:Joi.number().min(1).required().messages({
          "number.base":"Quantity must be a number",
          "number.min": "Quantity cannot be less than 1",
          "any.required": "Quantity is required",
      })
})).required(),
  sourceId:Joi.string().uuid().optional(),
  destinationId:Joi.string().uuid().required(),
  type:Joi.valid(OrderType.PURCHASE,OrderType.WR,OrderType.WW,OrderType.RR,OrderType.RW)
})
