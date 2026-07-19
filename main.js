// GSAP

gsap.registerPlugin(ScrollTrigger);

// PRELOADER

window.addEventListener("load", () => {

    gsap.to(".preloader",{
        opacity:0,
        duration:1,
        delay:1,
        onComplete:()=>{
            document.querySelector(".preloader").style.display="none";
        }
    });

});

// HERO ANIMATION

gsap.from(".hero-title",{
    y:120,
    opacity:0,
    duration:1.5
});

gsap.from(".hero-subtitle",{
    y:80,
    opacity:0,
    duration:1.5,
    delay:.3
});

gsap.from(".hero-btn",{
    y:50,
    opacity:0,
    duration:1,
    delay:.6
});

// HERO PARALLAX

gsap.to(".hero-image",{
    scale:1.25,
    scrollTrigger:{
        trigger:".hero",
        start:"top top",
        end:"bottom top",
        scrub:true
    }
});

// ABOUT

gsap.from(".about-image",{
    x:-150,
    opacity:0,
    duration:1.2,
    scrollTrigger:{
        trigger:".about",
        start:"top 75%"
    }
});

gsap.from(".about-text",{
    x:150,
    opacity:0,
    duration:1.2,
    scrollTrigger:{
        trigger:".about",
        start:"top 75%"
    }
});

// TIMELINE

gsap.utils.toArray(".timeline-item").forEach((item)=>{

    gsap.from(item,{
        y:80,
        opacity:0,
        duration:1,
        scrollTrigger:{
            trigger:item,
            start:"top 85%"
        }
    });

});

// SPEC CARDS

gsap.utils.toArray(".spec-card").forEach((card)=>{

    gsap.from(card,{
        y:100,
        opacity:0,
        duration:1,
        scrollTrigger:{
            trigger:card,
            start:"top 85%"
        }
    });

});

// ENGINE IMAGE

gsap.from(".engine-image",{
    scale:.8,
    opacity:0,
    duration:1.5,
    scrollTrigger:{
        trigger:".engine-image",
        start:"top 75%"
    }
});

// GALLERY

gsap.utils.toArray(".gallery-grid img").forEach((img)=>{

    gsap.from(img,{
        scale:.5,
        opacity:0,
        duration:1,
        scrollTrigger:{
            trigger:img,
            start:"top 90%"
        }
    });

});

// MODELS

gsap.utils.toArray(".model-card").forEach((card)=>{

    gsap.from(card,{
        y:120,
        opacity:0,
        duration:1,
        scrollTrigger:{
            trigger:card,
            start:"top 85%"
        }
    });

});

// PERFORMANCE

gsap.from(".performance-text",{
    x:-150,
    opacity:0,
    duration:1.3,
    scrollTrigger:{
        trigger:".performance",
        start:"top 75%"
    }
});

gsap.from(".performance-video",{
    x:150,
    opacity:0,
    duration:1.3,
    scrollTrigger:{
        trigger:".performance",
        start:"top 75%"
    }
});

// QUOTE

gsap.from(".quote h2",{
    scale:.5,
    opacity:0,
    duration:1.5,
    scrollTrigger:{
        trigger:".quote",
        start:"top 80%"
    }
});

// COUNTERS

const counters = document.querySelectorAll(".spec-card h3");

counters.forEach(counter => {

    let target = parseFloat(counter.innerText);

    if(isNaN(target)) return;

    let obj = {value:0};

    ScrollTrigger.create({

        trigger:counter,

        start:"top 85%",

        once:true,

        onEnter:()=>{

            gsap.to(obj,{

                value:target,

                duration:2,

                onUpdate:()=>{

                    if(target % 1 !== 0){
                        counter.innerText = obj.value.toFixed(1);
                    }else{
                        counter.innerText = Math.floor(obj.value);
                    }

                }

            });

        }

    });

});

// NAVBAR FADE

gsap.from("header",{
    y:-100,
    opacity:0,
    duration:1
});

// FOOTER

gsap.from("footer",{
    opacity:0,
    y:100,
    duration:1.5,
    scrollTrigger:{
        trigger:"footer",
        start:"top 90%"
    }
});

// MOUSE PARALLAX HERO

const hero = document.querySelector(".hero");

hero.addEventListener("mousemove",(e)=>{

    const x = (window.innerWidth / 2 - e.clientX) / 40;
    const y = (window.innerHeight / 2 - e.clientY) / 40;

    gsap.to(".hero-image",{
        x:x,
        y:y,
        duration:1
    });

});

// MODEL CARD GLOW

document.querySelectorAll(".model-card").forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        gsap.to(card,{
            boxShadow:"0 0 40px rgba(213,0,0,.8)",
            duration:.3
        });

    });

    card.addEventListener("mouseleave",()=>{

        gsap.to(card,{
            boxShadow:"0 0 0 rgba(0,0,0,0)",
            duration:.3
        });

    });

});

// SECTION TITLES

gsap.utils.toArray(".section-title").forEach(title=>{

    gsap.from(title,{
        y:100,
        opacity:0,
        duration:1,
        scrollTrigger:{
            trigger:title,
            start:"top 85%"
        }
    });

});
if(window.innerWidth > 768){

    gsap.to(".hero-image",{
        scale:1.25,
        scrollTrigger:{
            trigger:".hero",
            start:"top top",
            end:"bottom top",
            scrub:true
        }
    });

}