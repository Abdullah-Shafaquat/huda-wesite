"use client";
import React, { useRef } from "react";

const videoSources = [
    "https://lazarev.kiev.ua/la24/money-vp9-chrome.webm",
    "https://lazarev.kiev.ua/la24/awards-vp9-chrome.webm",
    "https://lazarev.kiev.ua/la24/SF-vp9-chrome.webm",
];
export default function StatsContainer() {
    const videoRefs = [useRef<HTMLVideoElement>(null), useRef<HTMLVideoElement>(null), useRef<HTMLVideoElement>(null)];

    const handleMouseEnter = (idx: number) => {
        const video = videoRefs[idx].current;
        if (video) {
            video.currentTime = 0;
            video.play();
        }
    };

    const handleMouseLeave = (idx: number) => {
        const video = videoRefs[idx].current;
        if (video) {
            video.pause();
            video.currentTime = 0;
        }
    };

    return (
        <div className="min-h-screen bg-[#111] flex items-center justify-center px-4 md:px-20 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-7xl">
                {videoSources.map((src, idx) => (
                    <div
                        key={idx}
                        className="relative group bg-[#191919] rounded-2xl p-8 flex flex-col justify-between min-h-[260px] shadow-lg overflow-hidden"
                        onMouseEnter={() => handleMouseEnter(idx)}
                        onMouseLeave={() => handleMouseLeave(idx)}
                    >
                        <video
                            ref={videoRefs[idx]}
                            className={`absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}
                            src={src}
                            loop
                            muted
                            playsInline
                        />
                        <span className="text-xs text-neutral-500 mb-8 relative z-10">{`/ 0${idx + 1}`}</span>
                        <div className="relative z-10">
                            <div className="text-4xl md:text-5xl font-bold text-white mb-3">
                                {idx === 0 ? "$500M+" : idx === 1 ? "120+" : "2015"}
                            </div>
                            <div className="text-neutral-300 text-base">
                                {idx === 0
                                    ? "in funding secured for our clients"
                                    : idx === 1
                                    ? "Awards backing our excellence"
                                    : "Founded, 9 years of experience"}
                            </div>
                        </div>
                    </div>
                ))}
                {/* Bottom 2 cards */}
                <div className="md:col-span-2 flex flex-col gap-6">
                    <div className="bg-[#191919] rounded-2xl p-8 flex flex-col justify-end min-h-[180px] shadow-lg h-full">
                        <span className="text-xs text-neutral-500 mb-8">/ 04</span>
                        <div>
                            <div className="text-4xl md:text-5xl font-bold text-white mb-3">
                                San Francisco
                            </div>
                            <div className="text-neutral-300 text-base">
                                Based in heart of AI
                            </div>
                        </div>
                    </div>
                </div>
                <div className="md:col-span-1 flex flex-col gap-6">
                    <div className="bg-[#191919] rounded-2xl p-8 flex flex-col justify-end min-h-[180px] shadow-lg h-full">
                        <span className="text-xs text-neutral-500 mb-8">/ 05</span>
                        <div>
                            <div className="text-3xl md:text-4xl font-bold text-white mb-3">
                                All-in-One Solution
                            </div>
                            <div className="text-neutral-300 text-base">
                                From user-research to scalable design systems <br />
                                we've got you covered
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
