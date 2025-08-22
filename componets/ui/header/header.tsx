'use client'
import React, { useEffect, useState } from "react";
import { IoClose, IoReorderTwoOutline } from "react-icons/io5";
import Link from "next/link";
import { SlArrowDown, SlArrowUp } from "react-icons/sl";

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [ToolsOpen, setToolsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    // const [isSticky, setIsSticky] = useState(false); // New state to control header stickiness
    // useEffect hook to add and clean up the scroll event listener
    useEffect(() => {
        const handleScroll = () => {
            // Check if the scroll position is greater than, say, 50 pixels
            // You can adjust this threshold as needed
            const offset = window.scrollY;
            if (offset > 0) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        // Add the event listener when the component mounts
        window.addEventListener('scroll', handleScroll);

        // Clean up the event listener when the component unmounts
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);
    

    return (
        <header className={` ${scrolled ? 'bg-[#131313]': ' bg-transparent'}  py-5 w-full fixed top-0 left-0 z-50 uppercase`}>
            <div className="max-w-[1400px] mx-auto flex items-center justify-between px-4">
                {/* Logo */}
                <Link href={"/"}
                >
                <div className="font-bold text-2xl text-white tracking-wide">
                    LAZAREV.
                </div></Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:block">
                    <ul className="flex items-center gap-8 list-none m-0 p-0 ">
                        <li className="font-bold text-white text-[15px] hover:text-[#19b859]"><Link href={'/about'}>About</Link></li>
                        <li className="font-bold text-white text-[15px] flex items-center hover:text-[#19b859] gap-2" onClick={() => setToolsOpen(!ToolsOpen)} >
                            Tools
                            <span className="ml-1 text-xs">{ToolsOpen ? <SlArrowDown />:<SlArrowUp />}</span>
                        </li>
                        <li className="font-bold text-white text-[15px] hover:text-[#19b859]"><Link href={'/guide'}>Guide</Link></li>
                        <li className="font-bold text-white text-[15px] hover:text-[#19b859]"><Link href={'/contact'}>Contact us</Link></li>
                    </ul>
                </nav>

                {/* Desktop Button */}
                <div className="group relative">
                    <button
                    className="hidden md:flex bg-[#19b859] text-white font-bold text-[15px] border-none rounded-full  items-center cursor-pointer gap-2 overflow-hidden relative z-10 transition-all duration-300" >
                        {/* Animated overlay that slides in */}
                        <span className="absolute inset-0 bg-black w-0 group-hover:w-full transition-all duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] origin-left rounded-full z-0"></span>
                        {/* Text content */}
                        <span className="relative z-10 flex items-center">
                            <span className="transition-all px-6 py-2 duration-150 group-hover:text-white">
                                Login
                            </span>
                            <span className="ml-2 bg-[#19b859] px-6 py-2 rounded-full w-6  flex items-center justify-center text-lg transition-all duration-300 group-hover:scale-110">
                                ↗
                            </span>
                            </span>
                    </button>
                </div>  

                {/* Mobile Icons */}
                <div className="flex md:hidden items-center gap-3">
                    <button
                        className="bg-[#3a3a3a] w-10 h-10 rounded-full flex items-center justify-center"
                        onClick={() => setMenuOpen(true)}
                        aria-label="Open menu"
                    >
                        <IoReorderTwoOutline size={22} color="#fff" />
                    </button>
                </div>
            </div>

            {/* Mobile Menu with smooth transition */}
            <div
                className={`fixed inset-0 bg-[#131313] z-50 flex flex-col transition-transform duration-300 ease-in-out ${
                    menuOpen ? 'translate-x-0 opacity-100 pointer-events-auto' : 'translate-x-full opacity-0 pointer-events-none'
                }`}
                style={{ willChange: 'transform, opacity' }}
            >
                {/* Top bar with logo and icons */}
                <div className="flex items-center justify-between px-4 pt-6 pb-8">
                    <div className="font-bold text-2xl text-white tracking-wide">
                        <Link href={"/"}>
                        LAZAREV.</Link>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            className="bg-[#3a3a3a] w-10 h-10 rounded-full flex items-center justify-center"
                            onClick={() => setMenuOpen(false)}
                            aria-label="Close menu"
                        >
                            <IoClose size={22} color="#fff" />
                        </button>
                    </div>
                </div>
                {/* Menu items */}
                <nav className="flex-1 flex flex-col justify-start px-4">
                    <ul className="flex flex-col gap-8 mt-8 list-none m-0 p-0">
                        <li className="font-bold text-white text-xl border-b border-[#3a3a3a] pb-4 hover:text-[#19b859]"><Link href={'/about'}>About</Link></li>
                        <li className="font-bold text-white text-xl flex items-center justify-between border-b border-[#3a3a3a] pb-4 " onClick={() => setToolsOpen(!ToolsOpen)}>
                            Tools
                            <span className="ml-2 text-white text-xl">{ToolsOpen ? <SlArrowDown />:<SlArrowUp />}</span>
                        </li>
                        <li className="font-bold text-white text-xl border-b border-[#3a3a3a] pb-4 hover:text-[#19b859]"><Link href={'/guide'}>Guide</Link></li>
                        <li className="font-bold text-white text-xl border-b border-[#3a3a3a] pb-4 hover:text-[#19b859]"> <Link href={'/contact'}>Contact us</Link></li>
                    </ul>
                    {/* Contact button */}
                    <div className="mt-auto flex justify-center py-8 group">
                    <button className="relative bg-[#19b859] text-white font-bold text-[15px] rounded-full px-10 py-4 flex items-center justify-center gap-2 w-full max-w-md overflow-hidden transition-all duration-500">
                        {/* Animated overlay */}
                        <span className="absolute inset-0 bg-black w-0 group-hover:w-full transition-all duration-500 ease-[cubic-bezier(0.8,0,0.2,1)] origin-left rounded-full"></span>
                        {/* Content */}
                        <span className="relative z-10 flex items-center">
                            <span className="transition-all duration-300 group-hover:translate-x-[-4px]">
                                Login
                            </span>
                            <span className="ml-2 bg-[#19b859] rounded-full w-6 h-6 flex items-center justify-center text-lg transition-all duration-500 group-hover:scale-110 group-hover:translate-x-1"> 
                                ↗
                            </span>
                            </span>
                    </button>
                   </div>
                </nav>
            </div>
        </header>
    );
}
