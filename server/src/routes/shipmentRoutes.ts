import { Router } from "express";
import {
  getAllShipments,
  getShipmentByPhone,
  CreateShipment,
  updateShipment,
  deleteShipment,
} from "../controller/shipmentController";

const router = Router();

router.get("/", getAllShipments);
router.get("/:phone", getShipmentByPhone);
router.post("/", CreateShipment);
router.put("/:id", updateShipment);
router.delete("/:id", deleteShipment);
export default router;