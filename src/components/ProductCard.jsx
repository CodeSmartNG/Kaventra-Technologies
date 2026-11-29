import React from 'react';

const ProductCard = ({ icon, title }) => {
  return (
    <div className="border border-gray-200 rounded-xl p-5 bg-white hover:shadow-lg hover:border-blue-200 transition-all duration-300 cursor-pointer group flex flex-col items-start gap-3">
      <div className="p-2 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
        {icon}
      </div>
      <h3 className="text-gray-800 font-semibold text-sm md:text-base leading-snug">
        {title}
      </h3>
    </div>
  );
};

export default ProductCard;
