const auditService = require("../services/auditService");

/**
 * Middleware для автоматического логирования изменений.
 * Но удобнее вызывать auditService напрямую в контроллерах.
 * Оставим как пример, использовать по желанию.
 */
const auditLogger = (action, entity) => {
  return async (req, res, next) => {
    // после выполнения запроса сохраняем в лог
    res.on("finish", () => {
      if (res.statusCode < 400 && req.user) {
        auditService.log(req.user.id, action, entity, req.params.id || null, {
          body: req.body,
          query: req.query,
        });
      }
    });
    next();
  };
};

module.exports = auditLogger;
