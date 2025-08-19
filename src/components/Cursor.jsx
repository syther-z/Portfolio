import React, { useEffect, useRef } from "react";
import ReactDOM from "react-dom";

const Cursor = ({ size = 40, speed = 0.3 }) => {
    const par = useRef(null);
    const dotRef = useRef(null);

    useEffect(() => {
        const el = dotRef.current;
        par.current.style.height = document.body.getBoundingClientRect().height + 'px';
        if (!el) return;


        // const positionCheck = () => {

        // };

        el.style.position = "absolute";
        el.style.willChange = "transform";

        let targetX = 0, targetY = 0;
        let x = 0, y = window.scrollY;
        let raf = 0;

        const onMove = (e) => {
            targetX = e.clientX - size / 2;
            targetY = e.clientY - size / 2;
        };


        const loop = () => {
            x += (targetX - x) * speed;
            y += (targetY - y) * speed;
            el.style.transform = `translate3d(${x}px, ${y + window.scrollY}px, 0)`;
            raf = requestAnimationFrame(loop);
        };

        window.addEventListener("mousemove", onMove, { passive: true });
        raf = requestAnimationFrame(loop);

        return () => {
            window.removeEventListener("mousemove", onMove);
            cancelAnimationFrame(raf);
        };
    }, [size, speed]);

    return (
        <div
            ref={par}
            style={{
                position: "absolute",
                inset: "0",
                margin: "0",
                width: "100%",
                height: '100%',
                // flex: '1',
                background: "transparent",
                pointerEvents: "none",
                overflow: 'hidden'
            }}>
            <div
                ref={dotRef}
                style={{
                    width: `${size}px`,
                    height: `${size}px`,
                    borderRadius: "9999px",
                    background: "white",
                    mixBlendMode: "difference",
                }}
            />
        </div>
    )
};

export default Cursor;
