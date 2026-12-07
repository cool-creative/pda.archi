import { useEffect, useRef, useState } from "react";
import { cn } from "../../../utils/cn";
import gsap from "gsap";



export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const menuRef = useRef(null);
    const menuButtonRef = useRef(null);

    // The button shows after 300px of scroll, or whenever the panel is open.
    const showButton = scrolled || menuOpen;

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 300);

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Slide the menu button in and out.
    useEffect(() => {
        gsap.to(menuRef.current, {
            width: showButton ? menuButtonRef.current.offsetWidth : 0,
            autoAlpha: showButton ? 1 : 0,
            scale: showButton ? 1 : 0,
            duration: showButton ? 0.4 : 0.3,
            ease: showButton ? "power2.out" : "power2.in",
            transformOrigin: "center center", 
            overwrite: true,
        });
    }, [showButton]);
    const panelRef = useRef(null);

    // Park the panel above the screen on mount.
    useEffect(() => {
        gsap.set(panelRef.current, { yPercent: -100 });
    }, []);

    // Slide the panel down or up.
    useEffect(() => {
        const panel = panelRef.current;

        if (menuOpen) {
            gsap.set(panel, { visibility: "visible" });
        }

        gsap.to(panel, {
            yPercent: menuOpen ? 0 : -100,
            duration: menuOpen ? 0.7 : 0.5,
            ease: menuOpen ? "power3.out" : "power3.inOut",
            overwrite: true,
            onComplete: () => {
                if (!menuOpen) gsap.set(panel, { visibility: "hidden" });
            },
        });
    }, [menuOpen]);

    // Lock page scroll and allow Escape to close while the panel is open.
    useEffect(() => {
        if (!menuOpen) return;

        const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", onKey);

        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", onKey);
        };
    }, [menuOpen]);

    const links = ["Projects", "Digital Lab", "Expertise", "Studio", "Team"];


    return (
        <>
            {/* NAVBAR */}
            <nav className="fixed top-0 left-0 z-100 w-full h-fit pt-4 px-5 flex gap-6 items-center justify-center text-white">
                <div className={`brand-name`}>
                    <p className="intro-text text-xl font-bold tracking-tighter">
                        P&DA
                    </p>
                </div>

                <div className={`links flex-1 flex items-center justify-start px-40`}>
                    <Para />
                </div>

                <div className="menu-contact flex items-center gap-3">
                    <button
                        className={`bg-white rounded-full py-1.5 px-4 text-black font-semibold cursor-pointer hover:scale-105 transition-transform duration-200`}
                    >
                        Contact Us
                    </button>

                    <div
                        ref={menuRef}
                        className=" shrink-0 relative h-11" // reserve h-11 space to absolute can be visible 
                        style={{ width: 0, visibility: "hidden" }}
                    >
                        <button
                            ref={menuButtonRef}
                            onClick={() => setMenuOpen((open) => !open)}
                            aria-label={menuOpen ? "Close menu" : "Open menu"}
                            aria-expanded={menuOpen}
                            // button is removed from the normal document flow - absolute - so the parent doesn't get any height from it
                            className="absolute right-0 top-0 z-11 bg-white rounded-full size-11 flex flex-col items-center justify-center gap-1.5 shrink-0 cursor-pointer hover:scale-105 transition-transform duration-200"
                        >
                            <span className={`block w-5 h-px bg-black transition-transform duration-300 ${menuOpen ? "translate-y-[3.5px] rotate-45" : ""}`}/>
                            <span className={`block w-5 h-px bg-black transition-transform duration-300 ${menuOpen ? "translate-y-[-3.5px] -rotate-45" : ""}`}/>
                        </button>
                    </div>
                </div>
            </nav>

            {/* FULL-SCREEN MENU */}
            <div ref={panelRef}
                className={`fixed inset-0 z-10 bg-black text-white flex items-center justify-center invisible`}
            >
                <div className="flex flex-col gap-4 ">
                    {links.map((link) => (
                        <a
                            key={link}
                            href={`#${link.toLowerCase().replaceAll(" ", "-")}`}
                            onClick={() => setMenuOpen(false)}
                            className="text-6xl font-semibold leading-[0.9]"
                        >
                            {link}
                        </a>
                    ))}
                </div>
            </div>
        </>
    );
}


function Para(){
    const [activeLink, setActiveLink] = useState(null);
    const links = ['Projects', 'Digital Lab', 'Expertise', 'Studio', 'Team' ];
    const navRef = useRef(null);

    useEffect(() => {
        const nav = navRef.current;
        let isHidden = false;

        const handleScroll = () => {
            const shouldHide = window.scrollY > 300;

            if (shouldHide === isHidden) return;

            isHidden = shouldHide;

            if (shouldHide) {
                gsap.to(nav, {
                    yPercent: -100,
                    duration: 0.5,
                    ease: "power2.out",
                    overwrite: true,
                });
            } else {
                gsap.set(nav, { yPercent: 100 });

                gsap.to(nav, {
                    yPercent: 0,
                    duration: 0.5,
                    ease: "power2.out",
                    overwrite: true,
                });
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
            gsap.killTweensOf(nav);
        };
    }, []);
    return (
        <div className=" overflow-hidden">
            <div ref={navRef} className="flex  overflow-hidden size-fit">
                {
                    links.map(link => 
                        <a   
                        key={link}
                        href={`#${link.toLowerCase().replaceAll(" ", "-")}`}
                        onMouseEnter={() => setActiveLink(link)}
                        onMouseLeave={() => setActiveLink(null)}
                        className={cn(
                            "text-base text-white font-semibold tracking-wide cursor-pointer px-3 transition-opacity duration-150",
                            activeLink && activeLink !== link
                            ? " opacity-60"
                            : " opacity-100" 
                        )}
                        >
                            {link}
                        </a>
                    )
                }
            </div>
        </div>
    ) 
};