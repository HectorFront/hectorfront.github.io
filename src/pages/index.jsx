import { memo } from "react";
import Head from "next/head";
import { useScrollY } from "@/hooks/useScrollY";

const tools = [
    { name: "Figma", stars: "⭐⭐⭐⭐🌟", color: "hover:bg-red-500", img: "/assets/figma.png", href: "https://www.figma.com" },
    { name: "Next.js", stars: "⭐⭐⭐⭐", color: "hover:bg-black", img: "/assets/next.png", href: "https://nextjs.org" },
    { name: "React", stars: "⭐⭐⭐⭐🌟", color: "hover:bg-blue-500", img: "/assets/react.webp", href: "https://react.dev" },
    { name: "TypeScript", stars: "⭐⭐⭐⭐", color: "hover:bg-blue-700", img: "/assets/typescript.jpg", href: "https://www.typescriptlang.org" },
    { name: "Webpack", stars: "⭐⭐⭐⭐🌟", color: "hover:bg-sky-700", img: "/assets/webpack.png", href: "https://webpack.js.org" },
    { name: "Vite", stars: "⭐⭐⭐⭐", color: "hover:bg-purple-700", img: "/assets/vite.png", href: "https://vite.dev" },
    { name: "Node.js", stars: "⭐⭐⭐⭐🌟", color: "hover:bg-green-700", img: "/assets/node.png", href: "https://nodejs.org" },
    { name: "Python", stars: "⭐⭐⭐⭐", color: "hover:bg-orange-700", img: "/assets/python.png", href: "https://www.python.org" },
];

const projects = [
    { title: "RTMP Stream | VideoPlayer", color: "bg-purple-600", img: "assets/rtmp.png", alt: "RTMP Stream | VideoPlayer", href: "https://github.com/HectorFront/web-rtmp-stream" },
    { title: "Gamephone Real-time | PC", color: "bg-green-600", img: "assets/webrtc.png", alt: "Gamephone Real-time | PC", href: "https://github.com/HectorFront/gamephone-webrtc" },
    { title: "Community Template | Super Xandão", color: "bg-green-600", img: "assets/community.png", alt: "Community Template | Super Xandão", href: "https://github.com/HectorFront/radio-xande-api" },
    { title: "Contributor | Garea.js", color: "bg-blue-600", img: "assets/garea.png", alt: "Contributor Garea.js", href: "https://github.com/HectorFront/garea.js" },
    { title: "FullCam Landing Page", color: "bg-red-600", img: "assets/lp_fullcam.png", alt: "LP FullCam", href: "https://fullcam.me" },
    { title: "FullCam Web App", color: "bg-red-600", img: "assets/fullcam.png", alt: "App FullCam", href: "https://fulltime.com.br/solucoes/fullcam" },
    { title: "Mexpenses Landing Page", color: "bg-indigo-600", img: "assets/lp_mexpenses.png", alt: "LP Mexpenses", href: "https://www.mexpenses.com.br" },
    { title: "Mexpenses Web App", color: "bg-indigo-600", img: "assets/mexpenses.png", alt: "App Mexpenses", href: "https://app.mexpenses.com.br" },
    { title: "1st Ranking | Conexa Saúde Challenge", color: "bg-pink-600", img: "assets/conexa_saude.png", alt: "Conexa Saúde", href: "https://github.com/HectorFront/conexa-saude-technical-challenge" },
    { title: "Yako | Template Delivery", color: "bg-purple-600", img: "assets/yako.png", alt: "Yako", href: "https://github.com/HectorFront/delivery-client" },
    { title: "2nd Ranking | Hackathon for life", color: "bg-cyan-600", img: "assets/covid_hackhaton.png", alt: "COVID Hackathon", href: "https://www.marilia.sp.gov.br/portal/noticias/0/3/10636/hackhealthtech-2021--marilia-sedia-evento-internacional-de-inovacao-em-saude" },
    { title: "Coronavirus SP | Panel", color: "bg-cyan-600", img: "assets/covid_panel.png", alt: "COVID Painel", href: "https://spcovid.github.io/" },
    { title: "WhatsApp | Local", color: "bg-green-600", img: "assets/whatsapp.png", alt: "App WhatsApp", href: "https://github.com/HectorFront/webchat-socket.io" },
    { title: "Etec MAM | Final Paper", color: "bg-yellow-600", img: "assets/etec_mam.jpg", alt: "App Etec MAM", href: "https://github.com/HectorFront/website-etecmam" },
];

const ProjectCard = ({ title, color, img, alt, href }) => (
    <a href={href || undefined} target={href ? "_blank" : undefined} className={`rounded-2xl overflow-hidden shadow-md group relative block ${href ? "cursor-pointer" : "cursor-default"} hover:-translate-y-1 transition-all duration-300`}>
        <img src={img} width="100%" alt={alt} className="block w-full aspect-video object-cover"/>
        <div className={`absolute inset-0 ${color} opacity-0 group-hover:opacity-90 transition-all duration-300 flex items-center justify-center`}>
            <span className="text-white font-bold text-xl text-center px-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                {title}
            </span>
        </div>
    </a>
);

const Home = memo(() => {
    const { scrollY } = useScrollY();
    return (
        <>
            <Head>
                <title>Projects | Hector Silva</title>
            </Head>
            <div className="w-full animate-fade">
                {/* Hero */}
                <div style={{ height: 700 }} className="flex items-center justify-center flex-col relative overflow-hidden">
                    <div
                        className="absolute w-full bg-cover bg-no-repeat h-full bg-[url('/assets/wallpaper.jpg')]"
                        style={{ backgroundPosition: "center 70%", transform: `translate3d(0, ${scrollY * .3}px, 0)`, zIndex: -1 }}
                    />
                    <div className="absolute inset-0 bg-white/10" style={{ zIndex: -1 }}/>
                    <div className="px-5 xl:w-6/12">
                        <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-full px-4 py-1.5 mb-6 shadow-sm">
                            <span className="text-sm font-semibold text-gray-700">"Be authentic"</span>
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-extrabold text-white leading-none mb-5 flex items-center gap-3">
                            Hello, I'm Hector
                            <img src="/assets/brasil.png" alt="Brazilian" className="inline-block h-14"/>
                        </h1>
                        <p className="text-2xl lg:text-3xl font-semibold text-white drop-shadow-xl">
                            Front-end Tech Lead at&nbsp;
                            <a target="_blank" href="https://fullcam.me/" className="font-extrabold text-red-500 border-b-4 border-transparent transition duration-300 hover:border-red-400 hover:text-red-400">
                                @FullCam
                            </a>
                        </p>
                        <p className="text-2xl lg:text-3xl font-semibold text-white drop-shadow-xl mt-3">
                            Ex-Founder & Software Engineer at&nbsp;
                            <a target="_blank" href="https://www.mexpenses.com.br" className="font-extrabold text-blue-500 border-b-4 border-transparent transition duration-300 hover:border-blue-400 hover:text-blue-400">
                                @Mexpenses
                            </a>
                        </p>
                    </div>
                    <div className="absolute bottom-8 flex flex-col items-center gap-1 animate-bounce opacity-60">
                        <span className="text-xs font-semibold text-white tracking-widest uppercase">Scroll</span>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 3v10M8 13l-4-4M8 13l4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </div>
                </div>

                <main className="z-20">
                    <div className="flex bg-white items-center flex-col justify-center pb-16 px-5 lg:px-24">

                        {/* Daily Tools */}
                        <div className="w-full flex flex-col items-center justify-center my-20">
                            <span className="text-xs font-bold tracking-widest uppercase text-indigo-500 mb-3">Tech Stack</span>
                            <h3 className="text-4xl lg:text-6xl font-semibold text-center leading-normal w-full lg:w-10/12 relative">
                                Daily tools
                                <div className="h-4 bg-indigo-600 absolute w-8/12 top-12 opacity-0 lg:opacity-20 left-1/2 -translate-x-1/2"/>
                            </h3>
                        </div>

                        <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-4">
                            {tools.map(({ name, stars, color, img, href }) => (
                                <a key={name} href={href} target="_blank" className={`relative group overflow-hidden rounded-2xl border border-gray-100 shadow-sm aspect-square block`}>
                                    <img src={img} className="h-full w-full object-cover" alt={name}/>
                                    <div className={`absolute inset-0 bg-transparent ${color} opacity-0 group-hover:opacity-90 transition-all duration-300 flex flex-col items-center justify-center gap-1`}>
                                        <span className="text-white font-bold text-xl translate-y-3 group-hover:translate-y-0 transition-transform duration-300">{name}</span>
                                        <span className="text-sm translate-y-3 group-hover:translate-y-0 transition-transform duration-300 delay-75">{stars}</span>
                                    </div>
                                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3 group-hover:opacity-0 transition-opacity duration-300">
                                        <span className="text-white font-bold text-sm">{name}</span>
                                    </div>
                                </a>
                            ))}
                        </div>

                        {/* Writing */}
                        <div className="w-full flex flex-col items-center justify-center mt-24 mb-10">
                            <span className="text-xs font-bold tracking-widest uppercase text-indigo-500 mb-3">Writing</span>
                            <h3 className="text-4xl lg:text-6xl font-semibold text-center leading-normal w-full lg:w-10/12">
                                Articles
                            </h3>
                        </div>

                        <a href="/ai-article" className="w-full group border border-gray-100 rounded-2xl p-5 lg:p-8 shadow-sm hover:-translate-y-1 transition-all duration-300 flex flex-col gap-4">
                            <span className="text-xs font-bold tracking-widest uppercase text-indigo-500">Artificial Intelligence</span>
                            <h2 className="text-lg sm:text-xl lg:text-2xl font-extrabold text-black leading-snug group-hover:text-indigo-600 transition-colors duration-200">
                                Artificial Intelligence: When does innovation become an Abomination?
                            </h2>
                            <p className="text-gray-500 leading-relaxed line-clamp-3 text-sm sm:text-base">
                                Since the popularization of ChatGPT in 2022, generative Artificial Intelligence has become part of the daily routine of the global population. The first to adopt this technology were software developers, writers, and professionals from different fields...
                            </p>
                            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-gray-400 font-medium pt-1 border-t border-gray-100">
                                <span>Hector Rodrigues da Silva</span>
                                <span>27/12/2026</span>
                                <span className="sm:ml-auto text-indigo-500 font-semibold group-hover:underline">Read article</span>
                            </div>
                        </a>

                        {/* Projects */}
                        <div className="w-full flex flex-col items-center justify-center mt-24 mb-4">
                            <span className="text-xs font-bold tracking-widest uppercase text-indigo-500 mb-3">Portfolio</span>
                            <h3 className="text-4xl lg:text-6xl font-semibold text-center w-full lg:w-10/12" style={{ lineHeight: 1.3 }}>
                                Projects and experiences
                            </h3>
                            <p className="mt-4 text-gray-400 font-medium text-center">
                                Public projects and experiences only. Private work is under NDA.
                            </p>
                        </div>

                        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {projects.map((p) => (
                                <ProjectCard key={p.title} {...p}/>
                            ))}
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
});

export default Home;
