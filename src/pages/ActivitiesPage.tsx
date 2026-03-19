import Hero from "@/components/sections/Hero";
import { Section, SectionHeader } from "@/components/layout/Section";
import ActivityCard from "@/components/sections/ActivityCard";
import { activities } from "@/data/services";
import horsesImg from "@/assets/horses.jpg";

export default function ActivitiesPage() {
  return (
    <>
      <Hero
        title="Активности"
        subtitle="Разнообразный досуг для каждого гостя"
        image={horsesImg}
        compact
      />
      <Section>
        <SectionHeader title="Чем заняться" subtitle="Отдых на любой вкус — от активного до расслабляющего" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {activities.map((a, i) => (
            <ActivityCard key={i} {...a} index={i} />
          ))}
        </div>
      </Section>
    </>
  );
}
