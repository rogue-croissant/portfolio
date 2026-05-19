//import React, { useState, useEffect } from "react";
import './About.css';
import pumpkin from "../icons/profile.jpg";
import { Window } from "../component/Window";
export const About = ({ onClose }) => {
    return (
        <Window title="About" onClose={onClose} >
            <div className="about-introduction">
                <img src={pumpkin} alt="profile-picture" className="profile-picture" />

                <div className="profile-text">
                    <h1>Joscelind Oosthuizen</h1>
                    <p className="subtitle">Software developer</p>
                </div>
            </div>

            <div className="divider" />

            <div className="about-content">
                <p>Hi, I'm Joscelind, a software developer skilled at:</p>
                <ul>
                    <li>React</li>
                    <li>Node.js</li>
                    <li>JavaScript</li>
                    <li>HTML/CSS</li>
                    <li>C#</li>
                    <li>SQL</li>
                </ul>
                <p>Interested in working with me? send me an email at <a href="mailto:`joscelindoosthuizen703`@gmail.com">joscelindoosthuizen703@gmail.com</a></p>

                <h3>Education</h3>
                <p>Completed at Emeris: </p>
                <p>Bachelor of Science in Computer Science</p>
                <p>Postgrad diploma in data analytics </p>
                <p>(Graduated cum laude 2024 & 2025)</p>

                <h3>Other Interests</h3>
                <ul>
                    <li>Reading</li>
                    <li>Gaming</li>
                    <li>Game development</li>
                </ul>
                <h3>Language Proficiency</h3>
                <ul>
                    <li>English (Fluent)</li>
                    <li>Afrikaans (Native)</li>
                </ul>
            </div>

        </Window>

    );
};