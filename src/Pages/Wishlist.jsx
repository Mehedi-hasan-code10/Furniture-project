import React, { useEffect, useState } from 'react';

const Wishlist = () => {

    const [wishlist, setWishlist] = useState([])
    const [shortOrder, setShortOrder] = useState('none')
    useEffect(() => {
        const savedList = JSON.parse(localStorage.getItem('wishlist'))
        if(savedList){
            setWishlist(savedList)
        }
    },[])


    const shortedItem = () => {
        if (shortOrder === 'price-asc') {
            return [...wishlist].sort((a, b) => a.price - b.price)
        }
        else if (shortOrder === 'price-desc') {
            return [...wishlist].sort((a, b) => b.price - a.price)
        }
        else {
            return wishlist
        }
    }





    return (
        <div>
              <div className='flex justify-between items-center mb-6'>
                <h1 className='text-3xl font-semibold'> Wishlist
                    <span className='text-xs text-gray-400' >   {wishlist.length} Products Found</span></h1>
                
                
                <label>
                     <select
            className='select select-bordered'
            value={shortOrder}
            onChange={e => setShortOrder(e.target.value)}
          >
            <option value='none'>Sort by price</option>
            <option value='price-asc'>Low-&gt;High</option>
            <option value='price-desc'>High-&gt;Low</option>
          </select>
        </label>

             
            </div>


            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                {
                    shortedItem().map(p =>
                        <div className="card bg-base-100 w-96 shadow-sm">
  <figure>
    <img
      src={p.image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{p.name}</h2>
    <p>${p.price}</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary">Remove</button>
    </div>
  </div>
</div>
                        



                    )
                }
            </div>




  </div>
    );
};

export default Wishlist;