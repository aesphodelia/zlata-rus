'use client';

import React, { useEffect, useState } from 'react';

export function Preloader() {
    const [isVisible, setIsVisible] = useState(true);
    const [opacity, setOpacity] = useState(1);

    useEffect(() => {
        // Start fading out after 2 seconds
        const fadeTimer = setTimeout(() => {
            setOpacity(0);
        }, 2000);

        // Remove from DOM after fade completes (2s + 500ms transition)
        const removeTimer = setTimeout(() => {
            setIsVisible(false);
        }, 2500);

        return () => {
            clearTimeout(fadeTimer);
            clearTimeout(removeTimer);
        };
    }, []);

    if (!isVisible) return null;

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1C3B3E] transition-opacity duration-500 ease-in-out"
            style={{ opacity: opacity }}
        >
            <div className="relative flex flex-col items-center">
                <div className="w-32 md:w-48 animate-pulse">
                    <img src="/assets/logo.svg" alt="Загрузка..." className="w-full h-auto object-contain drop-shadow-[0_0_15px_rgba(215,181,109,0.5)]" />
                </div>
                <div className="mt-8 flex gap-2">
                    <div className="w-3 h-3 bg-[#D7B56D] rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                    <div className="w-3 h-3 bg-[#D7B56D] rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-3 h-3 bg-[#D7B56D] rounded-full animate-bounce"></div>
                </div>
            </div>
        </div>
    );
}
