'use client'
import Link from "next/link";
import React, { useState, useRef } from "react";

const VideoSection: React.FC = () => {
    const [arrowPos, setArrowPos] = useState({ x: 0, y: 0 });
    const [targetPos, setTargetPos] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    React.useEffect(() => {
        let animationFrame: number;
        const animate = () => {
            setArrowPos(prev => {
                const dx = targetPos.x - prev.x;
                const dy = targetPos.y - prev.y;
                const factor = 0.2;
                if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) {
                    return targetPos;
                }
                return {
                    x: prev.x + dx * factor,
                    y: prev.y + dy * factor,
                };
            });
            animationFrame = requestAnimationFrame(animate);
        };
        if (isHovered) {
            animationFrame = requestAnimationFrame(animate);
        }
        return () => cancelAnimationFrame(animationFrame);
    }, [targetPos, isHovered]);

    const handleMouseMove = (e: React.MouseEvent<HTMLVideoElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        let x = e.clientX - rect.left;
        let y = e.clientY - rect.top;
        x = Math.max(0, Math.min(x, rect.width));
        y = Math.max(0, Math.min(y, rect.height));
        setTargetPos({ x, y });
    };

    return (
        <section className="m-0 px-4 pt-8 md:px-12 lg:px-24 overflow-hidden flex items-center justify-center bg-black relative ">
            <div className="relative w-full max-w-full max-h-screen mb-14">
                <video
                    ref={videoRef}
                    src="https://lazarev.kiev.ua/la24/showreel_preview_1920_v3.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    controls={false}
                    className="rounded-lg w-full h-[500px] md:h-full object-cover block"
                    poster=""
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    onMouseMove={handleMouseMove}
                >
                    Your browser does not support the video tag.
                </video>
                {/* Arrow overlay */}
                
                {isHovered && (
                    <div
                        className={`absolute p-9 rounded-full pointer-events-none transition-colors  duration-300 transform -translate-x-1/2 -translate-y-1/2 ${isHovered ? "bg-green-500 text-white" : "bg-gray-700"}`}
                        style={{
                            left: arrowPos.x,
                            top: arrowPos.y,
                        }}
                    ><Link href={'#video-section'}>
                         our  </Link>
                        
                       
                    </div>
                )}
            </div>
        </section>
    );
};

export default VideoSection;
