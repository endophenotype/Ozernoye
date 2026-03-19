import { Link } from "react-router-dom";
import HeroSlider from "@/components/sections/HeroSlider";
import { Section, SectionHeader, Reveal } from "@/components/layout/Section";
import ServiceCard from "@/components/sections/ServiceCard";
import AccommodationCard from "@/components/sections/AccommodationCard";
import ActivityCard from "@/components/sections/ActivityCard";
import GalleryGrid from "@/components/sections/GalleryGrid";
import ReviewSlider from "@/components/sections/ReviewSlider";
import ReviewFormModal from "@/components/sections/ReviewFormModal";
import { Button } from "@/components/ui/button";
import { services, advantages } from "@/data/services";
import { accommodations } from "@/data/accommodations";
import { activities } from "@/data/services";

export default function HomePage() {
  return (
    <>
      <HeroSlider />

      {/* Advantages */}
      <Section>
        <SectionHeader title="Почему выбирают нас" subtitle="82 000 гектаров нетронутой природы Калужской области" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {advantages.map((adv, i) => (
            <Reveal key={i} delay={i * 100}>
              <div className="text-center group">
                <span className="text-4xl block mb-3 group-hover:scale-110 transition-transform duration-300">{adv.icon}</span>
                <h3 className="font-heading text-xl font-bold text-foreground mb-1">{adv.title}</h3>
                <p className="text-sm text-muted-foreground">{adv.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Services */}
      <Section className="bg-muted/50">
        <SectionHeader title="Наши услуги" subtitle="Всё для незабываемого отдыха на природе" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <ServiceCard key={s.id} {...s} index={i} />
          ))}
        </div>
      </Section>

      {/* Accommodation */}
      <Section>
        <SectionHeader title="Проживание" subtitle="Комфортное размещение в сердце природы" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {accommodations.slice(0, 4).map((a, i) => (
            <AccommodationCard key={a.id} item={a} index={i} />
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/accommodation">
            <Button variant="luxury" size="lg">Все варианты размещения</Button>
          </Link>
        </div>
      </Section>

      {/* Activities */}
      <Section className="bg-muted/50">
        <SectionHeader title="Активности" subtitle="Отдых для каждого — от охоты до прогулок по лесу" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {activities.slice(0, 8).map((a, i) => (
            <ActivityCard key={i} {...a} index={i} />
          ))}
        </div>
      </Section>

      {/* Gallery preview */}
      <Section>
        <SectionHeader title="Галерея" subtitle="Красота природы в каждом кадре" />
        <GalleryGrid limit={6} />
        <div className="text-center mt-10">
          <Link to="/gallery">
            <Button variant="luxury" size="lg">Вся галерея</Button>
          </Link>
        </div>
      </Section>

      {/* Reviews */}
      <Section className="bg-muted/50">
        <SectionHeader title="Отзывы гостей" subtitle="Что говорят о нас те, кто уже побывал" />
        <ReviewSlider />
        <div className="text-center mt-8">
          <ReviewFormModal />
        </div>
      </Section>

      {/* CTA */}
      <Section dark>
        <div className="text-center max-w-2xl mx-auto">
          <SectionHeader
            title="Готовы к незабываемому отдыху?"
            subtitle="Свяжитесь с нами для бронирования"
            light
          />
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contacts">
              <Button variant="hero" size="xl">Забронировать</Button>
            </Link>
            <a href="tel:+79109113219">
              <Button variant="heroOutline" size="xl">+7 (910) 911-32-19</Button>
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
