import Image from "next/image";
import Link from "next/link";
import { ProductType } from "@/api/Types";

import HandleAddCard from "@/app/_Components/HandleAddCard/HandleAddCard";
import HandleAddWishlist from "@/app/wishlist/HandleAddWhishlist";

type Props = {
  product: ProductType;
};

export default function ProductCard({ product }: Props) {
  return (
    <Link
      href={`/productdetails/${product._id}`}
      className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
    >
      {/* 🖼️ Image */}
      <div className="relative mb-3 h-52 w-full overflow-hidden rounded-xl bg-slate-100">
        <Image
          src={product.imageCover}
          alt={product.title}
          fill
          className="object-contain transition duration-300 group-hover:scale-105"
        />
      </div>

      {/* 📝 Info */}
      <div className="mb-3">
        <h3 className="text-sm font-semibold text-slate-800 mb-1 line-clamp-2">
          {product.title}
        </h3>

        <p className="text-xs text-slate-500 mb-1">
          {product.category?.name}
        </p>

        <span className="font-bold text-slate-900">
          {product.priceAfterDiscount ?? product.price} EGP
        </span>
      </div>

      {/* ❤️ + 🛒 Actions */}
      <div className="mt-auto flex items-center gap-2">
        
        {/* ❤️ Wishlist */}
        <HandleAddWishlist id={product._id} />

        {/* 🛒 Add to Cart */}
        <HandleAddCard
          id={product._id}
          className="flex-1 h-10 rounded-xl bg-emerald-600 text-white font-semibold transition hover:bg-emerald-700"
        >
          Add to Cart
        </HandleAddCard>

      </div>
    </Link>
  );
}