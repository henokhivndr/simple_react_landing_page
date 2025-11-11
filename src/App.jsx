import { useState } from 'react'
import Header from './Header.jsx'
import Footer from './Footer.jsx'

function App() {
  const [count, setCount] = useState(0)

  function handleClick() {
    setCount(count + 1)
  }

  //   gunakan pengulangan untuk menampilkan data student
  return (
    <>
        <Header page="Home"/>
        <button onClick={handleClick} className='mt-10 ml-160 border-1 cursor-pointer bg-green-700 px-4 py-3 rounded-md font-semibold text-white hover:bg-green-600 hover:border-red-600 transition duration-500'>Count Is {count}</button>
        <Footer />
    </>
  )
}

export default App