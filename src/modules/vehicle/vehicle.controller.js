import * as vehicleService from "./vehicle.service.js";

// Add Vehicle
export const addVehicle = async (req, res) => {
  try {
    const vehicle = await vehicleService.createVehicle(
      req.body,
      req.user._id
    );

    res.status(201).json({ success: true, vehicle });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Get All Vehicles
export const getVehicles = async (req, res) => {
  const vehicles = await vehicleService.getAllVehicles();
  res.json({ success: true, vehicles });
};

// Get Single Vehicle
export const getVehicle = async (req, res) => {
  const vehicle = await vehicleService.getVehicleById(req.params.id);

  if (!vehicle) {
    return res.status(404).json({ message: "Vehicle not found" });
  }

  res.json({ success: true, vehicle });
};

// Update Vehicle
export const updateVehicle = async (req, res) => {
  try {
    const vehicle = await vehicleService.updateVehicle(
      req.params.id,
      req.body,
      req.user._id.toString()
    );

    res.json({ success: true, vehicle });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Delete Vehicle
export const deleteVehicle = async (req, res) => {
  try {
    const result = await vehicleService.deleteVehicle(
      req.params.id,
      req.user._id.toString()
    );

    res.json({ success: true, result });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};