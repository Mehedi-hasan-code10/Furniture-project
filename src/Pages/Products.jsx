import React, { useState } from 'react';
import useProducts from '../Hooks/useProducts';

import ProductCard from '../Component/ProductCard';

const Products = () => {
     const { products } = useProducts();
      const [search, setSearch] = useState('');
    
   
    
    const term = search.trim().toLocaleLowerCase()
  const searchedProducts = term
    ? products.filter(product =>
        product.name.toLocaleLowerCase().includes(term)
      )
    : products

  
    return (
       <div>
            <div className='flex justify-between items-center mb-6'>
                <h1 className='text-3xl font-semibold'>All Products <span className='text-xs text-gray-400'>{searchedProducts.length} Products Found</span></h1>
                
                <label className="input">

                    <input
                        value={search}
                        onChange={e => setSearch(e.target.value)} type="text" placeholder="Search" />
</label>
             
            </div>
            <div className= 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
              
                {
                    searchedProducts.map(product => (
                        <ProductCard product={product} key={product.id}></ProductCard>
                    ))
                }
                
                  
          </div>
        </div>
    );
};

export default Products;







// import React, { useState } from 'react';
// import useProducts from '../Hooks/useProducts';
// import ProductCard from '../Component/ProductCard';

// const Products = () => {
//   const { products } = useProducts();
//   const [search, setSearch] = useState('');

//   const term = search.trim().toLowerCase();
//   const searchedProducts = term
//     ? products.filter(product =>
//         product.name.toLowerCase().includes(term)
//       )
//     : products;

//   return (
//     <div className="p-4 md:p-6">
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
//         <h1 className="text-2xl md:text-3xl font-semibold">
//           All Products{' '}
//           <span className="text-xs text-gray-400">
//             {searchedProducts.length} Products Found
//           </span>
//         </h1>

//         <input
//           value={search}
//           onChange={e => setSearch(e.target.value)}
//           type="text"
//           placeholder="Search products..."
//           className="input input-bordered w-full md:w-64"
//         />
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
//         {searchedProducts.map(product => (
//           <ProductCard key={product.id} product={product} />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Products;
