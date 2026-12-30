import { memo } from "react";
import Link from "next/link";
import { useRouter } from "next/router";

const Header = memo(() => {
    const router = useRouter();
    const isActive = (path) => router.pathname === path;
    return (
        <header className="bg-white/90 backdrop-blur-md sticky top-0 z-50 w-full border-b border-gray-100 flex items-center flex-row flex-wrap justify-center p-5 gap-5 md:gap-52 shadow-sm">
            <h1 className="font-extrabold text-black text-xl relative group cursor-pointer select-none">
                Hector Silva
                <div className="h-0.5 w-0 bg-red-600 transition-all absolute duration-300 group-hover:w-full"/>
            </h1>
            <nav>
                <ul className="text-black flex flex-row flex-wrap gap-6 font-semibold select-none">
                    {[
                        { href: "/", label: "Projects" },
                        { href: "/about", label: "About me" },
                    ].map(({ href, label }) => (
                        <Link key={href} href={href}>
                            <li className={`group relative pb-0.5 transition-colors duration-200 ${isActive(href) ? "text-black" : "text-gray-400 hover:text-black"}`}>
                                {label}
                                <div className={`h-0.5 bg-red-600 absolute bottom-0 left-0 transition-all duration-300 ${isActive(href) ? "w-full" : "w-0 group-hover:w-full"}`}/>
                            </li>
                        </Link>
                    ))}
                    <Link href="https://www.linkedin.com/in/hector-silva-4073b3191/?locale=en-US" target="_blank">
                        <li className="group relative pb-0.5 text-gray-400 hover:text-black transition-colors duration-200">
                            Resume
                            <div className="h-0.5 w-0 bg-red-600 transition-all absolute bottom-0 left-0 duration-300 group-hover:w-full"/>
                        </li>
                    </Link>
                </ul>
            </nav>
        </header>
    );
});

export default Header;
