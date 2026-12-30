import { memo } from "react";
import { useScrollY } from "@/hooks/useScrollY";
import Head from "next/head";

const About = memo(() => {
    const { scrollY } = useScrollY();
    return (
        <>
            <Head>
                <title>About me | Hector Silva</title>
            </Head>
            <div className="w-full animate-fade">
                <div
                    style={{ height: 500 }}
                    className="bg-transparent relative"
                >
                    <div
                        className="absolute w-full bg-cover bg-no-repeat h-full bg-[url('/assets/wallpaper_about.png')]"
                        style={{ backgroundPosition: "center 70%", transform: `translate3d(0, ${scrollY * .3}px, 0)`, zIndex: -1 }}
                    />
                </div>
                <main className="flex bg-gray-50 items-center flex-col justify-center p-5 lg:px-52 z-20">
                    <h6 className="font-bold text-xl flex flex-row flex-wrap gap-5">
                        <div className="text-red-600 relative group">
                            <a href="https://fulltime.com.br/" target="_blank">
                                @Fulltime
                                <div className="h-3 bg-red-600 opacity-20 w-full absolute top-4 transition-all duration-300 group-hover:top-6"/>
                            </a>
                        </div>
                        <span className="text-3xl">•</span>
                        <div className="text-indigo-600 relative group">
                            <a href="https://www.mexpenses.com.br" target="_blank">
                                @Mexpenses
                                <div className="h-3 bg-indigo-600 opacity-20 w-full absolute top-4 transition-all duration-300 group-hover:top-6"/>
                            </a>
                        </div>
                    </h6>
                    <div className="flex flex-row w-full justify-center flex-wrap xl:flex-nowrap pt-10 gap-5 xl:gap-10">
                        <div className="xl:pr-20">
                            <h5 className="text-gray-400 font-bold text-xl">About me</h5>
                            <h1 className="text-black font-bold text-4xl mt-2">Hello!</h1>
                            <div className="w-full mt-4 flex flex-col gap-5">
                                <p>
                                    I'm Hector, a Lead Front-end Engineer on the <a target="_blank" href="https://fulltime.com.br/solucoes/fullcam/" className="transition duration-300 cursor-pointer border-b-2 border-transparent hover:border-red-500 text-red-600">@FullCam</a> team.
                                    Back in 2021, I founded <a target="_blank" href="https://www.mexpenses.com.br" className="transition duration-300 cursor-pointer border-b-2 border-transparent hover:border-indigo-500 text-indigo-600">@Mexpenses</a> out of a simple need to take control of my own finances.
                                    What started as a personal side project has since grown into a product I'm genuinely proud of, one that brings real value to its users every day.
                                </p>
                                <p>
                                    I've been building for the web since 2019, driven by a genuine obsession with clean interfaces, thoughtful user experiences, and engineering that actually solves problems.
                                    Whether it's a subtle UI detail or a complex architectural decision, I care about getting it right.
                                </p>
                                <p>
                                    It all started at 16, when I enrolled in a technical high school program in Systems Development in Garca, SP, Brazil.
                                    That's where I discovered my passion for web technologies and UX/UI design, a passion found almost by chance, but one that shaped everything that followed.
                                    A teacher's recommendation landed me an internship at <a target="_blank" href="https://fulltime.com.br/" className="transition duration-300 cursor-pointer border-b-2 border-transparent hover:border-red-500 text-red-600">@Fulltime</a>,
                                    which eventually turned into a full-time role and became the foundation of my career.
                                    I owe a great deal of who I am today to the people who pushed me to be better, especially&nbsp;
                                    <a target="_blank" href="https://github.com/giovanesantossilva" className="transition duration-300 cursor-pointer border-b-2 border-transparent hover:border-gray-500 text-gray-700 font-semibold">Giovane Santos Silva</a> and&nbsp;
                                    <a target="_blank" href="https://github.com/arioncaio" className="transition duration-300 cursor-pointer border-b-2 border-transparent hover:border-gray-500 text-gray-700 font-semibold">Arion Caio Lourenço</a>.
                                </p>
                            </div>
                        </div>
                        <img src="/assets/me.png" className="h-52 rounded-xl shadow-lg" alt="Hector Silva"/>
                    </div>
                    <div className="w-full mt-10 flex flex-col gap-5">
                        <p>
                            My core stack revolves around&nbsp;
                            <a target="_blank" href="https://nextjs.org/" className="transition duration-300 text-gray-700 border-b-2 border-transparent hover:border-gray-700">Next.js</a>,&nbsp;
                            <a target="_blank" href="https://react.dev/" className="transition duration-300 text-blue-500 border-b-2 border-transparent hover:border-y-blue-500">React.js</a>,&nbsp;
                            <a target="_blank" href="https://www.typescriptlang.org/" className="transition duration-300 text-blue-700 border-b-2 border-transparent hover:border-blue-700">TypeScript</a> and&nbsp;
                            <a target="_blank" href="https://vitest.dev/" className="transition duration-300 text-transparent bg-gradient-to-l from-green-600 to-yellow-600 bg-clip-text border-b-2 border-transparent hover:border-green-600">Vitest</a>.
                            Beyond the front end, I'm comfortable working with <a target="_blank" href="https://nodejs.org/" className="transition duration-300 text-green-700 border-b-2 border-transparent hover:border-green-700">Node.js</a> and&nbsp;
                            <a target="_blank" href="https://www.python.org/" className="transition duration-300 text-blue-600 border-b-2 border-transparent hover:border-blue-600">Python</a> on the backend, and I have solid hands-on experience with&nbsp;
                            <a target="_blank" href="https://aws.amazon.com/" className="transition duration-300 text-orange-600 border-b-2 border-transparent hover:border-orange-600">AWS</a>,&nbsp;
                            <a target="_blank" href="https://www.hetzner.com/" className="transition duration-300 text-red-700 border-b-2 border-transparent hover:border-red-700">Hetzner</a>,&nbsp;
                            <a target="_blank" href="https://aws.amazon.com/what-is/restful-api/" className="transition duration-300 text-gray-700 underline hover:no-underline">RESTful APIs</a>,&nbsp;
                            <a target="_blank" href="https://www.mysql.com/" className="transition duration-300 text-blue-800 border-b-2 border-transparent hover:border-blue-800">MySQL</a> and&nbsp;
                            <a target="_blank" href="https://aws.amazon.com/microservices/" className="transition duration-300 text-gray-700 underline hover:no-underline">Microservices architecture</a>.
                        </p>
                        <p>
                            With 8 years in the field, I'm still deeply aware of how much there is left to learn.
                            My work spans web development, architecture, methodologies, and infrastructure, with knowledge of hybrid apps as well.
                            I try to make the most of what I have at hand and stay humble enough to know that experience is never a reason to stop growing.
                        </p>
                        <p>
                            When I'm not coding, you'll find me deep in an online game, watching a good thriller, or trying out a new restaurant.
                            I'm always up for a good conversation, a new challenge, or an opportunity to build something that matters.
                            📫 Drop me a line at <a target="_blank" href="mailto:www.hector.dev@gmail.com" className="transition duration-300 text-indigo-600 border-b-2 border-transparent hover:border-indigo-400">www.hector.dev@gmail.com</a> or
                            find me on <a target="_blank" href="https://www.linkedin.com/in/hector-rodrigues-da-silva-4073b3191/" className="transition duration-300 text-blue-700 border-b-2 border-transparent hover:border-blue-700">LinkedIn.</a>
                        </p>
                    </div>
                </main>
            </div>
        </>
    );
});

export default About;
