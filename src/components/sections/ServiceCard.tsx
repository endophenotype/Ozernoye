import { Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
  link: string;
  index: number;
}

export default function ServiceCard({ title, description, icon, link, index }: ServiceCardProps) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <Link to={link}>
      <div
        ref={ref}
        className={cn(
          "group bg-card rounded-lg p-6 shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-2 cursor-pointer border border-transparent hover:border-accent/20",
          isVisible
            ? "opacity-100 translate-y-0 h-48"
            : "opacity-0 translate-y-8",
        )}
        style={{ transitionDelay: `${index * 100}ms` }}
      >
        <span className="text-4xl block mb-4 group-hover:scale-110 transition-transform duration-300">
          {icon}
        </span>
        <h3 className="font-heading text-xl font-semibold mb-2 group-hover:text-accent transition-colors">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed">
          {description}
        </p>
      </div>
    </Link>
  );
}
