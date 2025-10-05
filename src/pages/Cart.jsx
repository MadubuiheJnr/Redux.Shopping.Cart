import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom';
import CartCard from '../components/CartCard';

const Cart = () => {
  const {cart } = useSelector( state => state);
  const [totalCart, setTotalCart] = useState(0);

  useEffect(() => {
    setTotalCart(cart.reduce((acc, curr) => acc + curr.price, 0))
  }, [cart])

  console.log(cart, totalCart);
  
  return (
    <div className='flex justify-center'>
        {
          cart && cart.length > 0 
          ?<>
          <div className='min-h-[80vh] grid md:grid-cols-2 max-w-6xl mx-auto'>
            <div className='flex flex-col justify-center items-center p-3'>
              {
                cart.map((cartItem) => <CartCard cart={cartItem}/>)
              }
            </div>
          </div>

          <div className='w-[300px]'>
            <div className='flex flex-col justify-center items-end p-5 space-y-5 mt-14'>
              <h1 className='font-bold text-lg text-red-800'>Your Cart Summary</h1>
              <p>
                <span className='text-gray-800 font-bold'>Total Items: </span>
                <span>{cart.length}</span>
              </p>
              <p>
                <span className='text-gray-800 font-bold'>Total Price: </span>
                <span>{totalCart}</span>
              </p>
            </div>
          </div>
          </>
          : <div className='min-h-[80vh]  flex flex-col items-center justify-center'>
            <p className='text-gray-800 font-bold text-xl mb-2'>Your cart is empty</p>
            <Link to={'/'}>
              <button className='bg-red-950 text-zinc-50 border-2 rounded-lg font-semibold p-4'>
                Shop Now
              </button>
            </Link>
          </div>
        }
    </div>
  )
}

export default Cart
