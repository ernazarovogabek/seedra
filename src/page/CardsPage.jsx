import React from 'react';
import { useParams } from "react-router-dom";
import HAR from '../assets/img/HAR.png';
import SA from '../assets/img/SA.png';
import DT from '../assets/img/DT.png';

const CardsPage = () => {
 

  return (
    <div className="py-12 px-4 md:px-8 lg:px-12 max-w-[1300px] mx-auto">
      <div className="flex flex-col md:flex-row gap-8">
       
        <div className="md:w-1/2 space-y-4">
         
          <div className="bg-white p-4 rounded-lg">
            <img src={SA} alt="Product" className="w-full h-auto rounded-lg" />
          </div>

          
          <div className="flex gap-2 overflow-x-auto">
            <img src={SA} alt="Thumbnail" className="w-20 h-20 object-cover rounded border border-gray-300" />
            <img src={SA} alt="Thumbnail" className="w-20 h-20 object-cover rounded border border-gray-300" />
            <img src={SA} alt="Thumbnail" className="w-20 h-20 object-cover rounded border border-gray-300" />
            <img src={SA} alt="Thumbnail" className="w-20 h-20 object-cover rounded border border-gray-300" />
            <img src={SA} alt="Thumbnail" className="w-20 h-20 object-cover rounded border border-gray-300" />
          </div>
        </div>

        
        <div className="md:w-1/2 space-y-6">
          <h1 className="text-2xl font-bold text-gray-800">
            SEEDRA Corn - Bodacious Hybrid Seeds for Indoor and Outdoor Planting
          </h1>

          <div className="flex items-center gap-4">
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">AVAILABLE</span>
            <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm font-medium">VEGETABLES</span>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-gray-800">Size</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 border border-gray-300 rounded-md">
                <div className="flex items-center gap-2">
                  <input type="radio" id="size1" name="size" className="w-4 h-4" />
                  <label htmlFor="size1" className="text-sm">1 pack</label>
                </div>
                <span className="text-sm text-gray-600">start from $1.56</span>
              </div>
              <div className="flex items-center justify-between p-3 border border-green-500 rounded-md bg-green-50">
                <div className="flex items-center gap-2">
                  <input type="radio" id="size2" name="size" className="w-4 h-4" checked />
                  <label htmlFor="size2" className="text-sm">2 pack</label>
                </div>
                <span className="text-sm text-green-700">start from $1.56</span>
              </div>
              <div className="flex items-center justify-between p-3 border border-gray-300 rounded-md">
                <div className="flex items-center gap-2">
                  <input type="radio" id="size3" name="size" className="w-4 h-4" />
                  <label htmlFor="size3" className="text-sm">3 pack</label>
                </div>
                <span className="text-sm text-gray-600">start from $1.56</span>
              </div>
              <div className="flex items-center justify-between p-3 border border-gray-300 rounded-md">
                <div className="flex items-center gap-2">
                  <input type="radio" id="size4" name="size" className="w-4 h-4" />
                  <label htmlFor="size4" className="text-sm">4 pack</label>
                </div>
                <span className="text-sm text-gray-600">start from $1.56</span>
              </div>
              <div className="flex items-center justify-between p-3 border border-gray-300 rounded-md">
                <div className="flex items-center gap-2">
                  <input type="radio" id="size5" name="size" className="w-4 h-4" />
                  <label htmlFor="size5" className="text-sm">5 pack</label>
                </div>
                <span className="text-sm text-gray-600">start from $1.56</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-full">-</button>
              <span className="text-xl font-semibold">2</span>
              <button className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-full">+</button>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-gray-800">$12.56</span>
              <span className="text-sm line-through text-gray-500">$15.56</span>
            </div>
          </div>

          <div className="flex gap-4">
            <button className="px-6 py-3 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 transition">
              Add to card
            </button>
            <button className="px-6 py-3 bg-white border border-gray-300 text-gray-700 font-medium rounded-md hover:bg-gray-50 transition">
             
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardsPage;