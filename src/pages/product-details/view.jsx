import { Helmet } from "react-helmet";
import ProductDetails from "../../section/product-details/view/product-details";

export default function ProductDetailsPage() {
 
  return (
    <>
      <Helmet>
        <title>Product Details</title>
      </Helmet>
      <ProductDetails />
    </>
  );
}
