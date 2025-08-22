import DoubleFlipText from "@/componets/animations/DoubleFlipText";
import React from "react";

const bgImage = "/home/uxai.jpg"; // Replace with the actual path to your background image

export default function UxAi() {
    return (
        <section
            className="relative h-[500px] md:h-[800px] flex flex-col justify-center items-center text-center overflow-hidden"
            style={{
               
                backgroundImage: ` url(${bgImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                
            }}
        >
            {/* Overlay for better text contrast */}
            <div className="absolute inset-0 bg-black/40 z-10" />

            {/* Content */}
            <div className="relative z-20 flex flex-col items-center px-4 py-[50%]">
                <h1 className="text-white font-bold text-4xl sm:text-6xl md:text-7xl mb-6">
                    Golden Standard In UX + AI
                </h1>
                <p className="text-white text-lg sm:text-2xl font-medium max-w-2xl mb-8">
                    Look, we’ve been designing AI experiences since 2017, and we’re not just dabbling in it; we’re dominating. We’ve tackled Adtech, Salestech, Fintech, Legaltech, Media — you name it.
                </p>
                <p className="text-white text-xl font-semibold mb-8">
                    Want to see how we do it?
                </p>
                <a
                    href="#"
                    className=" inline-flex items-center px-8 py-4 bg-white text-black font-semibold rounded-full shadow-lg hover:bg-gray-100 transition"
                >
                    <DoubleFlipText text={"CHECK OUR UX + AI INNOVATIONS HERE"}/> 
                    <span className="ml-2 text-lg">&#8594;</span>
                </a>
            </div>
        </section>
    );
}
