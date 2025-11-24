import React from 'react';
import { Link } from "react-router-dom";
import HAR from '../assets/img/HAR.png';
import SA from '../assets/img/SA.png';
import SA1 from '../assets/img/SA1.png';
import DA from '../assets/img/DA.png';
import DT from '../assets/img/DT.png';

const Cards = () => {
  return (
    <div className="py-8 px-4 md:px-8 lg:px-12 max-w-[1300px] mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
       
        <Link to="/cardspage" className="block">
          <div className="border border-[#EFEFEF] border-[3px] rounded-[8px] p-4 hover:shadow-lg transition">
            <img src={HAR} alt="Badge" className="w-16 h-16 mx-auto mb-2" />
            <img src={SA} alt="Product" className="w-full h-auto mb-3 rounded" />
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
              <span className="text-gray-600">(123)</span>
            </div>
            <p className="font-lexend font-medium text-[16px] leading-[25px] tracking-[-0.04em] text-[#1F2533] mb-4">
              Seedra Cilantro Seeds for Planting Indoor and Outdoor
            </p>
            <div className="flex items-center justify-between">
              <span className="font-lexend font-semibold text-[28px] text-[#1F2533]">$12.56</span>
              <img src={DT} alt="Cart" className="w-8 h-8" />
            </div>
          </div>
        </Link>

      
        <Link to="/cardspage" className="block">
          <div className="border border-[#EFEFEF] border-[3px] rounded-[8px] p-4 hover:shadow-lg transition">
            <img src={HAR} alt="Badge" className="w-16 h-16 mx-auto mb-2" />
            <img src={SA1} alt="Product" className="w-full h-auto mb-3 rounded" />
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
              <span className="text-gray-600">(123)</span>
            </div>
            <p className="font-lexend font-medium text-[16px] leading-[25px] tracking-[-0.04em] text-[#1F2533] mb-4">
              Seedra Cilantro Seeds for Planting Indoor and Outdoor
            </p>
            <div className="flex items-center justify-between">
              <span className="font-lexend font-semibold text-[28px] text-[#1F2533]">$12.56</span>
              <img src={DT} alt="Cart" className="w-8 h-8" />
            </div>
          </div>
        </Link>

        
        <Link to="/cardspage" className="block">
          <div className="border border-[#EFEFEF] border-[3px] rounded-[8px] p-4 hover:shadow-lg transition">
            <img src={HAR} alt="Badge" className="w-16 h-16 mx-auto mb-2" />
            <img src={DA} alt="Product" className="w-full h-auto mb-3 rounded" />
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
              <span className="text-gray-600">(123)</span>
            </div>
            <p className="font-lexend font-medium text-[16px] leading-[25px] tracking-[-0.04em] text-[#1F2533] mb-4">
              Seedra Cilantro Seeds for Planting Indoor and Outdoor
            </p>
            <div className="flex items-center justify-between">
              <span className="font-lexend font-semibold text-[28px] text-[#1F2533]">$12.56</span>
              <img src={DT} alt="Cart" className="w-8 h-8" />
            </div>
          </div>
        </Link>

      
        <Link to="/cardspage" className="block">
          <div className="border border-[#EFEFEF] border-[3px] rounded-[8px] p-4 hover:shadow-lg transition">
            <img src={HAR} alt="Badge" className="w-16 h-16 mx-auto mb-2" />
            <img src={SA} alt="Product" className="w-full h-auto mb-3 rounded" />
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
              <span className="text-gray-600">(123)</span>
            </div>
            <p className="font-lexend font-medium text-[16px] leading-[25px] tracking-[-0.04em] text-[#1F2533] mb-4">
              Seedra Cilantro Seeds for Planting Indoor and Outdoor
            </p>
            <div className="flex items-center justify-between">
              <span className="font-lexend font-semibold text-[28px] text-[#1F2533]">$12.56</span>
              <img src={DT} alt="Cart" className="w-8 h-8" />
            </div>
          </div>
        </Link>

       
        <Link to="/cardspage" className="block">
          <div className="border border-[#EFEFEF] border-[3px] rounded-[8px] p-4 hover:shadow-lg transition">
            <img src={HAR} alt="Badge" className="w-16 h-16 mx-auto mb-2" />
            <img src={SA1} alt="Product" className="w-full h-auto mb-3 rounded" />
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
              <span className="text-gray-600">(123)</span>
            </div>
            <p className="font-lexend font-medium text-[16px] leading-[25px] tracking-[-0.04em] text-[#1F2533] mb-4">
              Seedra Cilantro Seeds for Planting Indoor and Outdoor
            </p>
            <div className="flex items-center justify-between">
              <span className="font-lexend font-semibold text-[28px] text-[#1F2533]">$12.56</span>
              <img src={DT} alt="Cart" className="w-8 h-8" />
            </div>
          </div>
        </Link>

      
        <Link to="/cardspage" className="block">
          <div className="border border-[#EFEFEF] border-[3px] rounded-[8px] p-4 hover:shadow-lg transition">
            <img src={HAR} alt="Badge" className="w-16 h-16 mx-auto mb-2" />
            <img src={DA} alt="Product" className="w-full h-auto mb-3 rounded" />
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
              <span className="text-gray-600">(123)</span>
            </div>
            <p className="font-lexend font-medium text-[16px] leading-[25px] tracking-[-0.04em] text-[#1F2533] mb-4">
              Seedra Cilantro Seeds for Planting Indoor and Outdoor
            </p>
            <div className="flex items-center justify-between">
              <span className="font-lexend font-semibold text-[28px] text-[#1F2533]">$12.56</span>
              <img src={DT} alt="Cart" className="w-8 h-8" />
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Cards;