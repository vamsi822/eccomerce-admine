import React, { useState } from 'react'
import { images } from '../assets/assets';
import axios from 'axios';
import { backendURL } from '../App';
import { toast } from 'react-toastify';


const Add = ({ token }) => {
  const [image1, setImage1] = useState(false);
  const [image2, setImage2] = useState(false);
  const [image3, setImage3] = useState(false);
  const [image4, setImage4] = useState(false);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [subCategory, setSubCategory] = useState('');
  const [bestSeller, setBestSeller] = useState(false);
  const [sizes, setSizes] = useState([]);

  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault();
      const formData = new FormData();
      // Basic fields
      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("subCategory", subCategory);
      formData.append("sizes", JSON.stringify(sizes)); // sizes is an array or object
      formData.append("bestSeller", bestSeller);

      // Images (check if exists before appending)
      if (image1) formData.append("image1", image1);
      if (image2) formData.append("image2", image2);
      if (image3) formData.append("image3", image3);
      if (image4) formData.append("image4", image4);
      const response = await axios.post(backendURL + "/api/products/add", formData, { headers: { token } });
      if (response.data.success) {
        toast.success(response.data.message);
        setName("");
        setDescription("");
        setPrice("");
        setCategory("");
        setSubCategory("");
        setSizes([]);          // since sizes is usually an array
        setBestSeller(false);  // reset boolean
        setImage1(false);
        setImage2(false);
        setImage3(false);
        setImage4(false);

      }
      else {
        toast.error("Error: " + response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);

    }
  }

  return (
    <form className='flex flex-col items-start gap-3 w-[70%]' onSubmit={(e) => onSubmitHandler(e)}>
      <div>
        <p className='mb-2'>Upload Images</p>
        <div className="flex gap-2 mb-2">
          <label htmlFor="image1">
            <img src={!image1 ? images.upload : URL.createObjectURL(image1)} alt="Image 1" className='w-[200px] h-[200px] object-cover' />
            <input type="file" id='image1' hidden onChange={(e) => { setImage1(e.target.files[0]) }} />
          </label>
          <label htmlFor="image2">
            <img src={!image2 ? images.upload : URL.createObjectURL(image2)} alt="Image 2" className='w-[200px] h-[200px] object-cover' />
            <input type="file" id='image2' hidden onChange={(e) => { setImage2(e.target.files[0]) }} />
          </label>
          <label htmlFor="image3">
            <img src={!image3 ? images.upload : URL.createObjectURL(image3)} alt="Image 3" className='w-[200px] h-[200px] object-cover' />
            <input type="file" id='image3' hidden onChange={(e) => { setImage3(e.target.files[0]) }} />
          </label>
          <label htmlFor="image4">
            <img src={!image4 ? images.upload : URL.createObjectURL(image4)} alt="Image 4" className='w-[200px] h-[200px] object-cover ' />
            <input type="file" id='image4' hidden onChange={(e) => { setImage4(e.target.files[0]) }} />
          </label>
        </div>
        <div className='w-full'>
          <p className="mb-2">Product Name</p>
          <input type="text" onChange={(e) => setName(e.target.value)} className='w-full max-w-[500px] px-3 py-2 border border-gray-300 bg-white outline-0 ' value={name} placeholder='Enter Product Name' />
        </div>
        <div className='w-full'>
          <p className="mb-2">Product Description</p>
          <textarea onChange={(e) => setDescription(e.target.value)} className='w-full max-w-[500px] px-3 py-2 border border-gray-300 bg-white outline-0 ' value={description} placeholder='Enter Product Description' ></textarea>
        </div>
        <div className='flex flex-col sm:flex-row gap-2 sm:gap-6 w-full'>

          <div >
            <p className="mb-2">Product Category</p>
            <select onChange={(e) => setCategory(e.target.value)} className='w-full max-w-[500px] px-3 py-2 border border-gray-300 bg-white outline-0 ' value={category} >
              <option value="">Select Product Category</option>
              <option value="Men">Men</option>
              <option value="Women">Women</option>
              <option value="Kids">Kids</option>
            </select>
          </div>
          <div >
            <p className="mb-2">Product Sub Category</p>
            <select onChange={(e) => setSubCategory(e.target.value)} className='w-full max-w-[500px] px-3 py-2 border border-gray-300 bg-white outline-0 ' value={subCategory} >
              <option value="">Select Product Sub Category</option>
              <option value="TopWear">Top Wear</option>
              <option value="BottomWear">Bottom Wear</option>
              <option value="WinterWear">Winter Wear</option>
            </select>
          </div>
        </div>

        <div className='w-full'>
          <p className="mb-2">Product Price</p>
          <input type="number" onChange={(e) => setPrice(e.target.value)} className='w-full max-w-[500px] px-3 py-2 border border-gray-300 bg-white outline-0 ' value={price} placeholder='Enter Product Price' />
        </div>

        <div>
          <p className='mb-2'>Product Sizes</p>
          <div className='flex gap-2'>
            <div onClick={(e) => setSizes(prev => prev.includes('S') ? prev.filter(item => (item !== "S")) : [...prev, "S"])}>
              <p className={`${sizes.includes('S') ? "bg-pink-300" : "bg-slate-300"} px-3 py-1 cursor-pointer`}>S</p>
            </div>
            <div onClick={(e) => setSizes(prev => prev.includes('M') ? prev.filter(item => (item !== "M")) : [...prev, "M"])}>
              <p className={`${sizes.includes('M') ? "bg-pink-300" : "bg-slate-300"} px-3 py-1 cursor-pointer`}>M</p>
            </div>
            <div onClick={(e) => setSizes(prev => prev.includes('L') ? prev.filter(item => (item !== "L")) : [...prev, "L"])}>
              <p className={`${sizes.includes('L') ? "bg-pink-300" : "bg-slate-300"} px-3 py-1 cursor-pointer`}>L</p>
            </div>
            <div onClick={(e) => setSizes(prev => prev.includes('XL') ? prev.filter(item => (item !== "XL")) : [...prev, "XL"])}>
              <p className={`${sizes.includes('XL') ? "bg-pink-300" : "bg-slate-300"} px-3 py-1 cursor-pointer`}>XL</p>
            </div>
            <div onClick={(e) => setSizes(prev => prev.includes('XXL') ? prev.filter(item => (item !== "XXL")) : [...prev, "XXL"])}>
              <p className={`${sizes.includes('XXL') ? "bg-pink-300" : "bg-slate-300"} px-3 py-1 cursor-pointer`}>XXL</p>
            </div>
          </div>
        </div>

        <div className='flex gap-2 mt-2'>
          <input type="checkbox" id="bestSeller" onChange={(e) => setBestSeller(prev => !prev)} checked={bestSeller} />
          <label htmlFor="bestSeller">Add to Best Seller</label>
        </div>

        <button type='submit' className='cursor-pointer w-28 py-3 mt-4 bg-black text-white'>Add Item</button>
      </div>
    </form>
  )
}

export default Add