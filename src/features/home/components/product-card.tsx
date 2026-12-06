import { Heart, ShoppingCart, Star } from "lucide-react";
import Link from "next/link";
import type { FeaturedProduct } from "@/features/home/data/home-data";

function formatVnd(value: number) {
  return `${new Intl.NumberFormat("vi-VN").format(value)}₫`;
}

export function ProductCard({ product }: { product: FeaturedProduct }) {
  return (
    <article className="group overflow-hidden rounded-lg border border-line bg-white transition duration-200 hover:border-zinc-300 hover:shadow-soft">
      <Link href={`/products/${product.id}`} className="focus-ring block">
        <div className="relative flex h-[168px] items-center justify-center bg-[#FAFAFB] p-4 sm:h-[184px]">
          {product.badge && <span className="absolute left-3 top-3 rounded-sm bg-brand-accessible px-2 py-1 text-[10px] font-bold text-white">{product.badge}</span>}
          <div role="img" aria-label={product.name} className="h-full w-full bg-contain bg-center bg-no-repeat transition-transform duration-200 group-hover:scale-[1.03]" style={{ backgroundImage: `url('${product.image}')` }}/>
        </div>
        <div className="px-3 pb-3 pt-2 sm:px-4">
          <h3 className="line-clamp-2 min-h-10 text-xs font-bold leading-5 text-ink sm:text-sm">{product.name}</h3>
          <p className="mt-1 line-clamp-1 text-[10px] text-muted sm:text-[11px]">{product.specs}</p>
          <div className="mt-3 flex items-center gap-1 text-[10px] text-muted"><Star size={12} className="fill-amber-400 text-amber-500"/><span className="font-semibold text-ink">{product.rating}</span><span>({product.reviewCount} đánh giá)</span></div>
          <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="price text-sm font-extrabold text-brand-accessible sm:text-base">{formatVnd(product.price)}</span>
            {product.originalPrice && <span className="price text-[10px] text-zinc-400 line-through">{formatVnd(product.originalPrice)}</span>}
          </div>
        </div>
      </Link>
      <div className="flex items-center justify-between border-t border-line px-3 py-2.5 sm:px-4">
        <span className="inline-flex items-center gap-1.5 text-[10px] text-muted"><span className="size-2 rounded-full bg-amber-500"/>{product.availability}</span>
        <div className="flex items-center gap-1.5">
          <Link href="/contact" aria-label={`Liên hệ mua ${product.name}`} className="focus-ring inline-flex min-h-8 items-center gap-1 rounded-md bg-brand-accessible px-2.5 text-[10px] font-bold text-white hover:bg-[#9A3412] sm:px-3"><ShoppingCart size={12}/> Liên hệ</Link>
          <button type="button" aria-label={`Lưu ${product.name} vào danh sách yêu thích (chưa khả dụng)`} title="Yêu thích sẽ sớm khả dụng" className="focus-ring flex size-8 items-center justify-center rounded-md border border-line text-muted"><Heart size={15}/></button>
        </div>
      </div>
    </article>
  );
}
