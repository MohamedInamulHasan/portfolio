import React from 'react';
import { motion } from 'framer-motion';
import './Projects.css';
import { projectsData } from '../data/config';

const Projects = () => {
    const handleCardClick = (link) => {
        if (link && link !== '#') {
            window.open(link, '_blank', 'noopener,noreferrer');
        }
    };

    return (
        <section className="projects-section container" id="projects">
            <div className="projects-masonry">
                {projectsData.map((project, i) => (
                    <motion.div
                        key={project.id}
                        className="project-card"
                        onClick={() => handleCardClick(project.link)}
                        style={{ cursor: project.link && project.link !== '#' ? 'pointer' : 'default' }}
                        initial={{ opacity: 0, scale: 1.4 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94], delay: i * 0.15 }}
                    >
                        <div className="project-image-wrapper shine-effect">
                            <img
                                src={project.image}
                                alt={project.title}
                                className="project-image"
                            />
                            <div className="card-preview-overlay">
                                <span>PREVIEW</span>
                            </div>
                        </div>
                        <div className="project-info">
                            <div className="project-tags">
                                {project.tags.map(tag => (
                                    <span key={tag} className="project-tag">{tag}</span>
                                ))}
                            </div>
                            <h3 className="project-title">{project.title}</h3>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Projects;
