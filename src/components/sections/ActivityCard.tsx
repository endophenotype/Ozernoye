import { Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";

interface ActivityCardProps {
  title: string;
  description: string;
  image: string;
  link: string;
  index: number;
}

export default function ActivityCard({ title, description, image, link, index }: ActivityCardProps) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <Link to={link}>
      <div
        ref={ref}
        className={cn(
          "group relative overflow-hidden rounded-lg h-64 cursor-pointer transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}
        style={{ transitionDelay: `${index * 80}ms` }}
      >
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="absolute inset-0 flex flex-col justify-end p-6">
          <h3 className="font-heading text-xl font-bold text-card mb-1 group-hover:text-accent transition-colors">
            {title}
          </h3>
          <p className="text-card/80 text-sm">{description}</p>
        </div>
      </div>
    </Link>
  );
}
