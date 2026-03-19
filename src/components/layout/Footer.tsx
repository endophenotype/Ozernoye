import { Link } from "react-router-dom";

const footerLinks = [
  {
    title: "Навигация",
    links: [
      { label: "Главная", path: "/" },
      { label: "О хозяйстве", path: "/about" },
      { label: "Охота", path: "/hunting" },
      { label: "Проживание", path: "/accommodation" },
    ],
  },
  {
    title: "Услуги",
    links: [
      { label: "Цены", path: "/prices" },
      { label: "Активности", path: "/activities" },
      { label: "Кафе", path: "/cafe" },
      { label: "Аренда", path: "/rental" },
    ],
  },
  {
    title: "Информация",
    links: [
      { label: "Галерея", path: "/gallery" },
      { label: "Вакансии", path: "/vacancies" },
      { label: "С/Х Продукция", path: "/products" },
      { label: "Контакты", path: "/contacts" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-2xl font-bold mb-4">Озерное</h3>
            <p className="text-primary-foreground/70 text-sm leading-relaxed mb-6">
              Охотничье и туристическое хозяйство в живописной природе Калужской области. 82 000 гектаров нетронутой природы.
            </p>
            <div className="space-y-2 text-sm text-primary-foreground/80">
              <p>📞 +7 (910) 911-32-19</p>
              <p>✉️ info@ozernoe-hunt.ru</p>
              <p>📍 Калужская обл., Медынский р-н, д. Озерное</p>
            </div>
          </div>

          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="font-heading text-lg font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-sm text-primary-foreground/70 hover:text-accent transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-primary-foreground/50">
            © {new Date().getFullYear()} Охотничье хозяйство «Озерное». Все права защищены.
          </p>
          <p className="text-sm text-primary-foreground/50">
            Калужская область, Медынский район
          </p>
        </div>
      </div>
    </footer>
  );
}
