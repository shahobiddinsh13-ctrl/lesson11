import axios from 'axios';
import React, { useEffect, useState } from 'react'

function App() {
  let [data, setData] = useState([]);
  useEffect(() => {
    axios
      .get("https://dummyjson.com/products")
      .then((res) => setData(res.data.products));
  }, [])


  // Delete => O`chirish..

  function funDelete(id) {
    axios.delete(`https://dummyjson.com/products/${id}`);
    setData(data.filter((item) => item.id !== id));
  }


  return (
    <div className="cards container">
      {data && data.map((item) => {
        return (
          <div className="card container">
            <img src={item.thumbnail} alt="" />
            <h1>item.title</h1>
            <p>item.description</p>
            <p>${item.price}</p>
            <button onClick={() => funDelete(item.id)}>delete</button>
          </div>
        )
      })}
    </div>
  )
}

export default App