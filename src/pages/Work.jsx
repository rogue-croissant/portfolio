import musicAppIcon from "../icons/starlightPlayer_icon_day.png";
import droneAppIcon from "../icons/arduinoDrone_icon_day.png";
import rideYourRentIcon from "../icons/rideYouRentApp_icon_day.png";
import './About.css';
import { Window } from "../component/Window";

export const Work = ({ onClose }) => {
    return (
        <Window title="Work" onClose={onClose}>

            <div className="application-container">
                <div className="work-introduction">
                    <div className="work-development">
                        <h2 className="work-heading">DEVELOPMENT</h2>
                        <ul className="my-work-list">
                            <li>C#</li>
                            <li>Java</li>
                            <li>Python</li>
                            <li>JavaScript</li>
                        </ul>
                        <ul className="my-work-list">
                            <li>HTML/CSS</li>
                            <li>React</li>
                            <li>TypeScript</li>

                        </ul>
                        <ul className="my-work-list">
                            <li>Node.js</li>
                            <li>SQL</li>
                            <li>Kotlin</li>
                        </ul>

                    </div>
                    <div className="work-tools">
                        <h2 className="work-heading">TOOLS</h2>
                        <ul className="my-work-list">
                            <li>WPF</li>
                            <li>MVC</li>
                        </ul>
                        <ul className="my-work-list">
                            <li>Blazor</li>
                            <li>ASP.NET</li>
                        </ul>
                    </div>

                </div>
                <div className="divider" />
                <div className="project-container">
                    <img id="project-starlight" src={musicAppIcon} alt="starlight-player" className="project-icon " />
                    <div className="project-description">
                        <h1 className="work-heading">Starlight Player</h1>
                        <p>This is a music application that is meant to be visually appealing and connects to your spotify account,
                            you can select music from your favorite playlists and enjoy the custom player in the background</p>
                        <p>it is made using wpf and c# with visual studio</p>
                        <p>all programming and art work is done by me, feel free to check out my code on <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">GitHub</a>!</p>
                        <p> see a small demo <a href="https://starlight-player.vercel.app/" target="_blank" rel="noopener noreferrer">here</a>!</p>
                    </div>
                </div>

                <div className="divider" />

                <div className="project-container">
                    <img id="project-arduinoDrone" src={droneAppIcon} alt="arduino-drone" className="project-icon " />
                    <div className="project-description">
                        <h1 className="work-heading">Arduino Uno R3 drone application</h1>
                        <p>A drone application developed in my 3rd year of varsity, i redid most of the code and improved the user interface a bit.</p>
                        <p>it is made using wpf and c# with visual studio</p>
                        <p>all programming and art work is done by me, feel free to check out my code on <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">GitHub</a>!</p>
                        <p> see a small demo <a href="https://starlight-player.vercel.app/" target="_blank" rel="noopener noreferrer">here</a>!</p>
                    </div>
                </div>

                <div className="divider" />

                <div className="project-container">
                    <img id="project-rideYouRent" src={rideYourRentIcon} alt="ride-your-rent" className="project-icon " />
                    <div className="project-description">
                        <h1 className="work-heading">Ride you rent application</h1>
                        <p>a simple Crud application build for managing vehicle rentals,...</p>
                        <p>it is made using ASP.net and c# with visual studio with SSMS for the database management</p>
                        <p>all programming and art work is done by me, feel free to check out my code on <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">GitHub</a>!</p>
                        <p> see a small demo <a href="https://starlight-player.vercel.app/" target="_blank" rel="noopener noreferrer">here</a>!</p>
                    </div>
                </div>
                <p>note: future projects will be added</p>
            </div>
        </Window >
    );
};