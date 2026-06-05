import { Helmet } from "react-helmet";
import ProductList from "../../section/product-list/view/product-list";

export default function ProductListPage() {
  return (
    <>
      <Helmet>
        <title>Product List</title>
      </Helmet>
      <ProductList />
    </>
  );
}
