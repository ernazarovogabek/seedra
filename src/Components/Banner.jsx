import React from 'react';
import Ve from '../assets/img/Ve.png';
import SE from '../assets/img/SE.png';
import GT from '../assets/img/GT.png';
import BG from '../assets/img/BG.png';

const ProductBanner = () => {
  return (
    <div className="py-12 px-4 md:px-8 lg:px-12 max-w-[1300px] mx-auto">
      <div className="flex flex-col sm:flex-row items-center gap-8 bg-green-50 rounded-xl p-6">
       
        <div className="sm:w-1/2 space-y-4">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            SEEDRA Basil Seeds for Indoor and Outdoor Planting
          </h1>

          <p className="text-sm text-gray-700 leading-relaxed">
            Be sure of our quality - the freshest batches of this season. Non-GMO, Heirloom - our seeds were tested and have the best germination ratings. Your easy growing experience is our guarantee.
          </p>

          <div className="flex items-center gap-4 mt-4">
            <div className="flex items-center gap-2">
              <img src={Ve} alt="Heart" className="w-6 h-6" />
              <span className="text-2xl font-bold text-gray-800">$12.56</span>
              <span className="text-sm line-through text-gray-500">$15.56</span>
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button className="px-6 py-3 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 transition">
              Add to card
            </button>
            <button className="px-6 py-3 bg-white border border-gray-300 text-gray-700 font-medium rounded-md hover:bg-gray-50 transition">
              Discover
            </button>
          </div>
        </div>

        
        <div className="sm:w-1/2 relative">
          
          <div className="relative w-full h-[300px] sm:h-[400px] rounded-lg overflow-hidden">
            <img
              src={SE}
              alt="SEEDRA Cilantro Seeds"
              className="w-full h-full object-cover"
            />
          </div>

         
          <div className="hidden sm:block absolute left-0 top-1/2 transform -translate-y-1/2 w-1 h-24 bg-green-400"></div>

         
          <div className="absolute top-4 right-4 w-10 h-10">
            <img src={GT} alt="Leaf" className="w-full h-full object-contain" />
          </div>
          <div className="absolute top-10 right-2 w-8 h-8">
            <img src={GT} alt="Leaf" className="w-full h-full object-contain" />
          </div>

          
          <div className="absolute bottom-4 left-4 w-12 h-12">
            <img src={GT} alt="Leaf" className="w-full h-full object-contain" />
          </div>
          <div className="absolute bottom-10 left-2 w-10 h-10">
            <img src={GT} alt="Leaf" className="w-full h-full object-contain" />
          </div>

         
          <div className="absolute bottom-4 right-4 w-16 h-16  rounded-md flex items-center justify-center">
            <div className="w-10 h-10">
              <img src={BG} alt="Leaf in box" className="w-full h-full object-contain" />
            </div>
          </div>

         
          <div className="absolute bottom-2 right-4 text-white text-xs font-medium px-2 py-1 rounded-md">
            
          </div>
        </div>
      </div>

      
      <div className="mt-8 bg-yellow-50 p-6 rounded-lg flex flex-col sm:flex-row items-center gap-6">
        <div className="flex gap-2">
          <div className="w-8 h-8">
            <img src={GT} alt="Seed" className="w-full h-full object-contain" />
          </div>
          <div className="w-4 h-4">
            <img src={GT} alt="Seed" className="w-full h-full object-contain" />
          </div>
          <div className="w-6 h-6">
            <img src={GT} alt="Seed" className="w-full h-full object-contain" />
          </div>
          <div className="w-10 h-10">
            <img src={GT} alt="Seed" className="w-full h-full object-contain" />
          </div>
        </div>
        <div className="text-center sm:text-left">
          <h3 className="text-xl font-semibold text-gray-800">We sell seeds</h3>
          <p className="text-sm text-gray-700">that always sprout and gardening supplies which never break</p>
        </div>
      </div>
    </div>
  );
};

export default ProductBanner;












