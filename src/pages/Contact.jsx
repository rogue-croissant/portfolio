import React from "react";
import '../component/Card.css';
import { Window } from "../component/Window";
import vroom from "../icons/vroomPadda2.png";
import './Contact.css';
export const Contact = ({ onClose }) => {
    return (
        <Window title="Contact" onClose={onClose} width="25%" height="59vh">
            <div className="contact-introduction">
                <h1>yippy!</h1>
                <p> contact me through mail! </p>
                <img src={vroom} alt="contact-picture" className="contact-email-picture" />
                <p>email me at: <a href="mailto:joscelindoosthuizen703@gmail.com">joscelindoosthuizen703@gmail.com</a></p>
                <p>or press the button below to open your mail app.</p>
                <button className="contact-button" type="button" >Send me an email</button>
            </div>

        </Window>
    );
};