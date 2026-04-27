import Vehicle from "./vehicle.model.js";

// Add Vehicle
export const createVehicle = async (data, userId) => {
  return await Vehicle.create({
    ...data,
    ownerId: userId,
  });
};

// Get All Vehicles
export const getAllVehicles = async () => {
  return await Vehicle.find().populate("ownerId", "name email");
};

// Get Single Vehicle
export const getVehicleById = async (id) => {
  return await Vehicle.findById(id).populate("ownerId", "name email");
};

// Update Vehicle
export const updateVehicle = async (id, data, userId) => {
  const vehicle = await Vehicle.findById(id);

  if (!vehicle) throw new Error("Vehicle not found");

  // Only owner can update
  if (vehicle.ownerId.toString() !== userId) {
    throw new Error("Not authorized");
  }

  return await Vehicle.findByIdAndUpdate(id, data, { new: true });
};

// Delete Vehicle
export const deleteVehicle = async (id, userId) => {
  const vehicle = await Vehicle.findById(id);

  if (!vehicle) throw new Error("Vehicle not found");

  if (vehicle.ownerId.toString() !== userId) {
    throw new Error("Not authorized");
  }

  await vehicle.deleteOne();

  return { message: "Vehicle deleted" };
};