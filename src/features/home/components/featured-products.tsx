import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { featuredProducts } from "@/features/home/data/home-data";
import { ProductCard } from "@/features/home/components/product-card";

export function FeaturedProducts() {
  return (
    <section id="featured" className="py-7 sm:py-8">
      <Container>
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="border-l-[3px] border-brand pl-3 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">Sản phẩm nổi bật</h2>
          <Link href="/products" className="focus-ring inline-flex items-center gap-1 text-xs font-semibold text-ink hover:text-brand-accessible">Xem tất cả sản phẩm <ArrowRight size={14}/></Link>
        </div>
        <p className="mb-4 rounded-md bg-orange-50 px-3 py-2 text-[11px] text-orange-900">Sản phẩm và giá bên dưới là dữ liệu minh họa giao diện, chưa phải giá hoặc tồn kho thực tế.</p>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {featuredProducts.map(product => <ProductCard key={product.id} product={product}/>)}
        </div>
      </Container>
    </section>
  );
}
