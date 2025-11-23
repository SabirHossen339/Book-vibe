import React from 'react';
import bookimg from '../../assets/book.png'
const Banner = () => {
  return (
    <div className='bg-[#13131308] mt-5 mb-5 rounded-lg flex justify-around items-center p-10 w-full mx-auto'>
      <div>
        <h1 className='font-extrabold text-4xl'>Books to freshen up <br /> your bookshelf</h1>
        <button className='btn bg-[#23BE0A] text-white font-semibold rounded-lg mt-5 cursor-pointer hover:bg-[#269714]'>View the list</button>
      </div>
      <div>
        <img className='w-10/10' src={bookimg} alt="" />
      </div>
    </div>
  );
};

export default Banner;