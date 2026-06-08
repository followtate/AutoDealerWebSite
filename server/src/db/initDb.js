const pool = require("./pool");

const createTables = async () => {
  const query = `
    -- Пользователи
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      username VARCHAR(100) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      role VARCHAR(20) NOT NULL DEFAULT 'customer' CHECK (role IN ('customer', 'manager', 'admin'))
    );

    -- Магазины
    CREATE TABLE IF NOT EXISTS dealerships (
      id SERIAL PRIMARY KEY,
      name VARCHAR(150) NOT NULL,
      address TEXT
    );

    -- Автомобили
    CREATE TABLE IF NOT EXISTS cars (
      id SERIAL PRIMARY KEY,
      dealership_id INT REFERENCES dealerships(id) ON DELETE SET NULL,
      brand VARCHAR(100) NOT NULL,
      model VARCHAR(100) NOT NULL,
      year INT NOT NULL,
      power_hp INT NOT NULL,
      transmission VARCHAR(10) NOT NULL CHECK (transmission IN ('АКПП', 'МКПП')),
      condition VARCHAR(20) NOT NULL CHECK (condition IN ('новая', 'с пробегом')),
      mileage_km INT DEFAULT 0,
      features TEXT,
      price DECIMAL(12,2) NOT NULL,
      image_url TEXT,
      created_at TIMESTAMP DEFAULT NOW()
    );

    -- Индексы для быстрых фильтров
    CREATE INDEX IF NOT EXISTS idx_cars_brand ON cars(brand);
    CREATE INDEX IF NOT EXISTS idx_cars_model ON cars(model);
    CREATE INDEX IF NOT EXISTS idx_cars_condition ON cars(condition);
    CREATE INDEX IF NOT EXISTS idx_cars_price ON cars(price);
    CREATE INDEX IF NOT EXISTS idx_cars_mileage ON cars(mileage_km);
    CREATE INDEX IF NOT EXISTS idx_cars_dealership_id ON cars(dealership_id);

    -- Покупатели
    CREATE TABLE IF NOT EXISTS customers (
      id SERIAL PRIMARY KEY,
      user_id INT UNIQUE REFERENCES users(id) ON DELETE CASCADE,
      full_name VARCHAR(200) NOT NULL,
      coordinates TEXT,
      desired_brand VARCHAR(100),
      desired_model VARCHAR(100),
      desired_year_min INT,
      desired_power_min INT,
      desired_transmission VARCHAR(10) CHECK (desired_transmission IN ('АКПП', 'МКПП', NULL)),
      desired_condition VARCHAR(20) CHECK (desired_condition IN ('новая', 'с пробегом', NULL)),
      max_price DECIMAL(12,2)
    );

    -- Журнал аудита
    CREATE TABLE IF NOT EXISTS audit_log (
      id SERIAL PRIMARY KEY,
      user_id INT REFERENCES users(id) ON DELETE SET NULL,
      action VARCHAR(50) NOT NULL,
      entity VARCHAR(50) NOT NULL,
      entity_id INT,
      details JSONB,
      created_at TIMESTAMP DEFAULT NOW()
    );

    -- Триггер для проверки пробега у новых авто
    CREATE OR REPLACE FUNCTION check_car_mileage()
    RETURNS TRIGGER AS $$
    BEGIN
      IF NEW.condition = 'новая' AND NEW.mileage_km > 0 THEN
        RAISE EXCEPTION 'У нового автомобиля пробег должен быть 0';
      END IF;
      RETURN NEW;
    END;
    $$ LANGUAGE plpgsql;

    DROP TRIGGER IF EXISTS trg_check_car_mileage ON cars;
    CREATE TRIGGER trg_check_car_mileage
      BEFORE INSERT OR UPDATE ON cars
      FOR EACH ROW EXECUTE FUNCTION check_car_mileage();

    -- Триггер аудита для таблицы cars
    CREATE OR REPLACE FUNCTION audit_cars()
    RETURNS TRIGGER AS $$
    BEGIN
      INSERT INTO audit_log(user_id, action, entity, entity_id, details)
      VALUES (NULL, TG_OP, 'cars', NEW.id, row_to_json(NEW));
      RETURN NEW;
    END;
    $$ LANGUAGE plpgsql;

    DROP TRIGGER IF EXISTS trg_audit_cars ON cars;
    CREATE TRIGGER trg_audit_cars
      AFTER INSERT OR UPDATE OR DELETE ON cars
      FOR EACH ROW EXECUTE FUNCTION audit_cars();

    
-- Заказы (покупки)
CREATE TABLE IF NOT EXISTS orders (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE CASCADE,
    car_id INT REFERENCES cars(id) ON DELETE SET NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'Обрабатывается',
    created_at TIMESTAMP DEFAULT NOW()
);
  `;

  await pool.query(query);
  console.log("Таблицы и триггеры успешно созданы");
};

module.exports = createTables;
