import React from "react";

function Herosection() {
    return (
        <div
            className="
                relative
                bg-[url('/home/Herobg.jpeg')]
                bg-cover
                bg-center
                h-screen
                w-full
                flex
                items-center
                justify-center
            "
        >
            <div className="absolute inset-0 bg-black bg-opacity-60"></div>
            <div className="relative z-10 flex flex-col items-center justify-center w-full px-4">
                <h1 className="text-6xl md:text-7xl font-bold text-center text-white mb-6">
                    The Best source of Free <br />
                    <span className="text-[#19b859]">AI Tools</span>
                </h1>
                <p className="text-xl md:text-2xl text-center text-white mb-8 max-w-2xl">
                    Stay Ahead of the Curve with the Best Curated Directory<br />
                    of AI Resources ⚡ Updated Daily
                </p>
                
            </div>
        </div>
    );
}

export default Herosection;