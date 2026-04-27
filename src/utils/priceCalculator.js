export const calculatePrice = (startTime, endTime, pricePerHour) => {
  const hours =
    (new Date(endTime) - new Date(startTime)) / (1000 * 60 * 60);

  if (hours <= 0) {
    throw new Error("Invalid booking duration");
  }

  return Math.ceil(hours) * pricePerHour;
};