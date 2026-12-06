import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { homeCategories } from "@/features/home/data/home-data";

export function CategorySection() {
  return (
    <section id="categories" className="py-5 sm:py-6">
      <Container className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {homeCategories.map((category) => (
          <Link key={category.name} href={category.href} className="focus-ring group relative flex min-h-[104px] items-center overflow-hidden rounded-lg border border-line bg-white px-4 py-4 transition-colors duration-150 hover:border-brand/50">
            <div className="relative z-10 max-w-[62%]">
              <h2 className="font-display text-base font-bold tracking-tight text-ink">{category.name}</h2>
              <p className="mt-1 text-xs text-muted">{category.description}</p>
              <span className="mt-3 inline-flex size-7 items-center justify-center rounded-full border border-line text-ink transition group-hover:border-brand group-hover:bg-brand group-hover:text-white"><ArrowRight size={14}/></span>
            </div>
            <div role="img" aria-label={category.name} className="absolute inset-y-0 right-0 w-[48%] bg-contain bg-right bg-no-repeat transition-transform duration-200 group-hover:scale-105" style={{ backgroundImage: `url('${category.image}')`, backgroundPosition: category.imagePosition ?? "center" }}/>
          </Link>
        ))}
      </Container>
    </section>
  );
}
