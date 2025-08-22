'use client';
import React, { useEffect, useRef } from "react";
import { useRouter } from "next/router";

const VIDEO_URL = "https://lazarev.kiev.ua/la24/la-reel--min.mp4";

const VideoSection2: React.FC = () => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const router = useRouter();

    useEffect(() => {
        const handleReload = () => {
            router.push("/");
        };

        window.addEventListener("beforeunload", handleReload);

        return () => {
            window.removeEventListener("beforeunload", handleReload);
        };
    }, [router]);

    return (
        <div className="fixed inset-0 w-screen h-screen bg-black z-[9999]" id="video-section">
            <video
                ref={videoRef}
                src={VIDEO_URL}
                autoPlay
                loop
                muted
                controls
                className="w-screen h-screen object-cover"
            />
        </div>
    );
};

export default VideoSection2;
