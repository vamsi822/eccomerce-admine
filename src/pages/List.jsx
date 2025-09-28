import React, { useEffect, useState } from 'react'
import { backendURL, currency } from '../App'
import { toast } from 'react-toastify';
import axios from 'axios';

const List = ({token}) => {
  const [products, setProducts] = useState([]);

  const fetchList = async () => {
    try {
      const response = await axios.get(backendURL + '/api/products/list');
      if (response.data.success) {
        console.log(response.data.products)
        setProducts(response.data.products);
      }
      else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log("Error getting the list : ", error);
      toast.error(error.message);
    }
  }

  const removeProduct = async (id) => {
    try{
      const response = await axios.post(backendURL+"/api/products/remove",{id},{headers:{token}});
      if(response.data.success){
        toast.success(response.data.message);
        fetchList();
      }
      else{
        toast.error(response.data.message);
      }
    }catch (error) {
      console.log("Error Removing the product : ", error);
      toast.error(error.message);
    }
  }

  useEffect(() => {
    fetchList();
  }, [])

  return (
    <div className='w-[90%]'>
      <p className='mb-2'>All Products List</p>
      <div className='flex flex-col gap-2'>

        {/* List Table Title */}
        <div className='hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr_1fr]  items-center py-1 px-2 border text-center border-gray-300 bg-gray-100 text-sm'>
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Sub Category</b>
          <b>Price</b>
          <b>Actions</b>
        </div>

        {/* Products List */}
        {
          products.length > 0 ?
          products.map((item, index) => (

            <div key={index} className='grid grid-cols-[1fr_3fr_1fr_1fr_1fr_1fr] justify-center  items-center py-1 px-2 border text-center border-gray-300 bg-gray-100 text-sm'>
              <div className='flex items-center justify-center'>

                <img src={item.image[0]} className='w-12' alt={item.name} />
              </div>
              <b>{item.name}</b>
              <b>{item.category}</b>
              <b>{item.subCategory}</b>
              <b>{currency}{item.price}</b>
              <div className='flex items-center justify-center'>

                <b onClick={() => removeProduct(item._id)} className='flex items-center justify-center text-white w-12 bg-red-600 px-2 py-2 text-center cursor-pointer text-lg hover:bg-red-400 border border-red-700'>X</b>

              </div>
            </div>
          )) : 
          <b className='text-3xl font-bold text-center mt-3'>No Products Available</b>
        }

      </div>
    </div>
  )
}

export default List;