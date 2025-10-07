import React from 'react';
import { useParams } from 'react-router';
import useProducts from '../Hooks/useProducts';

const ProductsDetailsPage = () => {

    const { id } = useParams();
    const {products,loading,}=useProducts();
   const product = products.find(p => p.id === Number(id))

  
    if (loading) {
        return <div>Loading...</div>;
    }

    const { name, image, category, price, description } = product || {}
    

        const handleAddToWishList = () => {
      const existingList = JSON.parse(localStorage.getItem('wishlist'))
      let updatedList = []
      if (existingList) {
        const isDuplicate = existingList.some(p => p.id === product.id)
        if (isDuplicate) return alert('Sorry vai')
        updatedList = [...existingList, product]
      } else {
        updatedList.push(product)
      }
      localStorage.setItem('wishlist', JSON.stringify(updatedList))
    }


    return (
       

            <div className='card bg-base-100 border shadow-sm'>
      <figure className='h-84 overflow-hidden'>
        <img className='w-full object-cover' src={image} alt='Shoes' />
      </figure>
      <div className='card-body'>
        <h2 className='card-title'>{name}</h2>
        <p>{description}</p>
        <p>Category: {category}</p>
        <p>Price: ${price}</p>
        <div className='card-actions justify-end'>
                    <button onClick={handleAddToWishList} className='btn btn-primary'>
                        Add to wishlist</button>
                    {/* <button onClick={()=>handleAddToWishList(p.id)} className='btn btn-primary'>
                        Add to wishlist</button> */}
        </div>
      </div>
    </div>


    );
};

export default ProductsDetailsPage;