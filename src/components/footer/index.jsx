import { memo } from "react";

const socials = [
    { href: "https://www.instagram.com/hector.br.sp/", img: "assets/instagram.png", label: "Instagram" },
    { href: "https://www.facebook.com/hectddos103/", img: "assets/facebook.png", label: "Facebook" },
    { href: "https://www.linkedin.com/in/hector-rodrigues-da-silva-4073b3191/", img: "assets/in.png", label: "LinkedIn" },
    { href: "https://github.com/HectorFront", img: "assets/github.png", label: "GitHub" },
];

const Footer = memo(() => {
    return (
        <footer className="select-none bg-gray-50 border-t border-gray-100 w-full flex flex-col items-center justify-center p-10 gap-6">
            <p className="text-xs font-bold tracking-widest uppercase text-gray-400">Find me on</p>
            <div className="flex flex-row flex-wrap justify-center gap-5">
                {socials.map(({ href, img, label }) => (
                    <a key={label} target="_blank" href={href} className="flex flex-col items-center gap-1.5 group">
                        <img src={img} className="hover:scale-110 transition-all rounded-full shadow-sm" width={38} alt={label}/>
                        <span className="text-xs font-semibold text-gray-400 group-hover:text-gray-700 transition-colors duration-200">{label}</span>
                    </a>
                ))}
            </div>
            <p className="text-sm text-gray-400">
                Development by <span className="font-extrabold text-transparent bg-gradient-to-l from-red-600 to-indigo-600 bg-clip-text">Hector Silva</span>
            </p>
        </footer>
    );
});

export default Footer;
