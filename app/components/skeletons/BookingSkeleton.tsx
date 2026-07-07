
type Props = {}

function BookingSkeleton({}: Props) {
  return (
     <main className="mx-auto px-1 mt-8 w-full">

        <div className="grid " id="comparison-view">
            
            
            <div id="skeleton-column" className="bg-white shadow-sm p-2 sm:p-8 transition-all duration-300">

                
               
                <div>
                   
                    <div className="mb-5">
                        <div className="skeleton w-36 h-6 mb-3"></div>
                        <div className="space-y-2">
                            <div className="skeleton w-24 h-4"></div>
                            <div className="skeleton w-full h-12 rounded-lg"></div> 
                        </div>
                    </div>

                
                    <div className="mb-6">
                        <div className="skeleton w-28 h-5 mb-1.5"></div> 
                        <div className="skeleton w-3/4 h-5 mb-1.5 ml-2"></div> 
                        <div className="skeleton w-32 h-10 rounded-lg mb-6"></div> 

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                            <div className="space-y-2">
                                <div className="skeleton w-12 h-4"></div>
                                <div className="skeleton w-full h-12 rounded-lg"></div>
                            </div>
                            <div className="space-y-2">
                                <div className="skeleton w-20 h-4"></div>
                                <div className="skeleton w-full h-12 rounded-lg"></div>
                            </div>
                            <div className="space-y-2">
                                <div className="skeleton w-16 h-4"></div>
                                <div className="skeleton w-full h-12 rounded-lg"></div>
                            </div>
                        </div>

                
                        <div className="space-y-2 mb-6">
                            <div className="skeleton w-24 h-4"></div>
                            <div className="skeleton w-full h-12 rounded-lg"></div>
                        </div>

                      
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                           
                            <div className="flex items-center gap-4">
                                <div className="skeleton w-24 h-5"></div>
                                <div className="flex gap-3 items-center">
                                    <div className="skeleton w-4 h-4 rounded-full"></div>
                                    <div className="skeleton w-14 h-4"></div>
                                    <div className="skeleton w-4 h-4 rounded-full"></div>
                                    <div className="skeleton w-20 h-4"></div>
                                </div>
                            </div>
                           
                            <div className="flex items-center gap-4">
                                <div className="skeleton w-28 h-5"></div>
                                <div className="flex gap-3 items-center">
                                    <div className="skeleton w-4 h-4 rounded-full"></div>
                                    <div className="skeleton w-8 h-4"></div>
                                    <div className="skeleton w-4 h-4 rounded-full"></div>
                                    <div className="skeleton w-8 h-4"></div>
                                </div>
                            </div>
                        </div>

                    
                        <div className="space-y-2 mb-6">
                            <div className="skeleton w-12 h-4"></div>
                            <div className="skeleton w-full h-24 rounded-lg"></div>
                        </div>
                    </div>

                 
                    <div className="border-t border-dashed border-slate-300 my-6"></div>

                  
                    <div className="mb-6">
                        <div className="skeleton w-28 h-5 mb-5"></div>
                        <div className="space-y-2">
                            <div className="skeleton w-12 h-4"></div> 
                            <div className="skeleton w-44 h-10 rounded-lg"></div> 
                        </div>
                    </div>
                </div>
            </div>

        
           
        </div>
    </main>
  )
}

export default BookingSkeleton