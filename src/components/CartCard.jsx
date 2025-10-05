import { useDispatch } from 'react-redux'
import { removeFromCart } from '../store/slices/CartSlice'

const CartCard = ({cart}) => {
    const dispatch = useDispatch()
    const handleRemoveFromCart = () => {;
            dispatch(removeFromCart(cart?.id))
        }
  return (
    <div className='flex items-center p-5 justify-between bg-red-500 mt-2 mb-2 rounded-xl'>
        <div className='flex p-3'>
            <img src={cart?.image} alt={cart?.title} 
            className='h-28 rounded-lg'/>

            <div className='ml-10 self-start'>
                <div>
                    <h className='text-xl text-zinc-50 font-bold truncate'>{cart?.title}</h>
                    <p className='text-zinc-50 font-extrabold'>{cart?.price}</p>
                </div>

                <button onClick={handleRemoveFromCart }
                className='bg-red-950 text-zinc-50 border-2 rounded-lg font-semibold p-4'
                >
                    Remove from Cart
                </button>
            </div>
            
        </div>
    </div>
  )
}

export default CartCard
