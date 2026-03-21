import Hero from "@/components/sections/Hero";
import { Section, SectionHeader, Reveal } from "@/components/layout/Section";
import lakeImg from "@/assets/lake.jpg";
import heroImg from "@/assets/hero-home.jpg";

export default function AboutPage() {
  return (
    <>
      <Hero
        title="О хозяйстве"
        subtitle="Узнайте больше о нашем охотничьем и туристическом комплексе"
        image={lakeImg}
        compact
      />

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div>
              <SectionHeader title="История и традиции" className="text-left" />
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Охотничье хозяйство «Озерное» расположено в экологически
                  чистом районе Калужской области, в Медынском районе. Наши
                  угодья занимают более 82 000 гектаров живописной территории с
                  лесами, лугами, озёрами и реками.
                </p>
                <p>
                  Мы предлагаем нашим гостям организованную охоту на крупную и
                  мелкую дичь, комфортное проживание в рубленых домах и
                  коттеджах, конные прогулки, русские бани и множество других
                  развлечений.
                </p>
                <p>
                  Наша цель — предоставить гостям возможность насладиться
                  первозданной природой, не жертвуя при этом комфортом. Каждый
                  дом оснащён всем необходимым для уютного отдыха.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <img
              src={heroImg}
              alt="Территория хозяйства"
              className="rounded-lg shadow-luxury w-full h-[400px] object-cover"
            />
          </Reveal>
        </div>
      </Section>

      <Section className="bg-muted/50">
        <SectionHeader
          title="Наши ценности"
          subtitle="Что делает «Озерное» особенным"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: "🌿",
              title: "Экология",
              desc: "Бережное отношение к природе. Все наши угодья находятся в экологически чистом районе.",
            },
            {
              icon: "🏆",
              title: "Качество",
              desc: "Профессиональные егеря, комфортное проживание и высокий уровень сервиса.",
            },
            {
              icon: "❤️",
              title: "Традиции",
              desc: "Сохраняем традиции русской охоты и гостеприимства.",
            },
          ].map((item, i) => (
            <Reveal key={i} delay={i * 150}>
              <div className="bg-card rounded-lg p-8 shadow-card text-center">
                <span className="text-5xl block mb-4">{item.icon}</span>
                <h3 className="font-heading text-xl font-semibold mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
