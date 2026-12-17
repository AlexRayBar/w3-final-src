import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)



export function gsapAnimations() {

    gsap.timeline()
        .from(".ImageJeu", {
            x: "70vw",
            duration: 1.5,
            ease: "power4.out"
        })
        .from(".GameTitle", {
            x: "-70vw",
            duration: 1.5,
            ease: "power4.out"
        }, "<");

    gsap.from(".TitleLancement", {

        y: 100,
        opacity: 0,
        duration: 1.5,

        scrollTrigger: {
            trigger: ".TitleLancement",
            start: "top 90%",
            toggleActions: "play none none reverse",

        }
    })

    gsap.from(".TextDateSortie", {

        x: 400,
        opacity: 0,
        duration: 1.5,

        scrollTrigger: {
            trigger: ".TextDateSortie",
            start: "top 90%",
            toggleActions: "play none none reverse"
        }
    })

    gsap.from(".TextDateDec", {

        x: -400,
        opacity: 0,
        duration: 1.5,

        scrollTrigger: {
            trigger: ".TextDateDec",
            start: "top 70%",
            toggleActions: "play none none reverse"
        }
    })

    gsap.from(".TitlePlateformes", {

        opacity: 0,
        duration: 1.5,

        scrollTrigger: {
            trigger: ".TitlePlateformes",
            start: "top 70%",
            toggleActions: "play none none reverse"
        }
    })

    gsap.from(".Card1", {

        x: -400,
        opacity: 0,
        duration: 1.5,

        scrollTrigger: {
            trigger: ".Card1",
            start: "top 60%",
            toggleActions: "play none none reverse"
        }
    })

    gsap.from(".Card2", {

        x: 400,
        opacity: 0,
        duration: 1.5,

        scrollTrigger: {
            trigger: ".Card2",
            start: "top 60%",
            toggleActions: "play none none reverse"
        }
    })

    gsap.from(".DivideOu", {

        opacity: 0,
        duration: 1.5,

        scrollTrigger: {
            trigger: ".DivideOu",
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    })


}