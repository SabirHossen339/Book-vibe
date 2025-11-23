import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

const MySwal = withReactContent(Swal)

const getWishBook = () => {
  const wishedBookSTR = localStorage.getItem("wishlist");


  if (wishedBookSTR) {
    const wishedBookData = JSON.parse(wishedBookSTR);
    return wishedBookData;
  }
  else {
    return [];
  }
}

const addToWishlist = (id) => {
  const wishedBookData = getWishBook();

  if (wishedBookData.includes(id)) {

    MySwal.fire({
      icon: "error",
      title: "You have already added this book in your wishlist",
    });
  }
  else {
    wishedBookData.push(id);
    const data = JSON.stringify(wishedBookData);
    localStorage.setItem("wishlist", data)
  }
}

export { addToWishlist, getWishBook }