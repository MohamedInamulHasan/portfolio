// src/data/config.js
import { FaWordpress, FaHtml5, FaCss3Alt, FaFigma } from 'react-icons/fa';

// -- ASSET IMPORTS --
import characterImage from '../assets/hasan.jpg';

import ilyStore from '../assets/ily-store.jpg';
import ilyHome from '../assets/ily-home.jpg';
import ilyOrders from '../assets/ily-orders.jpg';

import frontendImg from '../assets/svc_video.png';
import uxResearchImg from '../assets/svc_poster.png';
import developmentImg from '../assets/svc_portfolio.png';
import marketingImg from '../assets/svc_business.png';

import profileImg from '../assets/profile.png';
import profile2Img from '../assets/profile2.png';
import profile3Img from '../assets/profile3.png';

// -- COMPONENT DATA --

export const personalInfo = {
    name: 'HASAN',
    roleSequence: ['DEVELOPER', 2000, 'HASAN', 2000, 'EDITOR', 2000], // For the TypeAnimation in Hero
    availability: 'Available for a new project for you.',
    bio: "Hi, I’m Hasan. I have 2 years of experience in video editing and web development, creating engaging content and building responsive, user-friendly websites.",
    aboutRole: 'Video Editor &\nContent Creator',
    aboutLocation: 'UI/UX Designer &\nWeb Developer',
    aboutDescription1: 'From concept to completion, these projects showcase my expertise in video editing and content creation, delivering engaging visuals and creative storytelling that capture attention and drive results.',
    aboutDescription2: 'With a knack for transforming ideas into visually compelling interfaces, I specialize in UI/UX design and web development, creating intuitive, user-centered digital experiences that are both functional and engaging.',
    characterImage: characterImage,
    badge1: 'Video Editor',
    badge2: 'Web Designer',
};

export const stats = {
    projectsDone: 100,
    globalClients: 100,
};

// Projects Data for Projects.jsx & RecentWork.jsx
export const projectsData = [
    {
        id: 1,
        title: 'ILY Mart – Store Page',
        tags: ['DESIGN', 'DEVELOPMENT'],
        image: ilyStore,
        tall: false,
    },
    {
        id: 2,
        title: 'ILY Mart – Home Screen',
        tags: ['DESIGN', 'DEVELOPMENT'],
        image: ilyHome,
        tall: true,
    },
    {
        id: 3,
        title: 'ILY Mart – Order History',
        tags: ['DESIGN', 'UX RESEARCH'],
        image: ilyOrders,
        tall: true,
    },
    {
        id: 4,
        title: 'ILY Mart – Full App',
        tags: ['MOBILE APP', 'DEVELOPMENT'],
        image: ilyStore, /* reused for now, you can add new images and change here */
        tall: false,
    },
];

// Services Data for Services.jsx
export const servicesData = [
    { id: 1, title: 'Poster/Thumbnail Design', image: frontendImg, offset: 'down' },
    { id: 2, title: 'Video Editing', image: uxResearchImg, offset: 'up' },
    { id: 3, title: 'Portfolio Websites', image: developmentImg, offset: 'down' },
    { id: 4, title: 'Business Websites', image: marketingImg, offset: 'up' },
];

// Testimonials Data for Testimonials.jsx
export const testimonials = [
    {
        id: 1,
        name: "Michel William",
        role: "Global Client",
        image: profileImg,
        quote: "Michel William was fantastic with being responsive, professional, knowledgeable, and skilled. He was able to grasp the concept that was intended and helped me decide on clean and beautiful presentation guy."
    },
    {
        id: 2,
        name: "Sarah Johnson",
        role: "Marketing Director",
        image: profile2Img,
        quote: "Hasan is an incredible designer who truly understands the brand's vision. The attention to detail and creative execution exceeded all our expectations."
    },
    {
        id: 3,
        name: "David Chen",
        role: "Tech Lead",
        image: profile3Img,
        quote: "The development work was clean, efficient, and perfectly optimized. Communication was seamless throughout the entire project lifecycle."
    }
];

// Education/Skills Data for Education.jsx
export const educationData = [
    {
        year: '2024 - 2025',
        degree: 'Master of UI/UX & Product Design',
        institution: 'Design Institute of America',
        description: 'Specialized in advanced prototyping, user psychology, and design systems for complex web applications.'
    },
    {
        year: '2021 - 2024',
        degree: 'Bachelor of Computer Science',
        institution: 'University of Engineering',
        description: 'Focused on full-stack development, software architecture, and interactive interface design.'
    },
    {
        year: '2019 - 2021',
        degree: 'Diploma in Visual Arts',
        institution: 'Creative Arts Academy',
        description: 'Learned the fundamentals of color theory, typography, and visual composition.'
    }
];

// Skills Data for Skills.jsx
export const designSkills = [
    { id: 1, textIcon: "Ps", name: "Photoshop", percentage: 89, color: "#31A8FF", bg: "#001d26" },
    { id: 2, textIcon: "Xd", name: "Adobe XD", percentage: 85, color: "#FF61F6", bg: "#2e001f" },
    { id: 3, icon: FaFigma, name: "Figma", percentage: 92, color: "#F24E1E" },
];

export const developmentSkills = [
    { id: 1, icon: FaWordpress, name: "WordPress", percentage: 89, color: "#21759B" },
    { id: 2, icon: FaHtml5, name: "HTML5", percentage: 95, color: "#E34F26" },
    { id: 3, icon: FaCss3Alt, name: "CSS3", percentage: 90, color: "#1572B6" },
];
