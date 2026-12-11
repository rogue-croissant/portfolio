import React, { useState, useEffect, useRef } from "react";
import "./Window.css";

let highestZ = 20;
let cascadeOffset = 0;

export const Window = ({
    title,
    children,
    onClose,
    width = "35%",
    height = "500px"
}) => {

    const windowRef = useRef(null);
    const [dragging, setDragging] = useState(false);
    const [offset, setOffset] = useState({ x: 0, y: 0 });
    const [zIndex, setZIndex] = useState(highestZ);
    const [position, setPosition] = useState(() => {
        const pos = {
            x: 200 + cascadeOffset,
            y: 120 + cascadeOffset
        };

        cascadeOffset += 40;

        if (cascadeOffset > 200) cascadeOffset = 0;

        return pos;
    });
    const bringToFront = () => {
        highestZ += 1;
        setZIndex(highestZ);
    };
    const handleMouseDown = (e) => {
        setDragging(true);

        setOffset({
            x: e.clientX - position.x,
            y: e.clientY - position.y
        });
    };

    const handleMouseMove = (e) => {
        if (!dragging) return;

        const windowWidth = windowRef.current.offsetWidth;
        const windowHeight = windowRef.current.offsetHeight;

        let newX = e.clientX - offset.x;
        let newY = e.clientY - offset.y;

        const maxX = window.innerWidth - windowWidth;
        const maxY = window.innerHeight - windowHeight;

        newX = Math.max(0, Math.min(newX, maxX));
        newY = Math.max(0, Math.min(newY, maxY));

        setPosition({
            x: newX,
            y: newY
        });
    };
    const handleMouseUp = () => {
        setDragging(false);
    };

    useEffect(() => {
        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mouseup", handleMouseUp);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mouseup", handleMouseUp);
        };
    });

    return (
        <div
            ref={windowRef}
            className="window"
            onMouseDown={(e) => {
                bringToFront();
                handleMouseDown(e);
            }}
            style={{
                left: position.x,
                top: position.y,
                zIndex: zIndex,
                width: width,
                height: height
            }}
        >
            <div className="window-topbar" onMouseDown={handleMouseDown}>
                <span>{title}</span>

                <button className="exitButton" onClick={onClose}>
                    [ x ]
                </button>
            </div>

            <div className="window-content">
                {children}
            </div>
        </div>
    );
};