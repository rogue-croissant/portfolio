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

export const Links = ({ onClose }) => {
    const { theme } = useContext(ThemeContext);
    const githubTheme = theme === "day" ? githubDay : githubNight;
    const linkedinTheme = theme === "day" ? linkedinDay : linkedinNight;
    const instagramTheme = theme === "day" ? instagramDay : instagramNight;
    const cvTheme = theme === "day" ? cvDay : cvNight;

    return (
        <Window title="Links" onClose={onClose} width="25%" height="45vh">
            <div className={`scene ${theme}`}>
                <div className="links-content">
                    <ul className="links-list">
                        <li className="links-list-items"><button className="links-image-button" type="button" >
                            <img src={githubTheme} alt="github" className="links-button-image" />
                            <p className="links-button-text">Github</p>
                        </button></li>
                        <li className="links-list-items"><button className="links-image-button" type="button" >
                            <img src={linkedinTheme} alt="linkedin" className="links-button-image" />
                            <p className="links-button-text">Linkedin</p>
                        </button></li>

                    </ul>
                    <ul className="links-list">
                        <li className="links-list-items"><button className="links-image-button" type="button" >
                            <img src={instagramTheme} alt="instagram" className="links-button-image" />
                            <p className="links-button-text">Instagram</p>
                        </button></li>
                        <li className="links-list-items"><button className="links-image-button" type="button" >
                            <img src={cvTheme} alt="cv" className="links-button-image" />
                            <p className="links-button-text">Download CV</p>
                        </button></li>
                    </ul>
                </div>
            </div>
        </Window >

    );
};