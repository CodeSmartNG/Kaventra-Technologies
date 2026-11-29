import React from 'react';

const ProductCard = ({ icon, title }) => {
  return (
    <div className="border border-gray-200 rounded-xl p-4 bg-white hover:shadow-md transition-shadow">
      <div className="text-blue-600 mb-2">
        {icon}
      </div>
      <h3 className="text-gray-800 font-medium text-sm leading-snug">
        {title}
      </h3>
    </div>
  );
};

export default ProductCard;
