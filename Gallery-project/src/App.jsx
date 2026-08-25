import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {

  const [userData, setUserData] = useState([]);

  const [index, setIndex] = useState(1)

  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=72`)
    setUserData(response.data)
  }

  useEffect(function () {
    getData()
  }, [index])


  let printUserData = <h3 className='text-gray-300 text-md absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold'>Loading...</h3>

  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {

      return <div key={idx}>
        <img className='w-42 h-42 ml-5 object-cover rounded-lg' src={elem.download_url} alt={elem.author} />
        <h3 className='text-md mt-2 ml-6 mb-0.5 text-gray-300'>{elem.author}</h3>

        
      </div>
    })
  }

  return (
    <div className='bg-black overflow-auto h-screen text-white relative overflow-y-auto'>
        <h3 className='sticky z-50 top-0 bg-black text-lg font-bold flex align-center py-4 justify-center'>Photos</h3>
      <div className='flex h-[82%] flex-wrap gap-4 p-2'>
        {printUserData}
      </div>
    </div>
  )
}
export default App