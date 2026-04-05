import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IoArrowBack, IoArrowForward } from 'react-icons/io5';
import { reelsData } from '../data/config';
import './Reels.css';

const Reels = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextReel = () => setCurrentIndex((p) => (p + 1) % reelsData.length);
    const prevReel = () => setCurrentIndex((p) => (p - 1 + reelsData.length) % reelsData.length);
    const getIdx   = (i) => (i + reelsData.length) % reelsData.length;

    const buildUrl = (rawUrl, params) => {
        const match = rawUrl.match(/vimeo\.com\/(\d+)/);
        const id = match ? match[1] : null;
        if (!id) return rawUrl;
        return `https://player.vimeo.com/video/${id}?${params}`;
    };

    // Active video: muted autoplay
    const activeUrl = (rawUrl) =>
        buildUrl(rawUrl, 'background=1&autoplay=1&loop=1&muted=1&autopause=0&dnt=1');

    // Side videos: no autoplay, lazy
    const sideUrl = (rawUrl) =>
        buildUrl(rawUrl, 'background=1&autoplay=0&loop=0&muted=1&dnt=1');

    return (
        <section className="reels-section">
            <div className="reels-container container">
                <div className="reels-stack-wrapper">
                    <div className="reels-stack">
                        <AnimatePresence mode="popLayout" initial={true}>

                            {/* Prev 2 — no iframe, just styled placeholder */}
                            <motion.div key={`p2-${getIdx(currentIndex-2)}`} className="reel-card reel-prev2"
                                initial={{ opacity:0, x:0, scale:0.5, rotateY:0 }}
                                whileInView={{ opacity:0.3, x:-400, scale:0.6, rotateY:45, filter:'blur(4px)' }}
                                viewport={{ once: true }}
                                exit={{ opacity:0, x:0, scale:0.3, rotateY:0 }}
                                transition={{ duration:0.8, ease:[0.16,1,0.3,1] }}>
                                <div className="reel-video-frame reel-placeholder" />
                            </motion.div>

                            {/* Prev 1 — load lazily, no autoplay */}
                            <motion.div key={`p1-${getIdx(currentIndex-1)}`} className="reel-card reel-prev1"
                                initial={{ opacity:0, x:0, scale:0.7, rotateY:0 }}
                                whileInView={{ opacity:0.6, x:-220, scale:0.8, rotateY:30, filter:'blur(2px)' }}
                                viewport={{ once: true }}
                                exit={{ opacity:0, x:0, scale:0.5, rotateY:0 }}
                                transition={{ duration:0.8, ease:[0.16,1,0.3,1] }}>
                                <div className="reel-video-frame">
                                    <iframe src={sideUrl(reelsData[getIdx(currentIndex-1)].videoUrl)}
                                        title="reel-prev"
                                        loading="lazy"
                                        frameBorder="0" allow="autoplay; fullscreen" />
                                </div>
                            </motion.div>

                            {/* Active Main — full autoplay */}
                            <motion.div key={`act-${currentIndex}`} className="reel-card reel-active"
                                initial={{ opacity:0, x:0, scale:0.5, rotateY:0 }}
                                whileInView={{ opacity:1, x:0, scale:1, rotateY:0, filter:'blur(0px)' }}
                                viewport={{ once: true }}
                                exit={{ opacity:0, x:0, scale:0.5, rotateY:0 }}
                                transition={{ duration:0.8, ease:[0.16,1,0.3,1] }}>
                                <div className="reel-video-frame main-frame">
                                    <iframe
                                        src={activeUrl(reelsData[currentIndex].videoUrl)}
                                        title="reel-active"
                                        frameBorder="0"
                                        allow="autoplay; fullscreen; picture-in-picture"
                                        allowFullScreen
                                    />
                                </div>
                            </motion.div>

                            {/* Next 1 — load lazily, no autoplay */}
                            <motion.div key={`n1-${getIdx(currentIndex+1)}`} className="reel-card reel-next1"
                                initial={{ opacity:0, x:0, scale:0.7, rotateY:0 }}
                                whileInView={{ opacity:0.6, x:220, scale:0.8, rotateY:-30, filter:'blur(2px)' }}
                                viewport={{ once: true }}
                                exit={{ opacity:0, x:0, scale:0.5, rotateY:0 }}
                                transition={{ duration:0.8, ease:[0.16,1,0.3,1] }}>
                                <div className="reel-video-frame">
                                    <iframe src={sideUrl(reelsData[getIdx(currentIndex+1)].videoUrl)}
                                        title="reel-next"
                                        loading="lazy"
                                        frameBorder="0" allow="autoplay; fullscreen" />
                                </div>
                            </motion.div>

                            {/* Next 2 — no iframe, just styled placeholder */}
                            <motion.div key={`n2-${getIdx(currentIndex+2)}`} className="reel-card reel-next2"
                                initial={{ opacity:0, x:0, scale:0.5, rotateY:0 }}
                                whileInView={{ opacity:0.3, x:400, scale:0.6, rotateY:-45, filter:'blur(4px)' }}
                                viewport={{ once: true }}
                                exit={{ opacity:0, x:0, scale:0.3, rotateY:0 }}
                                transition={{ duration:0.8, ease:[0.16,1,0.3,1] }}>
                                <div className="reel-video-frame reel-placeholder" />
                            </motion.div>

                        </AnimatePresence>
                    </div>

                    <div className="reels-navigation">
                        <button className="control-btn prev-btn" onClick={prevReel}><IoArrowBack size={24} /></button>
                        <button className="control-btn next-btn" onClick={nextReel}><IoArrowForward size={24} /></button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Reels;
