import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getStoredBook } from '../../Utilities/AddToDB';
import Book from '../Book/Book';
import { getWishBook } from '../../Utilities/AddToWL';

const ReadList = () => {
  const [readList, setReadList] = useState([]);
  const [wishList, setWishList] = useState([]);
  const [sort, setSort] = useState([]);
  const data = useLoaderData();

  useEffect(() => {
    const storedBookData = getStoredBook();
    const ConvertedStoredBooks = storedBookData.map(id => parseInt(id));
    const myReadList = data.filter(book => ConvertedStoredBooks.includes(book.bookId));
    setReadList(myReadList);
    const wishedBookData = getWishBook();
    const ConvertedWishBooks = wishedBookData.map(id => parseInt(id));
    const myWishList = data.filter(book => ConvertedWishBooks.includes(book.bookId));
    setWishList(myWishList);
  }, [data]);


  const handleSort = (type) => {
    setSort(type);

    if (type === "Pages") {
      const sortByPage = [...readList].sort((a, b) => a.totalPages - b.totalPages)
      const sortByPage2 = [...wishList].sort((a, b) => a.totalPages - b.totalPages)
      setReadList(sortByPage)
      setWishList(sortByPage2)
    }
    if (type === "Ratings") {
      const sortByRating = [...readList].sort((a, b) => a.rating - b.rating)
      const sortByRating2 = [...wishList].sort((a, b) => a.rating - b.rating)
      setReadList(sortByRating)
      setWishList(sortByRating2)
    }

  };
  return (
    <div className='mt-5'>
      <div className="flex justify-center">
        <div className="dropdown dropdown-hover">
          <div tabIndex={0} role="button" className="btn m-1">Sort By : {sort ? sort : ""}</div>

          <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
            <li><a onClick={() => handleSort("Pages")}>Pages</a></li>
            <li><a onClick={() => handleSort("Ratings")}>Rating</a></li>
          </ul>
        </div>
      </div>
      <Tabs className="mt-5">
        <TabList>
          <Tab>Listed Books</Tab>
          <Tab>My Wishlist</Tab>
        </TabList>

        <TabPanel>
          <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3'>
            {
              readList.map(b => <Book key={b.bookId} singleBook={b}></Book>)
            }
          </div>
        </TabPanel>
        <TabPanel>
          <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3'>
            {
              wishList.map(c => <Book key={c.bookId} singleBook={c}></Book>)
            }
          </div>
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default ReadList;