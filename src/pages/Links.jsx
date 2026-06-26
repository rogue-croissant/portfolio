import '../component/Card.css';
import { Window } from "../component/Window";
import './links.css';
import githubDay from "../icons/github_day.png";
import githubNight from "../icons/github_night.png";
import linkedinDay from "../icons/linkedin_day.png";
import linkedinNight from "../icons/linkedin_night.png";
import instagramDay from "../icons/instagram_day.png";
import instagramNight from "../icons/instagram_night.png";
import cvDay from "../icons/cv_day.png";
import cvNight from "../icons/cv_night.png";
import { ThemeContext } from '../context/ThemeContext';
import { useContext } from 'react';
import CV from "../downloadables/cv.pdf";

export const Links = ({ onClose }) => {
    const { theme } = useContext(ThemeContext);
    const githubTheme = theme === "day" ? githubDay : githubNight;
    const linkedinTheme = theme === "day" ? linkedinDay : linkedinNight;
    const instagramTheme = theme === "day" ? instagramDay : instagramNight;
    const cvTheme = theme === "day" ? cvDay : cvNight;

    return (
        <Window title="Links" onClose={onClose} width="25%" height="50vh">
            <div className={`scene ${theme}`}>
                <div className="links-content">
                    <ul className="links-list">
                        <li className="links-list-items"><a href="https://github.com/rogue-croissant?tab=overview&from=2026-05-01&to=2026-05-31" target="_blank" rel="noopener noreferrer">
                            <button className="links-image-button" type="button" >
                                <img src={githubTheme} alt="github" className="links-button-image" />
                                <p className="links-button-text">Github</p>
                            </button>
                        </a></li>
                        <li className="links-list-items"><a href="https://www.linkedin.com/in/joscelind-oosthuizen/?skipRedirect=true" target="_blank" rel="noopener noreferrer"><button className="links-image-button" type="button" >
                            <img src={linkedinTheme} alt="linkedin" className="links-button-image" />
                            <p className="links-button-text">Linkedin</p>
                        </button></a></li>

                    </ul>
                    <ul className="links-list">
                        <li className="links-list-items"><a href="https://www.instagram.com/rogue.croissant_1708/" target="_blank" rel="noopener noreferrer"><button className="links-image-button" type="button" >
                            <img src={instagramTheme} alt="instagram" className="links-button-image" />
                            <p className="links-button-text">Instagram</p>
                        </button></a></li>
                        <li className="links-list-items"><a href={CV} download="Joscelind Oosthuizen - CV.pdf" ><button className="links-image-button" type="button" >
                            <img src={cvTheme} alt="cv" className="links-button-image" />
                            <p className="links-button-text">Download CV</p>
                        </button></a></li>
                    </ul>
                    <p>note: the links will open a new tab</p>
                </div>
            </div>
        </Window >

    );
};