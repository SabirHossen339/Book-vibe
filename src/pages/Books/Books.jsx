import React, { Suspense } from 'react';
import Book from '../Book/Book';

const Books = ({ data }) => {
  // const [allbooks, setBooks] = useState([]);

  // useEffect(
  //   () => {
  //     fetch("booksData.json")
  //       .then(res => res.json())
  //       .then(data => setBooks(data))
  //   }, []
  // )

  // const bookPromise = fetch('./booksData.json').then(res => res.json())
  return (
    <div>
      <Suspense fallback={<span>Loading........</span>}>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
          {
            data.map((singleBook) => <Book key={singleBook.bookId} singleBook={singleBook}></Book>)
          }
        </div>

      </Suspense>
    </div>
  );
};

export default Books;