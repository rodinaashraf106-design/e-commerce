import Image from "next/image";
import Link from "next/link";
import { FaStar,FaRegStar, FaStarHalfAlt} from "react-icons/fa";
import { AddToCartButton, WishlistButton } from "@/app/_components/Product/CardButtons";
import { TfiReload } from "react-icons/tfi";
import { FaEye } from "react-icons/fa";
import { Button } from "@/components/ui/button";

export interface Subcategory {
  _id: string;
  name: string;
  slug: string;
  category: string;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

export interface Brand {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

export interface Product {
  sold: number;
  images: string[];
  subcategory: Subcategory[];
  ratingsQuantity: number;
  _id: string;
  title: string;
  slug: string;
  description: string;
  quantity: number;
  price: number;
  priceAfterDiscount?: number;
  imageCover: string;
  category: Category;
  brand: Brand;
  ratingsAverage: number;
  createdAt: string;
  updatedAt: string;
  id: string;
}
export default async function Home() {

   async function getAllProducts():Promise<Product[]|null>{
    try{
      const res = await fetch ("https://ecommerce.routemisr.com/api/v1/products")
      const data = await res.json();
      console.log("dotyy",data)
      return data.data

    }
    catch (err){
    return null;
    }
  }

  const allproducts = await getAllProducts();

  return (
    <>
   <header className="relative w-full h-[400px] mb-[32]">
  <Image
    src="/assets/Vegetable-Garden.jpg"
    alt="Cover"
    fill
    className="object-cover"
    priority
  />
   <div className="absolute inset-0 bg-gradient-to-r from-green-500/90 via-green-500/70 to-green-500/40"></div>
   <div className="absolute inset-0 flex items-center px-16">
    <div className="text-white">
      <h1 className="text-4xl font-bold font-exo text-[30px] leading-[36px] font-bold">
        Fresh Products Delivered
        <br />
        to your Door
      </h1>

      <p className="mt-3 font-exo text-base leading-[var(--spacing-s-plus)] font-medium tracking-normal align-middle">Get 20% off your first order</p>
    </div>
  </div>
  <div> <Button variant="outline">Button</Button>
  <Button variant="outline">Button</Button>  </div>
</header>
    <div className="grid grid-cols-1 gap-4 md:grid-cols-4 lg:grid-cols-5 w-[90%] m-auto">
      {allproducts?.map((product) => {

        const rating = product.ratingsAverage ?? 0;

        const fullStars = Math.floor(rating);
        const hasHalfStar = rating - fullStars >= 0.5;

        return (
          <div
            key={product._id}
            className="bg-white shadow-lg rounded-lg p-4 relative border border-solid border-[#E5E7EB] transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-2xl"
          >

            {product.imageCover && (
              <Link href={`/products/${product._id}`}>
                <Image
                  src={product.imageCover}
                  alt={product.title}
                  width={300}
                  height={400}
                  className="w-full h-[250px] object-contain"
                />
              </Link>
            )}

            <div className="flex flex-col">
              <span className="font-[family-name:var(--font-exo)] line-clamp-2 text-[12px] leading-[16px] mt-1 tracking-normal text-[#6A7282]">
                {product.category.name}
              </span>

              <span className="font-[family-name:var(--font-exo)] line-clamp-2 text-[16px] leading-6 tracking-normal text-[#364153]">
                <Link href={`/products/${product._id}`}>{product.title}</Link>
              </span>
            </div>

            <div className="flex gap-1 items-center">
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star}>
                  {star <= fullStars ? (
                    <FaStar className="text-yellow-400" />
                  ) : star === fullStars + 1 && hasHalfStar ? (
                    <FaStarHalfAlt className="text-yellow-400" />
                  ) : (
                    <FaRegStar className="text-gray-300" />
                  )}
                </span>
              ))}

              <span className="font-medium text-[12px] leading-[16px] font-[family-name:var(--font-exo)] text-[#6A7282]">
                {rating} ({product.ratingsQuantity})
              </span>
            </div>

            <div className="flex justify-between items-center">

              {product.priceAfterDiscount?  <div className="font-[family-name:var(--font-exo)] font-bold text-[18px] leading-[28px] text-[#16A34A]  pt-3">
                {product.priceAfterDiscount} EGP
                <div className=" line-through font-[family-name:var(--font-exo)] font-medium text-[14px] leading-[20px] tracking-normal align-middle line-through text-[#6A7282]">{product.price} EGP</div>
              </div>
              : <div className="font-[family-name:var(--font-exo)] font-bold text-[18px] leading-[28px] text-[#1E2939] pt-3">
                {product.price} EGP
              </div>  }

              <AddToCartButton productId={product._id} />
            </div>

            <div className="absolute bg-white top-4 right-2 w-[32px] h-[32px] rounded-full shadow-[0px_1px_2px_-1px_#0000001A,0px_1px_3px_0px_#0000001A] p-2">
              <WishlistButton productId={product._id} />
            </div>

            <div className="absolute bg-white top-14 right-2 w-[32px] h-[32px] rounded-full shadow-[0px_1px_2px_-1px_#0000001A,0px_1px_3px_0px_#0000001A] p-2">
              <TfiReload className="w-[16px] h-[14px] text-[#4A5565] hover:text-[#16A34A]" />
            </div>

            <div className="absolute bg-white top-24 right-2 w-[32px] h-[32px] rounded-full shadow-[0px_1px_2px_-1px_#0000001A,0px_1px_3px_0px_#0000001A] p-2">
              <Link href={`/products/${product._id}`}>
                <FaEye className="w-[16px] h-[14px] text-[#4A5565] hover:text-[#16A34A]" />
              </Link>
            </div>
          </div>
        );
      })}
    </div>
    </>
  );}