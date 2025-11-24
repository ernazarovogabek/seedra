import React from 'react';
import El from '../assets/img/El.png';

const SeedraPromo = () => {
  return (
    <div className="py-12 px-4 md:px-8 lg:px-12 max-w-[1300px] mx-auto">
      <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
      
        <div className="md:w-1/2 space-y-6">
          <h2 className="text-[40px] font-bold text-gray-800 leading-tight">
            Seedra helps to grow fast and efficient
          </h2>

          <p className="text-sm text-gray-700 leading-relaxed">
            SEEDRA Spinach Seeds - contains 600 seeds in 2 Packs and professional instructions created by PhD Helga George
          </p>

          <p className="text-sm text-gray-700 leading-relaxed">
            Be sure of our quality - the freshest batches of this season. Non-GMO, Heirloom - our seeds were tested and have the best germination ratings.Heirloom - our seeds were tested and have the best germination ratings.
          </p>

          <p className="text-sm text-gray-700 leading-relaxed">
            Your easy growing experience is our guarantee. Spinach common culinary uses: salads, soups, smoothies, lasagne, pizza, pies, risotto, and more Heirloom - our seeds were tested and have the best germination ratings.
          </p>

          <p className="text-sm text-gray-700 leading-relaxed">
            Proudly sourced in the USA - our garden seeds are grown, harvested, and packaged in the USA. We support local farmers and are happy to produce this American-made product Heirloom - our seeds were tested and have the best germination ratings.
          </p>
        </div>

      
        <div className="md:w-1/2 relative mt-10 md:mt-0">
          <div className="relative w-full   rounded-full overflow-hidden">
            <img
              src={El}
              alt="Happy gardener"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeedraPromo;