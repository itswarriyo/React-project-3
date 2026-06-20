import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import './index.css'
import Catogori from './Catogori'
import Axios from 'axios'

function App() {
  const [count, setCount] = useState(0)
  const [finalcatogri, setfinalcatogri] = useState([])
  const [finalpro, setfinalpro] = useState([])
  const [catname, setcatname] = useState("")

  let getcategori = () => {
    Axios.get("https://dummyjson.com/products/categories")
      .then((res) => {
        let names = res.data.map((item) => item.name);
        setfinalcatogri(names)
      })
  }


  let getproduct = () => {
    Axios.get("https://dummyjson.com/products")
      .then((res) => {
        setfinalpro(res.data.products);
      })
  }

  useEffect(() => {
    getcategori();
    getproduct();
  }, [])

  useEffect(() => {
if (catname !== "") {
  Axios.get(`https://dummyjson.com/products/category/${catname}`)
    .then((res) => res.data)
    .then((finalres) => 
      {
        setfinalpro(finalres.products)
      })
}

  }, [catname])


  let itimpro = finalpro.map((v, i) => {
    return (
      <  PrductItim key={i} pdata={v} />

    )
  })

  return (
    <>
      {finalcatogri.length}
      {finalpro.length}
      <div className='py-[40px]'>
        <div className='max-w-[1320px] mx-auto'>

          <h1 className='text-center text-[40px] mb-6'>Our Catogori</h1>

          <div className='grid grid-cols-[30%_auto] gap-[20px]'>
            <div className='bg-gray-200 shadow-xl rounded p-4'>
              <Catogori  finalcatogri={finalcatogri} setcatname={setcatname} />
            </div>
            <div>
              <div className=' shadow-xl rounded p-4'>

                <div className='grid grid-cols-3 gap-4'>

                  {
                    finalpro.length >= 1 ? itimpro : "No data found"

                  }
                </div>



              </div>
            </div>
          </div>
        </div>
      </div>

    </>
  )
}

export default App


function PrductItim({ pdata }) {
  return (
    <>

      <div className='shadow-lg text-center pb-4'>
        <img className='rounded' src={pdata.thumbnail} alt="iamge" />
        <h2 className='font-bold m-2'>{pdata.title}</h2>
        <h2>{pdata.price}</h2>
      </div>



    </>
  )
}