import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { IoStarHalf } from "react-icons/io5";
import { addToStoreDB } from '../../Utilities/AddToDB';
import { addToWishlist } from '../../Utilities/AddToWL';
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'



const BookDetails = () => {
  const { id } = useParams();
  const data = useLoaderData();
  const bookId = parseInt(id);
  const singleBook = data.find(book => book.bookId === bookId)
  const { bookName, image, publisher, tags, review, author, totalPages, rating, yearOfPublishing } = singleBook;

  const MySwal = withReactContent(Swal)

  const handleMarkAsRead = id => {

    MySwal.fire({
      title: "Good job!",
      text: "Marked as read",
      icon: "success"
    });

    addToStoreDB(id)
  }

  const handleAddToWishlist = id => {

    MySwal.fire({
      title: "Good job!",
      text: "Added to wishlist",
      icon: "success"
    });

    addToWishlist(id)
  }



  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-5 mx-auto mt-5 mb-5 items-center p-5'>
      <div className='p-10 bg-gray-100 w-full rounded-lg'>
        <img className='w-80 mx-auto rounded-lg' src={image} alt="" />
      </div>
      <div>
        <h1 className='text-4xl font-bold'>{bookName}</h1>
        <h3 className='font-semibold mt-3'>By : {author}</h3>
        <div className="divider divider-neutral"></div>
        <div className='flex gap-2'>
          {
            tags.map(tag => <button className='badge badge-warning font-semibold'>{tag}</button>
            )
          }
        </div>
        <div className="divider divider-neutral"></div>
        <h2 className='text-justify text-gray-700'>Review : {review}</h2>
        <div className="divider divider-neutral"></div>
        <h3 className='text-gray-600'>Number of pages : {totalPages}</h3>
        <h3 className='text-gray-600'>Publisher : {publisher}</h3>
        <h3 className='text-gray-600'>Year of publishing: {yearOfPublishing}</h3>
        <h3 className='text-gray-600 flex items-center'>Rating : {rating} <IoStarHalf /></h3>
        <button onClick={() => handleMarkAsRead(id)} className="btn btn-secondary mt-2 mr-2">Mark as read</button>
        <button onClick={() => handleAddToWishlist(id)} className="btn btn-accent mt-2">Add to wishlist</button>
      </div>
    </div>
  );
};

export default BookDetails;