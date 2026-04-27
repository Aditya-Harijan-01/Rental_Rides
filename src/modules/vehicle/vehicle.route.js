import express from "express";
import * as vehicleController from "./vehicle.controller.js";
import authMiddleware from "../../middleware/auth.middleware.js";
import roleMiddleware from "../../middleware/role.middleware.js";

const router = express.Router();

// Public
router.get("/", vehicleController.getVehicles);
router.get("/:id", vehicleController.getVehicle);

// Owner only
router.post(
  "/",
  authMiddleware,
  roleMiddleware("owner"),
  vehicleController.addVehicle
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("owner"),
  vehicleController.updateVehicle
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("owner"),
  vehicleController.deleteVehicle
);

export default router;