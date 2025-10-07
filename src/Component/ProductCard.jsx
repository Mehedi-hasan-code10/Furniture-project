import React from 'react';
import { Link } from 'react-router';

const ProductCard = ({ product }) => {
    const {name,image,price,category,id} = product;

    return (
       <div className="card border bg-base-100 w-[300px] shadow-sm">
  <figure>
    <img className='h-60 w-full p-2'
      src={image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{name}</h2>
                <p>price:${price}</p>
                <p>category:{category}</p>
    <div className="card-actions justify-end">
                   
     <Link to={`/products/${id}`} className="btn btn-primary"> View Details</Link>
    </div>
  </div>
</div>
    );
};

export default ProductCard;