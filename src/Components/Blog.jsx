import React from 'react';
import Im from '../assets/img/Im.png';
import Cl from '../assets/img/Cl.png';
import Ko from '../assets/img/Ko.png';
import Fr from '../assets/img/Fr.png';

const Blog = () => {
  return (
    <div className="py-12 px-4 md:px-8 lg:px-12 max-w-[1300px] mx-auto">
    
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
        <h1 className="font-lexend font-semibold text-[36px] leading-[54px] tracking-[-0.05em] text-[#1F2533]">
          Our blog.
        </h1>
        <button className="mt-4 md:mt-0 w-full md:w-auto h-[51px] border border-[#EFEFEF] rounded-[8px] px-[33px] py-[11px] text-[#359740] font-medium">
          Go to our blog
        </button>
      </div>

      
      <div className="flex flex-col lg:flex-row gap-8">
      
        <div className="lg:w-2/3">
          <div className="bg-[#EAF1EB] rounded-[12px] p-6 flex flex-col md:flex-row gap-6">
            <div className="md:w-2/3">
              <div className="flex items-center gap-2 mb-4">
                <img src={Cl} alt="Calendar" className="w-4 h-4" />
                <p className="font-normal text-[14px] text-[#70737C]">12.09.2021</p>
              </div>
              <h2 className="font-lexend font-semibold text-[24px] leading-[31.5px] tracking-[-0.02em] text-[#1F2533] mb-4">
                How to plant spinach correctly in winter
              </h2>
              <p className="text-[14px] text-[#70737C] mb-6">
                In most areas, successive sowing can be done from early spring until early winter, but more often during hotter months...
              </p>
              <button className="w-full md:w-auto h-[51px] bg-white rounded-[8px] border border-[#EFEFEF] px-[33px] py-[11px] text-[#359740] font-medium">
                Read
              </button>
            </div>
            <div className="md:w-1/3 flex justify-center">
              <img src={Im} alt="Blog" className="w-full max-w-[200px] h-auto rounded-lg object-contain" />
            </div>
          </div>

        
          <div className="hidden lg:grid grid-cols-2 gap-8 mt-8">
            <div className="bg-[#EFF2F8] rounded-[12px] p-6">
              <div className="flex items-center gap-2 mb-4">
                <img src={Cl} alt="Calendar" className="w-4 h-4" />
                <p className="font-normal text-[14px] text-[#70737C]">12.09.2021</p>
              </div>
              <h2 className="font-lexend font-semibold text-[24px] leading-[31.5px] tracking-[-0.02em] text-[#1F2533] mb-6">
                How to plant spinach correctly in winter
              </h2>
              <button className="w-full h-[51px] bg-white rounded-[8px] border border-[#EFEFEF] px-[33px] py-[11px] text-[#359740] font-medium">
                Read
              </button>
              <img src={Ko} alt="Blog" className="mt-4 w-full rounded-[9px] object-cover" />
            </div>

            <div className="bg-[#EFF2F8] rounded-[12px] p-6">
              <div className="flex items-center gap-2 mb-4">
                <img src={Cl} alt="Calendar" className="w-4 h-4" />
                <p className="font-normal text-[14px] text-[#70737C]">12.09.2021</p>
              </div>
              <h2 className="font-lexend font-semibold text-[24px] leading-[31.5px] tracking-[-0.02em] text-[#1F2533] mb-6">
                How to plant spinach correctly in winter
              </h2>
              <button className="w-full h-[51px] bg-white rounded-[8px] border border-[#EFEFEF] px-[33px] py-[11px] text-[#359740] font-medium">
                Read
              </button>
              <img src={Ko} alt="Blog" className="mt-4 w-full rounded-[9px] object-cover" />
            </div>
          </div>
        </div>

       
        <div className="lg:w-1/3">
          <div className="bg-[#EFF2F8] rounded-[12px] p-6 ">
            <div className="flex items-center  gap-2 mb-4">
              <img src={Cl} alt="Calendar" className="w-4 h-4" />
              <p className="font-normal text-[14px] text-[#70737C]">12.09.2021</p>
            </div>
            <h2 className="font-lexend font-semibold text-[24px] leading-[31.5px] tracking-[-0.02em] text-[#1F2533] mb-4">
              How to plant spinach correctly in winter
            </h2>
            <p className="text-[14px] text-[#70737C] mb-6">
              In most areas, successive sowing can be done from early spring until early winter, but more often during hotter months...
            </p>
            <button className="w-full h-[51px] bg-white rounded-[8px] border border-[#EFEFEF] px-[33px] py-[11px] text-[#359740] font-medium mb-4">
              Read
            </button>
            <img src={Fr} alt="Blog" className="w-78 rounded-[9px] object-cover" />
          </div>
        </div>
      </div>

      
      <div className="lg:hidden grid  grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        <div className="bg-[#EFF2F8] rounded-[12px] p-6">
          <div className="flex items-center gap-2 mb-4">
            <img src={Cl} alt="Calendar" className="w-4 h-4" />
            <p className="font-normal text-[14px] text-[#70737C]">12.09.2021</p>
          </div>
          <h2 className="font-lexend font-semibold text-[24px] leading-[31.5px] tracking-[-0.02em] text-[#1F2533] mb-6">
            How to plant spinach correctly in winter
          </h2>
          <button className="w-full h-[51px] bg-white rounded-[8px] border border-[#EFEFEF] px-[33px] py-[11px] text-[#359740] font-medium">
            Read
          </button>
          <img src={Ko} alt="Blog" className="mt-4 w-full rounded-[9px] object-cover" />
        </div>

        <div className="bg-[#EFF2F8] rounded-[12px] p-6">
          <div className="flex items-center gap-2 mb-4">
            <img src={Cl} alt="" className="w-4 h-4" />
            <p className="font-normal text-[14px] text-[#70737C]">12.09.2021</p>
          </div>
          <h2 className="font-lexend font-semibold text-[24px] leading-[31.5px] tracking-[-0.02em] text-[#1F2533] mb-6">
            How to plant spinach correctly in winter
          </h2>
          <button className="w-full h-[51px] bg-white rounded-[8px] border border-[#EFEFEF] px-[33px] py-[11px] text-[#359740] font-medium">
            Read
          </button>
          <img src={Ko} alt="Blog" className="mt-4 w-full rounded-[9px] object-cover" />
        </div>
      </div>
    </div>
  );
};

export default Blog;