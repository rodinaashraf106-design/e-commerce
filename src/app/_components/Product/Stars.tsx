import { FaStar, FaRegStar, FaStarHalfAlt } from "react-icons/fa";

export default function Stars({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.5;

  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star}>
          {star <= fullStars ? (
            <FaStar className="text-yellow-400" size={13} />
          ) : star === fullStars + 1 && hasHalfStar ? (
            <FaStarHalfAlt className="text-yellow-400" size={13} />
          ) : (
            <FaRegStar className="text-gray-300" size={13} />
          )}
        </span>
      ))}
    </div>
  );
}
