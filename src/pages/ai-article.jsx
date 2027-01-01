import { memo, useState } from "react";
import Head from "next/head";

const content = {
    pt: {
        tag: "Escrita",
        title: "Inteligência Artificial: Quando a inovação se torna uma Abominação?",
        paragraphs: [
            "Desde a popularização do ChatGPT em 2022, a Inteligência Artificial generativa tem se tornado parte da rotina da população global. Os primeiros a adotarem essa tecnologia foram desenvolvedores de software, escritores e profissionais de diferentes áreas que enxergaram nela uma oportunidade de otimizar processos e acelerar atividades que, anteriormente, exigiam horas ou até semanas de trabalho. Desde então, sua evolução tem sido assustadoramente acelerada para algumas pessoas, pois em poucos anos, já é possível observar a substituição de trabalhos que tradicionalmente eram realizados por humanos, como design, produção de vídeos, criação de interfaces para websites, composição musical e diversas outras atividades criativas e intelectuais.",
            "Muitos de nós resistimos ao uso da IA no início, mas o mercado não permaneceu estagnado como imaginávamos. De modo geral, todos fomos praticamente obrigados a participar dessa corrida de adaptação. Inevitavelmente, isso abalou muitos profissionais. Diante do medo da estagnação e da possibilidade de perder espaço no mercado, todos começaram a experimentar e utilizar a Inteligência Artificial como uma ferramenta diária.",
            "De fato, a IA tem demonstrado excelentes resultados como ferramenta auxiliar, especialmente na resolução de problemas repetitivos, na automação de processos e na execução de tarefas complexas em pouco tempo de desenvolvimento. A Inteligência Artificial não deve ser considerada uma vilã no cotidiano, mas sim uma ferramenta capaz de sugerir soluções para problemas que já foram resolvidos por humanos ao longo da história, ampliar possibilidades e trabalhar em conjunto com a criatividade e o conhecimento do usuário. Conhecimentos esses que foram construídos ao longo de anos de estudo, dedicação e trabalho árduo.",
            "Porém, existe uma linha tênue entre utilizar a tecnologia para aprimorar o próprio trabalho e utilizá-la para substituir completamente a capacidade de pensar, criar e desenvolver algo por conta própria.",
            "Antigamente, havia pessoas reais que recebiam o devido reconhecimento e eram remuneradas por meio de licenças, contratos, patrocínios, indicações e royalties pelo uso de suas criações. Existia uma relação mais perceptível entre o conhecimento aplicado, o esforço empregado e o resultado apresentado. Hoje, grande parte do conteúdo produzido com IA de maneira superficial, como interfaces, músicas, vídeos, ilustrações e padrões de software, acaba ficando ridiculamente semelhante. Isso acontece porque os modelos generativos são treinados a partir de enormes quantidades de conteúdos e conhecimentos produzidos por humanos ao longo de décadas.",
            "O resultado é uma internet cada vez mais preenchida por conteúdos visualmente semelhantes, fórmulas repetidas e soluções genéricas. Muitas dessas produções não apresentam qualquer aprimoramento significativo, evolução estética, identidade ou originalidade. São apenas reproduções de padrões que já existem, reorganizados e apresentados como se fossem algo inteiramente novo. Infelizmente, a internet tornou-se um ambiente cada vez mais poluído por conteúdos produzidos em massa, nos quais a quantidade parece ter se tornado mais importante do que a qualidade.",
            "Embora a IA seja uma ferramenta excelente, ela se transforma em uma aberração no longo prazo, onde irá existir finitas possibilidades e zero responsabilidade. Se não, qual o sentido? Qual o sentido dessa corrida e ganância desleal? Uma abominação coletiva na qual todos criam cópias e ferramentas que vão favorecer mais as massas ruins do que as boas. No fim, os despertos sabem o resultado de tudo isso para os próximos anos.",
            "E o que mais me entristece? Ver pessoas que admiro tendo seus talentos ofuscados e desprezados diante dessa nova realidade: pessoas nas quais tive o prazer de liderar fora do meu ambiente de trabalho, colegas antigos e entre outros que me inspiro de longe. Nem sempre os mais inteligentes têm riquezas, nem sempre os velozes vencem a corrida, nem sempre os sábios vencem uma disputa, e nem sempre os fortes vencem uma batalha. Pois, não há nada de novo debaixo do sol, os imprevistos e novas realidades geracionais sobrevêm a todos nós.",
        ],
    },
    en: {
        tag: "Writing",
        title: "Artificial Intelligence: When does innovation become an Abomination?",
        paragraphs: [
            "Since the popularization of ChatGPT in 2022, generative Artificial Intelligence has become part of the daily routine of the global population. The first to adopt this technology were software developers, writers, and professionals from different fields who saw in it an opportunity to optimize processes and accelerate activities that previously required hours or even weeks of work. Since then, its evolution has been frighteningly fast for some, as in just a few years it has already been possible to observe the replacement of work traditionally done by humans, such as design, video production, website interface creation, music composition, and various other creative and intellectual activities.",
            "Many of us resisted using AI at first, but the market did not remain stagnant as we imagined. In general, we were all practically forced to join this race of adaptation. Inevitably, this shook many professionals. Faced with the fear of stagnation and the possibility of losing ground in the market, everyone began to experiment with and use Artificial Intelligence as a daily tool.",
            "In fact, AI has shown excellent results as an auxiliary tool, especially in solving repetitive problems, automating processes, and executing complex tasks in a short development time. Artificial Intelligence should not be seen as a villain in everyday life, but rather as a tool capable of suggesting solutions to problems that have already been solved by humans throughout history, expanding possibilities, and working alongside the user's creativity and knowledge. Knowledge built over years of study, dedication, and hard work.",
            "However, there is a fine line between using technology to enhance one's own work and using it to completely replace the ability to think, create, and develop something on one's own.",
            "In the past, real people received proper recognition and were compensated through licenses, contracts, sponsorships, referrals, and royalties for the use of their creations. There was a more perceptible relationship between the knowledge applied, the effort put in, and the result delivered. Today, much of the content produced with AI in a superficial way, such as interfaces, music, videos, illustrations, and software patterns, ends up being ridiculously similar. This happens because generative models are trained on enormous amounts of content and knowledge produced by humans over decades.",
            "The result is an internet increasingly filled with visually similar content, repeated formulas, and generic solutions. Many of these productions show no significant improvement, aesthetic evolution, identity, or originality. They are merely reproductions of existing patterns, reorganized and presented as if they were something entirely new. Unfortunately, the internet has become an increasingly polluted environment with mass-produced content, where quantity seems to have become more important than quality.",
            "Although AI is an excellent tool, it becomes an aberration in the long run, where there will be finite possibilities and zero accountability. If not, what is the point? What is the point of this race and unfair greed? A collective abomination in which everyone creates copies and tools that will benefit the bad masses more than the good ones. In the end, those who are awake already know the outcome of all this for the years ahead.",
            "And what saddens me the most? Seeing people I admire having their talents overshadowed and dismissed in the face of this new reality: people I had the pleasure of leading outside my own workplace, former colleagues, and others I look up to from afar. The most intelligent do not always have wealth, the fastest do not always win the race, the wisest do not always win a dispute, and the strongest do not always win a battle. For there is nothing new under the sun; the unexpected and new generational realities befall us all.",
        ],
    },
};

const Article = memo(() => {
    const [lang, setLang] = useState("en");
    const c = content[lang];

    return (
        <>
            <Head>
                <title>{c.title} | Hector Silva</title>
            </Head>
            <div className="w-full animate-fade">
                <div className="max-w-2xl mx-auto px-6 py-16 lg:py-24">
                    <div className="mb-10">
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-bold tracking-widest uppercase text-indigo-500">{c.tag}</span>
                            <div className="flex items-center border border-gray-200 rounded-full overflow-hidden text-xs font-bold">
                                <button
                                    onClick={() => setLang("pt")}
                                    className={`flex items-center gap-1.5 px-4 py-1.5 transition-all duration-200 ${
                                        lang === "pt" ? "bg-indigo-600 text-white" : "text-gray-400 hover:text-gray-700"
                                    }`}
                                >
                                    <span>🇧🇷</span> PT
                                </button>
                                <button
                                    onClick={() => setLang("en")}
                                    className={`flex items-center gap-1.5 px-4 py-1.5 transition-all duration-200 ${
                                        lang === "en" ? "bg-indigo-600 text-white" : "text-gray-400 hover:text-gray-700"
                                    }`}
                                >
                                    <span>🇺🇸</span> EN
                                </button>
                            </div>
                        </div>
                        <h1 className="text-3xl lg:text-5xl font-extrabold text-black leading-tight mt-3">
                            {c.title}
                        </h1>
                        <div className="flex items-center gap-3 mt-5 text-sm text-gray-400 font-medium">
                            <span>Hector Rodrigues da Silva</span>
                            <span>•</span>
                            <span>27/12/2026</span>
                        </div>
                        <div className="h-px bg-gray-200 mt-8"/>
                    </div>

                    <div className="flex flex-col gap-6 text-gray-700 leading-relaxed text-lg">
                        {c.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
                    </div>

                    <div className="h-px bg-gray-200 mt-12 mb-8"/>
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full overflow-hidden shadow-sm">
                            <img src="/assets/me.png" alt="Hector Rodrigues da Silva" className="w-full h-full object-cover"/>
                        </div>
                        <div>
                            <p className="font-bold text-black text-sm">Hector Rodrigues da Silva</p>
                            <p className="text-gray-400 text-xs">Front-end Tech Lead</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
});

export default Article;
