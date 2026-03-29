import { Suspense, useState } from 'react'
import './App.css'
import Banar from './component/banar/Banar'
import Footer from './component/footer/Footer'
import Models from './component/Models'
import Navbar from './component/navbar/Navbar'
import Cord from './component/Cord'

const getModels= async()=>{
  const res= await fetch('/models.json')
  return res.json()
}
const modelPromis= getModels()
function App() {
const [active,setactive]=useState('Model')
console.log(active)
const [cord,setCord]=useState([])
console.log(cord)
  return (
    <>
      <Navbar/>
      <Banar/>
      {/* name of each tab group should be unique */}
<div className="tabs tabs-box justify-center bg-transparent space-x-5">
  <input type="radio"
   name="my_tabs_1" 
   className={`tab rounded-full ${active === "Model" ? "bg-pink-600 text-white w-40" : ""}`} 
   aria-label="Model"
   onClick={()=>setactive("Model")}
   defaultChecked />

  <input type="radio"
   name="my_tabs_1" 
   className={`tab rounded-full ${active === "Cord" ? "bg-pink-600 text-white w-40" : ""}`}
   aria-label={`Cord (${cord.length})`}
   onClick={()=>setactive("Cord")}
    />
 
</div>
      
        {active === "Model" && <Models modelPromis={modelPromis} cord={cord} setCord={setCord}  />}
      
{active==="Cord"&& <Cord cords={cord} setCord={setCord} />}

      <Footer/>
    </>
  )
}

export default App
