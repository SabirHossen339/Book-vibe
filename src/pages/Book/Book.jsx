import React from 'react';
import { IoStarHalf } from "react-icons/io5";
import { Link } from 'react-router';

const Book = ({ singleBook }) => {
  // const data = use(bookPromise);
  // console.log(singleBook);
  const { bookName, author, bookId, image, rating, category, publisher, yearOfPublishing, tags, totalPages } = singleBook;
  return (
    <Link to={`/bookDetails/${bookId}`}>
      <div className="card bg-base-100 w-96 shadow-sm p-6 mx-auto">
        <figure className='p-4 bg-gray-100 w-2/3 mx-auto rounded-lg'>
          <img
            className='h-[180px] w-[130px] rounded-lg'
            src={image}
            alt="Books" />
        </figure>
        <div className="card-body">
          <div className='flex gap-2'>
            {
              tags.map(tag => <button className='badge badge-warning font-semibold'>{tag}</button>
              )
            }
          </div>
          <h2 className="card-title font-bold">
            {bookName}
            <div className="badge badge-secondary">Pages:{totalPages}</div>
          </h2>
          <h2 className='text-lg font-semibold text-gray-500'>{author}</h2>
          <h2 className='text-md font-semibold text-gray-500'>Published by: {publisher}, {yearOfPublishing}</h2>
          <div className="flex w-full flex-col">
            <div className="divider divider-error"></div>
          </div>
          <div className="card-actions justify-center">
            <div className="badge badge-accent font-bold">{category}</div>
            <div className="badge badge-success font-bold">{rating} <IoStarHalf /></div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Book;