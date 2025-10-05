import React, { useEffect, useState } from 'react'
import { Circles } from 'react-loader-spinner';
import ProductCard from '../components/ProductCard';

const Home = () => {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchProducts = async () => {
    setLoading(true)
    const res = await fetch('https://fakestoreapi.com/products');
    const data = await res.json();
    console.log(data);
    
    if(data){
      setLoading(false);
      setProducts(data);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, [])
  return (
    <div>
        {
          loading ? 
          <div className='min-h-screen w-full flex items-center justify-center'>
            <Circles
            height={'120'}
            width={'120'}
            color='rgb(127,29,29)'
            visible={true}/>
          </div>
          : 
          <div className='min-h-[80vh] grid sm:grid-cols-2 md:grid-cls-3  lg:grid-cols-4 max-w-6xl mx-auto p-3'>
            {
              products && products.length > 0 ?
              products.map((item) => <ProductCard product={item}/>)
              : null
            }
          </div>
        }
    </div>
  )
}

export default Home
