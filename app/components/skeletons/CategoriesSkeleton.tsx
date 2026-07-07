import React from "react";

const CategoriesSkeleton = () => {
  return (
    <div className="flex flex-row justify-between items-center w-full ">
      <div className="flex flex-row border justify-around py-3 px-2 my-4 items-center max-w-[450px] xl:max-w-[700px] overflow-x-auto customScroll rounded-xl ">
        <div className="h-10 bg-gray-200 rounded w-20 inline-block mx-1"></div>
        <div className="h-10 bg-gray-200 rounded w-20 inline-block mx-1"></div>
        <div className="h-10 bg-gray-200 rounded w-20 inline-block mx-1"></div>
        <div className="h-10 bg-gray-200 rounded w-20 inline-block mx-1"></div>
        <div className="h-10 bg-gray-200 rounded w-20 inline-block mx-1"></div>
      </div>
    </div>
  );
};

export default CategoriesSkeleton;
