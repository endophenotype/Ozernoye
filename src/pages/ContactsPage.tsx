import Hero from "@/components/sections/Hero";
import { Section, SectionHeader, Reveal } from "@/components/layout/Section";
import ContactForm from "@/components/sections/ContactForm";

export default function ContactsPage() {
  return (
    <>
      <Hero
        title="Контакты"
        subtitle="Свяжитесь с нами для бронирования или вопросов"
        compact
      />

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <SectionHeader title="Свяжитесь с нами" className="text-left" />
            <div className="space-y-6 mb-8">
              <Reveal>
                <div className="bg-card rounded-lg p-6 shadow-card">
                  <h3 className="font-heading text-lg font-semibold mb-2">📞 Телефон</h3>
                  <a href="tel:+79109113219" className="text-accent hover:underline text-lg font-medium">
                    +7 (910) 911-32-19
                  </a>
                </div>
              </Reveal>
              <Reveal delay={100}>
                <div className="bg-card rounded-lg p-6 shadow-card">
                  <h3 className="font-heading text-lg font-semibold mb-2">✉️ Email</h3>
                  <a href="mailto:info@ozernoe-hunt.ru" className="text-accent hover:underline">
                    info@ozernoe-hunt.ru
                  </a>
                </div>
              </Reveal>
              <Reveal delay={200}>
                <div className="bg-card rounded-lg p-6 shadow-card">
                  <h3 className="font-heading text-lg font-semibold mb-2">📍 Адрес</h3>
                  <p className="text-muted-foreground">Калужская область, Медынский район, деревня Озерное</p>
                </div>
              </Reveal>
            </div>
          </div>

          <div>
            <SectionHeader title="Напишите нам" className="text-left" />
            <ContactForm />
          </div>
        </div>
      </Section>

      {/* Как добраться */}
      <Section className="bg-muted/50">
        <SectionHeader title="Как добраться" />
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <div className="bg-card rounded-lg p-8 shadow-card">
              <p className="text-muted-foreground leading-relaxed">
                Вы едете по Киевскому шоссе до указателя на Боровск, это за г. Нара 53км. от МКАД. Въезжаете в Калужскую область. Проезжаете мотель «Дуглас», от указателя Боровск поворачиваете направо, далее до перекрестка и снова поворачиваете направо. Проезжаете мимо поселка Ермолино. Далее поворачиваете налево. Внимание! Следите за скоростью, где знак «слепые пешеходы», часто стоят ДПС. Слева от Вас будет Свято-Пафнутьев Боровский Монастырь. Вам прямо. Проезжаете поселок «Роща», осторожно извилистая дорога (знаки стоят). Перед Боровском справа — заправка ТНК. После моста через р. Протва дорога идет в гору. Слева церковь, справа дом с росписями — Вам прямо. Справа будет памятник павшим во время Великой Отечественной, слева площадь, Вам прямо. Осторожно! После спуска крутой поворот. Далее все время прямо никуда не сворачивая по асфальтовой дороге. Будьте внимательны! Дорога хоть и асфальтовая, но с ухабами, а проезжая через деревни сильно разбита. Будете проезжать следующие населенные пункты: Тишнево, Коростелево, Федорино, Дылдино. На перекрестке в д.Коростелево надо ехать по главной дороге налево.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Map */}
      <Section className="!py-0">
        <div className="h-[450px] rounded-lg overflow-hidden shadow-luxury">
          <iframe
            src="https://yandex.ru/map-widget/v1/?ll=35.85%2C54.95&z=10&l=map"
            width="100%"
            height="100%"
            frameBorder="0"
            title="Карта"
            loading="lazy"
          />
        </div>
      </Section>
    </>
  );
}
