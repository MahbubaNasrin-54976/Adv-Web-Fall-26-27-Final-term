import Link from "next/link";
import ProductCategoryId from "./ProductCategoryId";
import ProductPrice from "./ProductPrice";
import ProductStatus from "./ProductStatus";
import ProductStock from "./ProductStock";

export default function ProductCard({product}:{product:Product;})
{
    return(
        <articlecassName={styles.card}>
          <h2>{product.name}</h2>
          <ProductCategoryId categoryId={product.categoryId}></ProductCategoryId>
          <ProductPrice price={product.price}></ProductPrice>
          <ProductStock stock={product.stock}></ProductStock>
          <ProductStatus isActive={product.isActive}></ProductStatus>
       <p>
        <article>
            <Link href={`/products/${product.id}`}>View Details</Link>
       </article>
         </p>
    
    )
}