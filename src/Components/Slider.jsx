import React, { useEffect, useRef } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import Eli from '../assets/img/Eli.png';

const Slider = () => {
  const sliderRef = useRef(null);

  useEffect(() => {
    const slider = sliderRef.current;
    const slides = slider.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');

    let currentIndex = 0;

    const updateSlider = () => {
      slides.forEach((slide, index) => {
        slide.classList.toggle('hidden', index !== currentIndex);
        slide.classList.toggle('block', index === currentIndex);
      });
    };

    const next = () => {
      currentIndex = (currentIndex + 1) % slides.length;
      updateSlider();
    };

    const prev = () => {
      currentIndex = (currentIndex - 1 + slides.length) % slides.length;
      updateSlider();
    };

    prevBtn.addEventListener('click', prev);
    nextBtn.addEventListener('click', next);

    return () => {
      prevBtn.removeEventListener('click', prev);
      nextBtn.removeEventListener('click', next);
    };
  }, []);

  return (
    <div className="py-12 px-4 md:px-8 lg:px-12 max-w-[1300px] mx-auto">
      <h2 className="text-2xl font-bold text-center mb-8">What our clients say</h2>

      <div className="relative overflow-hidden" ref={sliderRef}>
      
        <div className="slide block whitespace-nowrap">
          <div className="flex gap-6 px-2">
           
            <div className="w-[360px] flex-shrink-0 p-6 bg-white rounded-lg shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <img src={Eli} alt="Client" className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <h3 className="font-semibold">Carlo Samaritano-Diego</h3>
                  <p className="text-xs text-gray-500">12.09.2021</p>
                </div>
              </div>
              <div className="mb-4">
                <span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
              </div>
             <p className="text-sm text-gray-700 leading-relaxed break-words whitespace-normal">
                SEEDRA Spanish Seeds - contains 600 seeds in 3 packs and professional instructions created by PhD Helge George for the quality of our seeds. The freshest batches of this season. Non-GMO, Heirloom - our seeds were tested and have the best germination ratings.
              </p>
            </div>

          
            <div className="w-[360px] flex-shrink-0 p-6 bg-white rounded-lg shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <img src={Eli} alt="Client" className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <h3 className="font-semibold">Carla Samantoes-Diego</h3>
                  <p className="text-xs text-gray-500">12.09.2021</p>
                </div>
              </div>
              <div className="mb-4">
                <span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed break-words whitespace-normal">
    
                SEEDRA Spinach Seeds - contains 600 seeds in 2 Packs and professional instructions created by PhD Helga George. Be sure of our quality - the freshest batches of this season. Non-GMO, Heirloom - our seeds were tested and have the best germination ratings.
 
             </p>
             
            </div>

           
            <div className="w-[360px] flex-shrink-0 p-6 bg-white rounded-lg shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <img src={Eli} alt="Client" className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <h3 className="font-semibold">Michael Johnson</h3>
                  <p className="text-xs text-gray-500">03.11.2021</p>
                </div>
              </div>
              <div className="mb-4">
                <span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed break-words whitespace-normal">
   
                 SEEDRA Spinach Seeds - contains 600 seeds in 2 Packs and professional instructions created by PhD Helga George. Be sure of our quality - the freshest batches of this season. Non-GMO, Heirloom - our seeds were tested and have the best germination ratings.
              </p>
             
            </div>
          </div>
        </div>

        
        <div className="slide hidden whitespace-nowrap">
          <div className="flex gap-6 px-2">
         
            <div className="w-[360px] flex-shrink-0 p-6 bg-white rounded-lg shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <img src={Eli} alt="Client" className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <h3 className="font-semibold">Anna Petrova</h3>
                  <p className="text-xs text-gray-500">15.10.2021</p>
                </div>
              </div>
              <div className="mb-4">
                <span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed break-words whitespace-normal">
                SEEDRA Spinach Seeds - contains 600 seeds in 2 Packs and professional instructions created by PhD Helga George. Be sure of our quality - the freshest batches of this season. Non-GMO, Heirloom - our seeds were tested and have the best germination ratings.
              </p>
            </div>

            
            <div className="w-[360px] flex-shrink-0"></div>
            <div className="w-[360px] flex-shrink-0"></div>
          </div>
        </div>
      </div>

     
      <div className="flex justify-center mt-8 space-x-4">
        <button
          id="prevSlide"
          className="bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition"
          aria-label="Previous group"
        >
          <FaChevronLeft className="text-gray-700" />
        </button>
        <button
          id="nextSlide"
          className="bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition"
          aria-label="Next group"
        >
          <FaChevronRight className="text-gray-700" />
        </button>
      </div>
    </div>
  );
};

export default Slider;
