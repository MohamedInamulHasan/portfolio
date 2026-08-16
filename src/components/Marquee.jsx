import React from 'react';
import './Marquee.css';

const items = [
    'Web Development', '*', 'AI Tools & Antigravity', '*', 'Video Editing', '*', 'HTML & CSS', '*', 'JavaScript', '*',
    'Web Development', '*', 'AI Tools & Antigravity', '*', 'Video Editing', '*', 'HTML & CSS', '*', 'JavaScript', '*',
    'Web Development', '*', 'AI Tools & Antigravity', '*', 'Video Editing', '*', 'HTML & CSS', '*', 'JavaScript', '*',
];

const MarqueeTrack = ({ reverse }) => (
    <div className={`marquee-track ${reverse ? 'reverse' : ''}`}>
        <div className="marquee-inner">
            {items.map((item, i) => (
                <span key={i} className={item === '*' ? 'marquee-star' : 'marquee-item'}>
                    {item}
                </span>
            ))}
        </div>
    </div>
);

const Marquee = () => (
    <div className="marquee-section">
        <div className="marquee-band band-top">
            <MarqueeTrack />
        </div>
        <div className="marquee-band band-bottom">
            <MarqueeTrack reverse={true} />
        </div>
    </div>
);

export default Marquee;
