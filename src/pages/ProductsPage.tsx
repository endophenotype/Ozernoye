import { useState, useEffect, useCallback } from "react";
import Hero from "@/components/sections/Hero";
import { Section, SectionHeader, Reveal } from "@/components/layout/Section";
import productsImg from "@/assets/products.jpg";
import heroImg from "@/assets/hero-home.jpg";
import horsesImg from "@/assets/horses.jpg";
import lakeImg from "@/assets/lake.jpg";
import product1 from "@/assets/AgriculturalProducts/products1.jpg";
import product2 from "@/assets/AgriculturalProducts/products2.jpg";
import product3 from "@/assets/AgriculturalProducts/products3.jpg";
import product4 from "@/assets/AgriculturalProducts/products4.jpg";
import product5 from "@/assets/AgriculturalProducts/products5.jpg";
import product6 from "@/assets/AgriculturalProducts/products6.jpg";
import product7 from "@/assets/AgriculturalProducts/products7.jpg";
import product8 from "@/assets/AgriculturalProducts/products8.jpg";
import product9 from "@/assets/AgriculturalProducts/products9.jpg";
import product10 from "@/assets/AgriculturalProducts/products10.jpg";
import product11 from "@/assets/AgriculturalProducts/products11.png";
import product12 from "@/assets/AgriculturalProducts/products12.jpg";
import product13 from "@/assets/AgriculturalProducts/products13.jpg";
import product14 from "@/assets/AgriculturalProducts/products14.jpg";
import product15 from "@/assets/AgriculturalProducts/products15.jpg";
import product16 from "@/assets/AgriculturalProducts/products16.jpg";
import product17 from "@/assets/AgriculturalProducts/products17.jpeg";
import product18 from "@/assets/AgriculturalProducts/products18.jpg";
import product19 from "@/assets/AgriculturalProducts/products19.jpeg";
import product20 from "@/assets/AgriculturalProducts/products20.jpg";
import product21 from "@/assets/AgriculturalProducts/products21.jpg";
import product22 from "@/assets/AgriculturalProducts/products22.jpg";
import product23 from "@/assets/AgriculturalProducts/products23.jpg";
interface Product {
  name: string;
  price: string;
  image: string;
}

const products: Product[] = [
  { name: "Гусь", price: "600 руб./кг.", image: product1 },
  { name: "Утка домашняя", price: "550 руб./кг.", image: product2 },
  { name: "Куры бройлерные", price: "370 руб./кг.", image: product3 },
  { name: "Цесарка", price: "600 руб./кг.", image: product4 },
  { name: "Фазан тушка", price: "1 000 руб./кг.", image: product5 },
  { name: "Индюк", price: "500 руб./кг.", image: product6 },
  { name: "Перепелка", price: "1 250 руб./кг.", image: product7 },
  { name: "Мякоть говядина кг.", price: "950 руб.", image: product8 },
  { name: "Вырезка говядина кг.", price: "1 600 руб.", image: product9 },
  { name: "Ребра говядина кг.", price: "650 руб.", image: product10 },
  { name: "Фарш говяжий кг.", price: "650 руб.", image: product11 },
  { name: "Язык говяжий кг.", price: "1 100 руб.", image: product12 },
  { name: "Печень говяжья кг.", price: "300 руб.", image: product13 },
  { name: "Сердце говяжье кг.", price: "300 руб.", image: product14 },
  { name: "Молоко л.", price: "140 руб.", image: product15 },
  { name: "Творог кг.", price: "600 руб.", image: product16 },
  { name: "Сливки высокожирные кг.", price: "1 200 руб.", image: product17 },
  { name: "Масло сливочное кг.", price: "1 800 руб.", image: product18 },
  { name: "Сметана кг.", price: "1 000 руб.", image: product19 },
  { name: "Сыр брынза шт.", price: "1 000 руб.", image: product20 },
  { name: "Яйцо куриное 1 десяток", price: "150 руб.", image: product21 },
  { name: "Яйцо перепелиное 1 десяток", price: "100 руб.", image: product22 },
  { name: "Яйцо цесарки 1 десяток", price: "200 руб.", image: product23 },
];

const farmImages = [
  productsImg,
  heroImg,
  horsesImg,
  lakeImg,
  productsImg,
  heroImg,
  horsesImg,
];

export default function ProductsPage() {
  const [slideIndex, setSlideIndex] = useState(0);

  const visibleCount = 3;
  const totalSlides = Math.max(1, farmImages.length - visibleCount + 1);

  const nextSlide = useCallback(
    () => setSlideIndex((c) => (c + 1) % totalSlides),
    [totalSlides]
  );
  const prevSlide = useCallback(
    () => setSlideIndex((c) => (c - 1 + totalSlides) % totalSlides),
    [totalSlides]
  );

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <>
      <Hero
        title="С/Х Продукция"
        subtitle="Экологически чистые продукты собственного производства"
        image={productsImg}
        compact
      />

      <Section>
        <SectionHeader title="С/Х Продукция" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((p, i) => (
            <Reveal key={i} delay={(i % 4) * 80}>
              <div className="bg-card rounded-lg overflow-hidden shadow-card hover:shadow-luxury transition-all duration-300 hover:-translate-y-1 group">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 text-center">
                  <h3 className="font-heading text-sm font-semibold text-foreground mb-1">
                    {p.name}
                  </h3>
                  <p className="text-accent font-bold text-lg">{p.price}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-muted/50">
        <SectionHeader title="Ферма" />
        <div className="relative max-w-5xl mx-auto">
          <div className="overflow-hidden rounded-lg shadow-luxury">
            <div
              className="flex transition-transform duration-500"
              style={{
                transform: `translateX(-${slideIndex * (100 / farmImages.length)}%)`,
                width: `${(farmImages.length / visibleCount) * 100}%`,
              }}
            >
              {farmImages.map((img, i) => (
                <div
                  key={i}
                  className="px-2"
                  style={{ width: `${100 / farmImages.length}%` }}
                >
                  <img
                    src={img}
                    alt={`Ферма ${i + 1}`}
                    className="w-full h-[300px] object-cover rounded-lg"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
          <button
            onClick={prevSlide}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-card/80 backdrop-blur rounded-full flex items-center justify-center text-foreground hover:bg-card transition-colors shadow-lg text-xl"
          >
            ‹
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-card/80 backdrop-blur rounded-full flex items-center justify-center text-foreground hover:bg-card transition-colors shadow-lg text-xl"
          >
            ›
          </button>
        </div>
      </Section>
    </>
  );
}
