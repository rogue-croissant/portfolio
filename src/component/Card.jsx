import React, { useState } from "react";
import './Card.css';
import mushroom from "../icons/FROGGY.png";
import dino from "../icons/DINO2.png";
import pumpkin from "../icons/PUMPKIN2.png";
import milk from "../icons/MILK.png";
import { About } from "../pages/About";
import { Work } from "../pages/Work";
import { Links } from "../pages/Links";
import { Contact } from "../pages/Contact";


export const Card = () => {
    const [openCards, setOpenCards] = useState([]);
    function OpenCard(cardName) {
        setOpenCards(prev => {
            if (prev.includes(cardName)) return prev;
            return [...prev, cardName];
        });
    }
    return (
        <div className="page">
            <div className="home-card-container">
                <div className="topBar">
                    <div className="card-header">
                        Home
                    </div>
                </div>
                <div className="home-introduction">
                    <h1>Hallo! I'm Joscelind.</h1>
                    <h3>fullstack software developer</h3>
                    <ul>
                        <li><button className="image-button" type="button" >
                            <img src={mushroom} alt="about" className="button-image" onClick={() => OpenCard("about")} />
                            <p className="button-text">About</p>
                        </button>
                        </li>
                        <li><button className="image-button" type="button" onClick={() => OpenCard("work")}>
                            <img src={dino} alt="work" className="button-image" />
                            <p className="button-text">Work</p>
                        </button>
                        </li>
                        <li><button className="image-button" type="button" onClick={() => OpenCard("links")}>
                            <img src={pumpkin} alt="links" className="button-image" />
                            <p className="button-text">Links</p>
                        </button>
                        </li>
                        <li><button className="image-button" type="button" onClick={() => OpenCard("contact")}>
                            <img src={milk} alt="contact" className="button-image" />
                            <p className="button-text">Contact</p>
                        </button>
                        </li>
                    </ul>
                </div>

            </div>


            {openCards.includes("about") && (
                <About onClose={() =>
                    setOpenCards(prev => prev.filter(card => card !== "about"))
                } />
            )}

            {openCards.includes("work") && (
                <Work onClose={() =>
                    setOpenCards(prev => prev.filter(card => card !== "work"))
                } />
            )}

            {openCards.includes("links") && (
                <Links onClose={() =>
                    setOpenCards(prev => prev.filter(card => card !== "links"))
                } />
            )}

            {openCards.includes("contact") && (
                <Contact onClose={() =>
                    setOpenCards(prev => prev.filter(card => card !== "contact"))
                } />
            )}

        </div >
    );
};

