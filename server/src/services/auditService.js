const auditModel = require("../models/auditModel");

exports.log = async (
  userId,
  action,
  entity,
  entityId = null,
  details = null,
) => {
  try {
    await auditModel.create({ userId, action, entity, entityId, details });
  } catch (err) {
    console.error("Ошибка записи аудита:", err);
  }
};
