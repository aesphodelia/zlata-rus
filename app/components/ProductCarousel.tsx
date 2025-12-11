'use client';

import React from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';

type Product = {
    name: string;
    image: string;
    link: string;
};

interface ProductCarouselProps {
    products: ReadonlyArray<Product>;
}

export function ProductCarousel({ products }: ProductCarouselProps) {
    const [emblaRef, emblaApi] = useEmblaCarousel(
        { loop: true, align: 'center' },
        [Autoplay({ delay: 3000, stopOnInteraction: false })]
    );
    const [selectedIndex, setSelectedIndex] = useState(0);

    const onSelect = useCallback(() => {
        if (!emblaApi) return;
        setSelectedIndex(emblaApi.selectedScrollSnap());
    }, [emblaApi]);

    useEffect(() => {
        if (!emblaApi) return;
        onSelect();
        emblaApi.on('select', onSelect);
        emblaApi.on('reInit', onSelect);
        return () => {
            emblaApi.off('select', onSelect);
            emblaApi.off('reInit', onSelect);
        };
    }, [emblaApi, onSelect]);

    return (
        <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex -ml-4 touch-pan-y">
                {products.map((product, index) => (
                    <div
                        key={product.name}
                        className={`flex-[0_0_85%] min-w-0 pl-4 relative transition-opacity duration-300 ${index === selectedIndex ? 'opacity-100' : 'opacity-50'
                            }`}
                    >
                        <div className="border border-[#D7B56D] relative overflow-hidden rounded-2xl pt-6 pb-6 bg-[#1C3B3E] text-center shadow-lg shadow-neutral-500 h-full flex flex-col justify-between">
                            <div className="absolute inset-x-4 top-6"></div>
                            <div className="w-full mb-4 flex items-center justify-center relative z-10 p-2">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="h-48 max-h-48 object-contain"
                                />
                            </div>
                            <div className="relative z-20 px-2 mt-auto">
                                <h3 className="text-md font-bold mb-2 uppercase tracking-wide bg-linear-to-r from-[#7C622B] to-[#FFD170] bg-clip-text w-fit text-transparent mx-auto">
                                    {product.name}
                                </h3>
                                <p className="text-sm text-[#D7B56D] bg-clip-text">
                                    Цену уточняйте у менеджера
                                </p>
                                <div className="w-full bg-[#D7B56D] h-px my-4 opacity-50"></div>
                                <Link
                                    href={product.link ?? '#contacts'}
                                    className="relative inline-flex justify-center text-sm text-[#D7B56D] transition-all duration-300 group cursor-pointer hover:text-[#fed272eb]"
                                >
                                    <span className="pr-2">Узнать подробнее</span>
                                    <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-[#D7B56D] transition-all duration-300 group-hover:w-full"></span>
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
