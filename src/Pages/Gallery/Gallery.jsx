
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
// import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import { useEffect, useRef, useState } from 'react';
import { Thumbnails } from 'yet-another-react-lightbox/plugins';
// import { MotionConfig } from 'framer-motion';
import { motion } from 'framer-motion';

const Gallery = () => {
    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);
    const [visibleCount, setVisibleCount] = useState(10);
    const observerRef = useRef();

    const allImages = [
        { src: 'https://i.ibb.co.com/TBWCStmZ/10.jpg' },
        { src: 'https://i.ibb.co.com/T9MNxN7/9.jpg' },
        { src: 'https://i.ibb.co.com/Kjv3Rb5L/8.jpg' },
        { src: 'https://i.ibb.co.com/xK570CQH/7.jpg' },
        { src: 'https://i.ibb.co.com/hFgXDXTQ/6.jpg' },
        { src: 'https://i.ibb.co.com/gbRL7xD4/5.jpg' },
        { src: 'https://i.ibb.co.com/chfdshqq/4.jpg' },
        { src: 'https://i.ibb.co.com/XZq4Mc99/3.jpg' },
        { src: 'https://i.ibb.co.com/mC4NCNdd/2.jpg' },
        { src: 'https://i.ibb.co.com/ccK5PxHy/1.jpg' }
    ];

    const visibleImages = allImages.slice(1, visibleCount);

    // Intersection Observer for Infinite Scroll
    useEffect(() => {
        const observer = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting && visibleCount < allImages.length) {
                setTimeout(() => {
                    setVisibleCount(prev => prev + 10);
                }, 500);
            }
        });

        if (observerRef.current) observer.observe(observerRef.current);

        return () => {
            if (observerRef.current) observer.unobserve(observerRef.current);
        };
    }, [visibleCount, allImages.length]);

    return (
        <div>
            {/* Title Section */}
            <div className="bg-[#37324C] text-white py-10 flex justify-center items-center text-center">
                <h1 className="md:text-4xl text-2xl font-bold">Food Gallery</h1>
            </div>

            {/* Image Grid */}
            <div className="p-6 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-7xl mx-auto">
                {visibleImages.map((img, i) => (
                    <motion.div
                        key={i}
                        onClick={() => {
                            setIndex(i);
                            setOpen(true);
                        }}
                        className="cursor-pointer rounded-lg overflow-hidden shadow-lg"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: i * 0.05 }}
                    >
                        <img src={img.src} alt={`Food ${i + 1}`} className="w-full h-48 object-cover hover:scale-105 transition-transform duration-200" />
                    </motion.div>
                ))}
            </div>

            {/* Load More Trigger */}
            {visibleCount < allImages.length && (
                <div ref={observerRef} className="text-center py-6 text-[#8D4974] font-semibold">
                    Loading more...
                </div>
            )}

            {/* Lightbox */}
            <Lightbox
                open={open}
                close={() => setOpen(false)}
                index={index}
                slides={visibleImages}
                plugins={[Thumbnails]}
            />
        </div>
    );
};

export default Gallery;
