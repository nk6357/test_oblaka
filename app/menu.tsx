"use client";

import { useMemo, useState } from "react";

type Item = { name: string; price: string; note?: string };
type Section = { id: string; title: string; eyebrow: string; items: Item[] };

const sections: Section[] = [
  { id: "signature", title: "Авторские", eyebrow: "Коктейли", items: [
    { name: "Бабл джин", note: "джин, персик, бабл гам", price: "450" },
    { name: "Ягодный пунш", note: "ром, ягодный ликёр, апельсин", price: "450" },
    { name: "Мятный джин физ", note: "джин, лимон, мята", price: "500" },
    { name: "Личи сауэр", note: "виски, личи, бабл гам", price: "500" },
  ]},
  { id: "classic", title: "Классика", eyebrow: "Коктейли", items: [
    { name: "Апероль спритц", price: "550 · 3 за 1300" }, { name: "Сарти спритц", price: "550 · 3 за 1300" },
    { name: "Кампари спритц", price: "550 · 3 за 1300" }, { name: "Порн стар", price: "500" },
    { name: "Дайкири", price: "500" }, { name: "Пина колада", price: "550" }, { name: "Мохито", price: "550" },
    { name: "Джин физ", price: "500" }, { name: "Палома", price: "450" }, { name: "Белый русский", price: "450" },
    { name: "Лонг айленд", price: "600" }, { name: "Зомби", price: "650" }, { name: "Май тай", price: "650" },
    { name: "Негрони", price: "550" }, { name: "Маргарита", price: "500" }, { name: "Сингапурский слинг", price: "650" },
    { name: "Секс на пляже", price: "550" },
  ]},
  { id: "mix", title: "Микс-дринки", eyebrow: "Коктейли", items: [
    { name: "Мартини Фиеро тоник", price: "550 · 3 за 1300" }, { name: "Виски-кола", price: "400 · 3 за 1000" },
    { name: "Джин-тоник", price: "400 · 3 за 1000" }, { name: "Куба либре", price: "400 · 3 за 1000" },
    { name: "Ягерь микс", price: "450 · 3 за 1100" }, { name: "Домашние настойки", note: "в ассортименте · 40 мл", price: "200" },
  ]},
  { id: "wine", title: "Вино", eyebrow: "Бокал / бутылка", items: [
    { name: "Мондоро Просекко", price: "600 / 3000" }, { name: "Мартини Асти", price: "— / 3000" },
    { name: "Мартини Брют", price: "— / 3000" }, { name: "Пино Гриджио, бел. сух.", price: "450 / 2500" },
    { name: "Верде, бел. сух.", price: "450 / 2500" }, { name: "Рислинг, бел. сух.", price: "450 / 2500" },
    { name: "Совиньон Блан, бел. сух.", price: "450 / 2500" }, { name: "Каберне Совиньон, кр. сух.", price: "450 / 2500" },
    { name: "Мальбек, кр. сух.", price: "450 / 2500" },
  ]},
  { id: "spirits", title: "Крепкое", eyebrow: "40 мл", items: [
    { name: "Эсполон Бланко", price: "450" }, { name: "Эсполон Репосадо", price: "500" }, { name: "Ольмека Сильвер", price: "350" }, { name: "Ла Павеса", price: "350" },
    { name: "Барристер", price: "250" }, { name: "Босфорд", price: "300" }, { name: "Бульдог джин", price: "450" },
    { name: "Чивас Ригал 12 лет", price: "500" }, { name: "Дюарс Уайт Лейбл", price: "350" }, { name: "Вильям Лоусонс", price: "250" },
    { name: "Джек Дэниелс", price: "350" }, { name: "Джим Бим", price: "300" }, { name: "Баллантайнс Файнест", price: "350" },
    { name: "Наки Томпсон", price: "250" }, { name: "Джемесон", price: "350" }, { name: "Бушмилс", price: "350" }, { name: "Макаллан 12 лет", price: "1200" },
    { name: "Апероль", price: "300" }, { name: "Кампари", price: "300" }, { name: "Сарти", price: "300" }, { name: "Абсент", price: "350" },
    { name: "Егермейстер", price: "350" }, { name: "Бейлис", price: "350" }, { name: "Самбука", price: "300" }, { name: "Фруко Шульц", price: "350" },
    { name: "Оакхарт", price: "300" }, { name: "Барсело Дорадо", price: "250" }, { name: "Барсело Аньехо", price: "350" },
    { name: "Барсело Бланко", price: "250" }, { name: "Такамaка Дарк Спайсед", price: "300" },
    { name: "Курвуазье VSOP", price: "800" }, { name: "Мартель VSOP", price: "650" }, { name: "Хеннесси VSOP", price: "700" }, { name: "Арарат 5", price: "350" },
    { name: "Архангельская", price: "150" }, { name: "Белуга Нобл", price: "250" }, { name: "Белая Берёзка", price: "200" },
    { name: "Мон Блан", price: "400" }, { name: "Органик", price: "150" },
  ]},
  { id: "beer", title: "Пиво", eyebrow: "Бутылочное / разливное", items: [
    { name: "Баварский Дункель", note: "тёмное фильтрованное · 0,5 л", price: "400" }, { name: "Флюгер", note: "светлое фильтрованное · 0,5 л", price: "400" },
    { name: "Konix Monix Helles", note: "светлое нефильтрованное · 0,45 л", price: "400" }, { name: "Konix Hefeweizen", note: "светлое фильтрованное · 0,45 л", price: "400" },
    { name: "Корона Экстра", note: "0,355 л", price: "400" }, { name: "Корона Zero б/а", note: "0,33 л", price: "400" },
    { name: "Бакалар б/а", note: "0,33 л", price: "400" }, { name: "Облака", note: "светлое фильтрованное · 0,5 л", price: "350" },
    { name: "Облака", note: "светлое нефильтрованное · 0,5 л", price: "350" },
  ]},
  { id: "soft", title: "Без алкоголя", eyebrow: "Напитки", items: [
    { name: "Лимонад яблоко — крыжовник", price: "350" }, { name: "Лимонад киви — базилик", price: "350" },
    { name: "Лимонад грейпфрутовый", price: "350" }, { name: "Лимонад тропический", price: "350" }, { name: "Лимонад мятное яблоко", price: "350" },
    { name: "Сок пакетированный", note: "0,25 л", price: "150" }, { name: "Кола ж/б", note: "0,33 л", price: "250" },
    { name: "Тоник ж/б", note: "0,33 л", price: "250" }, { name: "Рэд Булл", note: "0,25 л", price: "300" },
    { name: "Вода газ./без газа", note: "0,5 л", price: "100" }, { name: "Фреш", note: "апельсин, грейпфрут, яблоко или морковь · 0,2 л", price: "400" },
  ]},
  { id: "hot", title: "Чай & кофе", eyebrow: "Горячее", items: [
    { name: "Пуэр / Ганпаудер / Да Хун Пао", note: "порция", price: "500" },
    { name: "Авторский чай", note: "облепиха-имбирь, имбирный, чёрная смородина, фруктовый или холодный · чайник", price: "450" },
    { name: "Ассам / Эрл Грэй / Сенча", note: "чайник", price: "300" }, { name: "Молочный улун / чёрный с чабрецом", note: "чайник", price: "300" },
    { name: "Сибирский сбор / таёжный с шишками", note: "чайник", price: "300" }, { name: "Эспрессо", price: "200" }, { name: "Американо", price: "200" },
    { name: "Капучино", price: "300" }, { name: "Латте", price: "300" }, { name: "Раф", price: "350" },
  ]},
];

const categories = [
  ["all", "Всё"], ["signature", "Авторские"], ["classic", "Классика"], ["wine", "Вино"],
  ["spirits", "Крепкое"], ["beer", "Пиво"], ["soft", "Без алкоголя"], ["hot", "Чай & кофе"],
];

export function Menu() {
  const [active, setActive] = useState("all");
  const visible = useMemo(() => active === "all" ? sections : sections.filter((section) => section.id === active), [active]);

  return (
    <main>
      <header className="topbar">
        <a className="wordmark" href="#top" aria-label="Облака — наверх">Облака<span>ресторан · бар</span></a>
        <nav aria-label="Основная навигация"><a href="#menu">Меню</a><a href="#contacts">Контакты</a></nav>
        <a className="booking small" href="tel:+73422888189">Забронировать</a>
      </header>

      <section className="hero" id="top">
        <div className="orb one" /><div className="orb two" />
        <div className="hero-copy">
          <p className="kicker">Самый высокий ресторан & бар Перми</p>
          <h1>БЛИЖЕ<br/><i>К ОБЛАКАМ</i></h1>
          <p className="lead">Паназиатская и европейская кухня, коктейли и город с высоты шестого этажа.</p>
          <div className="hero-actions"><a className="booking" href="#menu">Смотреть меню</a><a className="link" href="https://vk.ru/oblaka159" target="_blank" rel="noreferrer">Мы ВКонтакте ↗</a></div>
        </div>
        <div className="hero-stamp"><span>6</span><p>этаж<br/>ул. Ленина, 88</p></div>
        <div className="scroll">Листайте вниз <b>↓</b></div>
      </section>

      <section className="menu-shell" id="menu">
        <div className="menu-title"><p>Барное меню · 18+</p><h2>ВЫБИРАЙ<br/><em>НАСТРОЕНИЕ</em></h2><span>₽</span></div>
        <div className="category-row" role="group" aria-label="Фильтр меню">
          {categories.map(([id, label]) => <button key={id} className={active === id ? "active" : ""} onClick={() => setActive(id)}>{label}</button>)}
        </div>
        <div className="menu-grid">
          {visible.map((section, index) => (
            <article className={`menu-card ${index % 3 === 1 ? "dark" : ""}`} key={section.id}>
              <div className="card-heading"><span>{section.eyebrow}</span><h3>{section.title}</h3></div>
              <div className="items">
                {section.items.map((item, itemIndex) => <div className="item" key={`${section.id}-${item.name}-${itemIndex}`}><div><h4>{item.name}</h4>{item.note && <p>{item.note}</p>}</div><strong>{item.price}</strong></div>)}
              </div>
            </article>
          ))}
        </div>
        <p className="price-note">Цены указаны в рублях. Информация о составе и аллергенах — у официанта. Продажа алкоголя лицам младше 18 лет запрещена.</p>
      </section>

      <section className="visit" id="contacts">
        <div><p className="kicker">Встретимся над городом</p><h2>ЗАБРОНИРОВАТЬ<br/><i>СТОЛ</i></h2></div>
        <div className="visit-info"><p><span>Адрес</span>Пермь, ул. Ленина, 88<br/>6 этаж</p><p><span>Режим работы</span>Вс–Чт 12:00–02:00<br/>Пт–Сб 12:00–05:00</p><a className="booking light" href="tel:+73422888189">+7 (342) 288-81-89</a></div>
      </section>

      <footer><a className="wordmark invert" href="#top">Облака<span>ресторан · бар</span></a><p>Пермь · 2026</p><div><a href="https://vk.ru/oblaka159" target="_blank" rel="noreferrer">ВКонтакте ↗</a><a href="https://t.me/oblaka_159" target="_blank" rel="noreferrer">Telegram ↗</a></div></footer>
    </main>
  );
}
