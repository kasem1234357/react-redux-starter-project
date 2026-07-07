import React from "react";

const PosSkeleton = () => {
  return (
    <div className="px-3 w-full animate-pulse">
      <div className="flex justify-between gap-5 w-full">
        <div className="w-full">
          <div className="flex flex-row justify-between items-center w-full ">
            <div className="flex flex-row border justify-around py-3 px-2 my-4 items-center max-w-[450px] xl:max-w-[700px] overflow-x-auto customScroll rounded-xl ">
              <div className="h-10 bg-gray-200 rounded w-20 inline-block mx-1"></div>
              <div className="h-10 bg-gray-200 rounded w-20 inline-block mx-1"></div>
              <div className="h-10 bg-gray-200 rounded w-20 inline-block mx-1"></div>
              <div className="h-10 bg-gray-200 rounded w-20 inline-block mx-1"></div>
              <div className="h-10 bg-gray-200 rounded w-20 inline-block mx-1"></div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-4 lg:grid-cols-2 xl:grid-cols-4">
            {[1, 2, 3, 4].map(() => {
              return (
                <div className="max-w-[375px] lg:max-w-[375px] px-3 py-3 flex flex-col border select-none shadow-sm rounded-xl space-y-2 animate-pulse">
                  <div className="h-40 bg-gray-200 rounded"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  <div className="h-4 bg-gray-200 rounded w-full"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="flex justify-between">
                    <div className="flex flex-row justify-center items-center space-x-2">
                      <div className="h-7 w-7 bg-gray-200 rounded"></div>
                      <div className="h-5 w-14 bg-gray-200 rounded"></div>
                    </div>
                    <div className="flex justify-center items-center space-x-2">
                      <div className="h-6 w-6 bg-gray-200 rounded"></div>
                      <div className="h-4 w-4 bg-gray-200 rounded"></div>
                      <div className="h-6 w-6 bg-gray-200 rounded"></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PosSkeleton;
