export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 pt-20">
      <h1 className="text-3xl font-bold mb-6">О нас</h1>

      <div className="glass rounded-xl p-6 space-y-4 text-white/80">
        <p>
          <strong className="text-white">Автосалон «Premium Cars»</strong> — ваш
          надёжный партнёр в мире автомобилей. Мы работаем с 2015 года и за это
          время помогли более 10 000 клиентам найти автомобиль своей мечты.
        </p>

        <p>
          Наша команда состоит из опытных специалистов, которые помогут
          подобрать автомобиль с учётом всех ваших пожеланий: бюджет, марка,
          технические характеристики и состояние.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="bg-white/5 p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-accent">10 000+</div>
            <div className="text-sm text-white/50 mt-1">Довольных клиентов</div>
          </div>
          <div className="bg-white/5 p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-accent">3</div>
            <div className="text-sm text-white/50 mt-1">Филиала по России</div>
          </div>
          <div className="bg-white/5 p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-accent">24/7</div>
            <div className="text-sm text-white/50 mt-1">Поддержка клиентов</div>
          </div>
        </div>

        <h2 className="text-xl font-semibold mt-6 text-white">
          Почему выбирают нас?
        </h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>Прямые поставки из Кореи, Китая, Японии и Европы</li>
          <li>Полная проверка технического состояния каждого автомобиля</li>
          <li>Помощь в оформлении кредитов и страховок</li>
          <li>Trade-in — обмен вашего старого автомобиля на новый</li>
          <li>Гарантия на все автомобили до 2 лет</li>
        </ul>

        <h2 className="text-xl font-semibold mt-6 text-white">Контакты</h2>
        <p>
          <strong>Телефон:</strong> 8 (965) 679-22-32
          <br />
          <strong>Email:</strong> info@premiumcars.ru
          <br />
          <strong>Адрес:</strong> г. Владивосток, проспект Красного Знамени, 15А
        </p>
      </div>
    </div>
  );
}
