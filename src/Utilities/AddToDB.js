import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

const MySwal = withReactContent(Swal)

const getStoredBook = () => {

  const storedBookSTR = localStorage.getItem("readList");


  if (storedBookSTR) {
    const storedBookData = JSON.parse(storedBookSTR);
    return storedBookData;
  }
  else {
    return [];
  }
}



const addToStoreDB = (id) => {
  const storedBookData = getStoredBook();

  if (storedBookData.includes(id)) {
    MySwal.fire({
      icon: "error",
      title: "You have already read this book.",
    });
  }
  else {
    storedBookData.push(id);
    const data = JSON.stringify(storedBookData);
    localStorage.setItem("readList", data)
  }
}


export { addToStoreDB, getStoredBook }