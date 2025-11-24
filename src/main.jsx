//import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  //<StrictMode>
  <BrowserRouter>
     <App />
  </BrowserRouter>
  //</StrictMode>,
)





















































// <Link  to="Card">
// <div className="w-[350px] h-[512px] border border-[#EFEFEF] border-[3px] rounded-[8px]">
// <img className="ml-73 mt-3" src={HAR} alt="" />
// <img className="mt-3 ml-6" src={DA} alt="" />
// <div className="flex ml-6 mt-3 items-center gap-2">
//   <div className="flex gap-[1px]">
//    <p>⭐⭐⭐⭐⭐</p>
//   </div>
//   <p>(123)</p>
// </div>
// <p className="ml-6   w-[291px] h-[50px] font-lexend font-medium text-[16px] leading-[25px] tracking-[-0.04em] text-[#1F2533]">Seedra Cilantro Seeds for Planting Indoor and Outdoor</p>
// <div className="flex items-center justify-around gap-29">
//      <h1 className="w-[88px] h-[54px] font-lexend font-semibold text-[28px] leading-[54px] tracking-normal text-[#1F2533]">$12.56</h1>
//      <img src={DT} alt="" />
// </div>
// </div>
// </Link>
// <Link  to="Card">
// <div className="w-[350px] h-[512px] border border-[#EFEFEF] border-[3px] rounded-[8px]">
// <img className="ml-73 mt-3" src={HAR} alt="" />
// <img className="mt-3 ml-6" src={SA} alt="" />
// <div className="flex ml-6 mt-3 items-center gap-2">
//   <div className="flex gap-[1px]">
//    <p>⭐⭐⭐⭐⭐</p>
//   </div>
//   <p>(123)</p>
// </div>
// <p className="ml-6   w-[291px] h-[50px] font-lexend font-medium text-[16px] leading-[25px] tracking-[-0.04em] text-[#1F2533]">Seedra Cilantro Seeds for Planting Indoor and Outdoor</p>
// <div className="flex items-center justify-around gap-29">
//      <h1 className="w-[88px] h-[54px] font-lexend font-semibold text-[28px] leading-[54px] tracking-normal text-[#1F2533]">$12.56</h1>
//      <img src={DT} alt="" />
// </div>
// </div>
// </Link>