import { LuSearch } from "react-icons/lu";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../../../api/product-list";
import ProductCard from "../product-card";
import Pagination from "../../../components/pagination";
import Loader from "../../../components/loader";
import NoData from "../../../components/no-data";
import { useSearchParams } from "react-router";

export default function ProductList() {
  let [searchParams, setSearchParams] = useSearchParams();
  const page = searchParams.get("page");
  const category = searchParams.get("category");
  const search = searchParams.get("search");
  const params = {
    skip: (page - 1) * 10,
    limit: 10,
    category,
    search,
  };
  const { data, isLoading } = useQuery({
    queryKey: ["productList", page, category, search],
    queryFn: () => getProducts(params),
  });
  console.log(data);

  const onPageChange = (p) => {
    console.log("Page changed to:", p);
    const params = new URLSearchParams(searchParams);
    params.set("page", p);
    setSearchParams(params);
  };
  return (
    <div className="container">
      <div className="flex gap-1">
        <LuSearch fontSize={35} color="#8d929f" />
        <h1 className="text-3xl text-[#44454b] font-[600]">Filters</h1>
      </div>
      {isLoading ? (
        <Loader label="Loading products..." />
      ) : data?.products?.length > 0 ? (
        <>
          <div className=" mt-10 grid sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-y-2 gap-x-4">
            {data.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="flex mt-10 justify-center w-auto">
            <Pagination
              currentPage={Number(searchParams.get("page")) || 1}
              totalItems={data?.total}
              pageSize={data?.limit || 10}
              onPageChange={onPageChange}
            />
          </div>
        </>
      ) : (
        <NoData
          title="No products found"
          message="Try adjusting your filters or search."
        />
      )}
    </div>
  );
}
