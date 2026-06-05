import { useQuery } from "@tanstack/react-query";
import { GrLinkPrevious } from "react-icons/gr";
import { useNavigate, useParams } from "react-router";
import { getProductDetails } from "../../../api/product-details";
import Pagination from "../../../components/pagination";
import Loader from "../../../components/loader";
import NoData from "../../../components/no-data";
import { useState } from "react";
import { FaStar } from "react-icons/fa";

export default function ProductDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [currentImage, setCurrentImage] = useState(0);
  const { data: details, isLoading } = useQuery({
    queryKey: ["productDetails", id],
    queryFn: () => getProductDetails(id),
    enabled: !!id,
  });

  if (isLoading) {
    return <Loader label="Loading product..." className="min-h-[60vh]" />;
  }

  if (!details?.id) {
    return (
      <NoData
        title="Product not found"
        message="This product may have been removed."
        className="min-h-[60vh]"
      />
    );
  }

  return (
    <div className="container py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="border-r border-[#00000013] md:pr-10">
          <div className="relative  rounded-lg p-4">
            <button
              onClick={() => navigate(-1)}
              className="absolute top-4 left-4 z-10 px-4 py-2 bg-white/90 backdrop-blur-sm border border-[#00000024] text-[#737a89] rounded-md flex items-center gap-2 shadow-sm hover:bg-white"
            >
              <GrLinkPrevious />
              Back
            </button>

            <img
              src={details?.images?.[currentImage]}
              alt={details?.title}
              className="w-full h-[450px] object-contain"
            />
          </div>

          <div className="flex justify-center mt-6">
            <Pagination
              currentPage={currentImage + 1}
              totalItems={details?.images?.length || 0}
              pageSize={1}
              onPageChange={(page) => setCurrentImage(page - 1)}
            />
          </div>
        </div>

        {/* Right Section */}
        <div>
          <h1 className="text-2xl font-bold text-[#31323b]">
            {details?.title}
          </h1>

          <div className="mt-4 flex w-auto gap-3 items-center">
            <span className="text-3xl font-bold text-[#000000b3]">
              ${details?.price}
            </span>
            <div className="flex gap-1 items-center">
              {[...Array(5)].map((_, index) => (
                <FaStar
                  key={index}
                  size={16}
                  color={
                    index < Math.round(details?.rating) ? "#f59e0b" : "#d1d5db"
                  }
                />
              ))}
              <p className="text-gray-600 h-[5px] text-[14px] text-[#31323b] mb-4">
                ({details?.rating})
              </p>
            </div>
          </div>
          <p className=" font[300] mt-3">
            <span className="font-[500]">Brand:</span>
            <span className="text-gray-500">{details?.brand}</span>
          </p>
          <p className=" font-[300] mt-1">
            <span className="font-[500]">Category:</span>{" "}
            <span className="text-gray-500">{details?.category}</span>
          </p>
          <div className="border-b mt-4 border-gray-200" />
          <div className="mt-4">
            <h1 className="text-xl font-[500] text-[#31323b]">Description</h1>
            <p className="mt-2 text-gray-500 leading-7">
              {details?.description}
            </p>
          </div>
          <div className="border-b mt-4 border-gray-200" />

          <div className="mt-4">
            <h1 className="text-xl font-[500] text-[#31323b]">Reviews</h1>
            {details?.reviews?.length > 0 &&
              details?.reviews?.map((review) => (
                <div className="mt-2.5" key={review.id}>
                  <div className="mt-4 flex w-auto gap-5 items-center">
                    <span className="text-md font-bold text-[#000000b3]">
                      {review?.reviewerName}
                    </span>
                    <div className="flex gap-1 items-center">
                      {[...Array(5)].map((_, index) => (
                        <FaStar
                          key={index}
                          size={16}
                          color={
                            index < Math.round(review?.rating)
                              ? "#f59e0b"
                              : "#d1d5db"
                          }
                        />
                      ))}
                      <p className="text-gray-600 h-[5px] text-[14px] text-[#31323b] mb-4">
                        ({review?.rating})
                      </p>
                    </div>
                  </div>
                  <p className="mt-2 text-gray-500 leading-7">
                    {review?.comment}
                  </p>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
