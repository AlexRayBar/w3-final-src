import gsap from "gsap"
import { Overwrite } from "gsap/gsap-core";

gsap.registerPlugin(Overwrite);

export function gsapAnimations(){

    Zone.addEventListener("mousemove", (e) => {
        const rect = zone.getBoundingClientRect();
        const x = gsap.utils.mapRange(rect.left, rect.right, -rect.width / 2, rect.width / 2, e.clientX);
        const y = gsap.utils.mapRange(rect.top, rect.bottom, -rect.height / 2, rect.height / 2, e.clientY);
const playButton = document.getElementById("play_button");
        gsap.to(playButton, {

            x: x * strength,
            y: y * strength,
            duration: 0.4,
            ease: "power2.out",
            overwrite: true
        });
    });

    zone.addEventListener("mouseleave", () => {
        gsap.to(playButton, {
            x: 0,
            y: 0,
            duration: 0.7,
            ease: "elastic.out(1, 0.4)",
            overwrite: true
        });
    });
}