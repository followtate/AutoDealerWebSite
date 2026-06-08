const carModel = require("../models/carModel");
const customerModel = require("../models/customerModel");

exports.findCustomersForCar = async (carId) => {
  const car = await carModel.findById(carId);
  if (!car) throw new Error("Автомобиль не найден");

  const allCustomers = await customerModel.findAllWithWishes();
  const matches = allCustomers.filter((c) => {
    if (
      c.desiredBrand &&
      !car.brand.toLowerCase().includes(c.desiredBrand.toLowerCase())
    )
      return false;
    if (
      c.desiredModel &&
      !car.model.toLowerCase().includes(c.desiredModel.toLowerCase())
    )
      return false;
    if (c.desiredYearMin && car.year < c.desiredYearMin) return false;
    if (c.desiredPowerMin && car.powerHp < c.desiredPowerMin) return false;
    if (c.desiredTransmission && car.transmission !== c.desiredTransmission)
      return false;
    if (c.desiredCondition && car.condition !== c.desiredCondition)
      return false;
    if (c.maxPrice && car.price > c.maxPrice) return false;
    return true;
  });

  return matches;
};
