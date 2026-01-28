import Joi from "joi";
import { storeType } from "../entities/Store.entity";

export const StoreSchema = Joi.object({
  storeName: Joi.string().trim().min(3).required().messages({
    "string.empty": "Store name cannot be empty",
    "string.min": "Store name must have atleast 3 letters",
    "any.required": "Store name is a required field",
  }),
  location: Joi.string().min(3).required().messages({
    "string.empty": "Location is a required field",
    "string.min": "Location must have atleast 3 charecters",
    "any.required": "Location is a required field",
  }),
  storeType: Joi.string().valid("warehouse", "retail").required(),
});


