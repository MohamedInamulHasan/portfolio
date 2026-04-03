import React from 'react';
import './Marquee.css';

const items = [
    'Research', '*', 'Mobile & Web App', '*', 'UI/UX Design', '*', 'Project Research', '*', 'Interaction Design', '*',
    'Research', '*', 'Mobile & Web App', '*', 'UI/UX Design', '*', 'Project Research', '*', 'Interaction Design', '*',
    'Research', '*', 'Mobile & Web App', '*', 'UI/UX Design', '*', 'Project Research', '*', 'Interaction Design', '*',
];

const MarqueeTrack = () => (
    <div className="marquee-overflow">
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
            <MarqueeTrack />
        </div>
    </div>
);

export default Marquee;
