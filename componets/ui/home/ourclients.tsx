import React from "react";

const clients = [
    {
        logo: (
            <svg className="w-10 h-10 mb-2" viewBox="0 0 40 40" fill="none">
                {/* Shopify logo */}
                <text x="0" y="30" fontSize="32" fontFamily="Arial" fontWeight="bold" fill="white">S</text>
            </svg>
        ),
        name: "shopify",
        description:
            "We enhanced the UX for advanced Shopify analytics, helping Peel raise $6M and leading to its acquisition by Shopify.",
    },
    {
        logo: (
            <svg className="w-10 h-10 mb-2" viewBox="0 0 40 40" fill="none">
                {/* Boeing logo */}
                <circle cx="20" cy="20" r="18" stroke="white" strokeWidth="2" />
                <rect x="10" y="18" width="20" height="4" fill="white" />
            </svg>
        ),
        name: "BOEING",
        description:
            "Streamlining Boeing’s blueprint approval process, we optimized and simplified company-wide procedures.",
    },
    {
        logo: (
            <svg className="w-10 h-10 mb-2" viewBox="0 0 40 40" fill="none">
                {/* Blade logo */}
                <rect x="8" y="16" width="24" height="8" rx="4" fill="white" />
            </svg>
        ),
        name: "BLADE",
        description:
            "Supporting Blade’s marketing activities in the US and Europe, we boosted their market presence and engagement.",
    },
    {
        logo: (
            <svg className="w-10 h-10 mb-2" viewBox="0 0 40 40" fill="none">
                {/* HP logo */}
                <circle cx="20" cy="20" r="18" stroke="white" strokeWidth="2" />
                <text x="10" y="28" fontSize="18" fontFamily="Arial" fontWeight="bold" fill="white">hp</text>
            </svg>
        ),
        name: "HP",
        description:
            "We transformed internal communication and onboarding at Hewlett Packard by creating a series of engaging motion reels, making the training process more effective.",
    },
    {
        logo: (
            <svg className="w-10 h-10 mb-2" viewBox="0 0 40 40" fill="none">
                {/* VT.COM logo */}
                <circle cx="20" cy="20" r="18" stroke="white" strokeWidth="2" />
                <text x="7" y="28" fontSize="16" fontFamily="Arial" fontWeight="bold" fill="white">VT.COM</text>
            </svg>
        ),
        name: "VT.COM",
        description:
            "Designed an AI + News platform for content company founded by Patric Bet-David.",
    },
    {
        logo: (
            <svg className="w-10 h-10 mb-2" viewBox="0 0 40 40" fill="none">
                {/* Corel Draw logo */}
                <ellipse cx="20" cy="20" rx="16" ry="8" stroke="white" strokeWidth="2" />
            </svg>
        ),
        name: "Corel DRAW",
        description:
            "Improving UX on Corel Draw’s landing pages, we enhanced user experience and engagement.",
    },
    {
        logo: (
            <svg className="w-10 h-10 mb-2" viewBox="0 0 40 40" fill="none">
                {/* Abu Dhabi University logo */}
                <rect x="8" y="8" width="24" height="24" fill="white" />
            </svg>
        ),
        name: "Abu Dhabi University",
        description:
            "Creating a new learning experience for Abu Dhabi University, we drove educational innovation and engagement.",
    },
    {
        logo: (
            <svg className="w-10 h-10 mb-2" viewBox="0 0 40 40" fill="none">
                {/* Merkle logo */}
                <rect x="10" y="18" width="20" height="4" fill="white" />
            </svg>
        ),
        name: "MERKLE",
        description:
            "Designing digital campaigns for Merkle, we attracted more customers and drove engagement.",
    },
    {
        logo: (
            <svg className="w-10 h-10 mb-2" viewBox="0 0 40 40" fill="none">
                {/* Sopra Banking Software logo */}
                <circle cx="20" cy="20" r="18" stroke="white" strokeWidth="2" />
                <rect x="14" y="14" width="12" height="12" fill="white" />
            </svg>
        ),
        name: "Sopra Banking Software",
        description:
            "We uplifted Sopra Banking Software website design system for scalability, enhancing their digital presence.",
    },
];

const OurClients = () => (
    <section className="bg-black text-white py-16 px-4 md:px-16">
        <div className="max-w-7xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold mb-6">Our clients</h2>
            <p className="text-lg md:text-2xl mb-12 text-gray-300 max-w-3xl">
                Whether you're an AI startup aiming for Series D or an established brand seeking a digital transformation, our award-winning team will take your user-experience to the next level.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
                {clients.map((client, idx) => (
                    <div key={idx} className="flex flex-col items-start bg-[#18181b] rounded-xl p-6 hover:shadow-lg transition">
                        {client.logo}
                        <span className="font-bold text-xl mb-2">{client.name}</span>
                        <p className="text-gray-300 text-base">{client.description}</p>
                    </div>
                ))}
            </div>
            <button className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white font-semibold py-3 px-8 rounded-full transition">
                READ ALL OUTCOMES
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
            </button>
        </div>
    </section>
);

export default OurClients;