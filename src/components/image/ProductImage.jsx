import React from 'react';
import { ProductStyleImages } from 'react-product-style-images';
const ProductImage = ({ styleNumber }) => {
  if (!styleNumber) return null;
  return (
    <div>
      <ProductStyleImages
        styleNumbers={[styleNumber]}
        imageCount={1}
        width="220px"
        height="220px"
      />
    </div>
  );
};

export default ProductImage;
