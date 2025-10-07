import React from 'react';
import { Link,} from 'react-router';
import ProductCard from '../Component/ProductCard';
import useProducts from '../Hooks/useProducts';

const Home = () => {
    // const products = useLoaderData()
    const {products, loadding, error} = useProducts()
    const featureProducts = products.slice(0, 6)
    
  
    return (
        <div>
            <div className='flex justify-between items-center mb-6'>
                <h1 className='text-3xl font-semibold'>Products:</h1>
                <Link to='/products' className='btn btn-primary'>See All</Link>
            </div>
            <div className= 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
              
                {
                    featureProducts.map(product => (
                        <ProductCard product={product} key={product.id}></ProductCard>
                    ))
                }
                
          </div>
        </div>
    );
};

export default Home;
