import Hero from "@/components/sections/Hero";
import { Section, SectionHeader, Reveal } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const vacancies = [
  { title: "Егерь", desc: "Опыт работы от 3 лет. Знание охотничьего дела, навыки ориентирования в лесу.", type: "Полная занятость" },
  { title: "Повар", desc: "Опыт работы в ресторане. Умение готовить блюда из дичи. Знание русской кухни.", type: "Полная занятость" },
  { title: "Администратор", desc: "Коммуникабельность, знание ПК, опыт работы в гостиничном бизнесе.", type: "Полная занятость" },
  { title: "Конюх", desc: "Любовь к животным, опыт работы с лошадьми, физическая выносливость.", type: "Полная занятость" },
];

export default function VacanciesPage() {
  return (
    <>
      <Hero title="Вакансии" subtitle="Станьте частью нашей команды" compact />

      <Section>
        <SectionHeader title="Открытые позиции" subtitle="Мы ищем увлечённых профессионалов" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {vacancies.map((v, i) => (
            <Reveal key={i} delay={i * 100}>
              <div className="bg-card rounded-lg p-6 shadow-card">
                <span className="text-xs font-medium bg-accent/10 text-accent px-2 py-1 rounded-full">{v.type}</span>
                <h3 className="font-heading text-xl font-semibold mt-3 mb-2">{v.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{v.desc}</p>
                <Link to="/contacts">
                  <Button variant="hero" size="sm">Откликнуться</Button>
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
