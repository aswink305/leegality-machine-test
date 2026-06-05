import { FaStar } from "react-icons/fa";
import { Link } from "react-router";

export default function ProductCard({ product }) {
  return (
    <Link
      className="no-underline h-[350px] min-h-[300px]"
      to={`/product-details/${product?.id}`}
    >
      <div className="bg-[#fdfdfd] rounded-lg h-[350px] min-h-[300px] shadow-md p-4">
        <img
          src={product?.images[0]}
          alt={product?.name}
          className="w-full h-48 object-cover rounded-md mb-4"
        />
        <h5 className="text-md font-semibold text-[#31323b] mb-2">
          {product?.title}
        </h5>
        <div className="flex gap-2 items-center">
          <p className="text-gray-600 h-[5px] text-[#31323b] mb-4">
            ${product?.price?.toFixed(2)}
          </p>
          {[...Array(5)].map((_, index) => (
            <FaStar
              key={index}
              size={16}
              color={
                index < Math.round(product?.rating) ? "#f59e0b" : "#d1d5db"
              }
            />
          ))}
          <p className="text-gray-600 h-[5px] text-[#31323b] mb-4">
            ({product?.rating})
          </p>
        </div>
      </div>
    </Link>
  );
}
