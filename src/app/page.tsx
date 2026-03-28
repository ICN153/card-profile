import Image from "next/image";

export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-zinc-900">
      <main
        className="relative w-[400px] h-[535px] flex flex-col items-center bg-zinc-800 rounded-2xl 
        overflow-hidden shadow-lg shadow-zinc-700/40 
        px-6 pb-6
        transition-all duration-300 hover:shadow-xl hover:scale-[1.01]"
      >
        <div className="absolute top-0 left-0 w-full h-[140px] bg-gradient-to-r from-zinc-950 to-zinc-700"></div>

        <Image
          className="absolute top-[140px] left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 
          rounded-full object-cover border-4 border-zinc-900 p-1
          transition-transform duration-300 hover:scale-105"
          src="/isaias.jpg"
          alt="Foto de perfil de Isaias Carlos"
          width={130}
          height={130}
          priority
        />

        <div className="mt-[215px] flex flex-col items-center z-10 w-full">
          <h1 className="text-2xl font-bold text-center text-white mb-1">
            Isaias Carlos
          </h1>

          <p className="text-gray-400 text-center mb-2">
            Desenvolvedor Full Stack 🚀
          </p>

          {/* STATS */}
          <div className="flex gap-8 mt-6">
            {[
              { value: "980", label: "Seguidores" },
              { value: "180", label: "Seguindo" },
              { value: "42", label: "Projetos" },
            ].map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-center w-[65px]
                transition-transform duration-300 hover:scale-110"
              >
                <span className="text-white font-bold text-lg">
                  {item.value}
                </span>
                <p className="text-gray-400 text-[11px] leading-[19px] mt-1">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <div className="flex gap-4 mt-10">
            <a
              href="https://www.linkedin.com/in/isaias-carlos/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Seguir no LinkedIn"
              className="group gap-2 cursor-pointer w-[153px] h-[48px] flex items-center justify-center 
  bg-zinc-700 text-white rounded-xl 
  transition-all duration-300 ease-in-out
  hover:bg-zinc-500 hover:scale-105 active:scale-95
  focus:outline-none focus:ring-2 focus:ring-zinc-400
  font-inter font-semibold text-[12.75px]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 transition-transform duration-300 group-hover:scale-110"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 11a3 3 0 100-6 3 3 0 000 6z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 14c2.21 0 4 1.79 4 4"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12a4 4 0 100-8 4 4 0 000 8z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 14c-3 0-5 2-5 4"
                />
              </svg>
              Seguir
            </a>

            <a
              href="https://www.linkedin.com/in/isaias-carlos/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Enviar mensagem no LinkedIn"
              className="gap-2 cursor-pointer w-[153px] h-[48px] flex items-center justify-center 
  border border-gray-500 text-white rounded-xl 
  transition-all duration-300 ease-in-out
  hover:bg-zinc-700 hover:scale-105 active:scale-95
  focus:outline-none focus:ring-2 focus:ring-zinc-400
  font-inter font-semibold text-[12.75px]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l9 6 9-6M4 6h16a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2z"
                />
              </svg>
              Mensagem
            </a>
          </div>

          <p className="w-[300px] mt-6 text-gray-500 text-[11.9px] leading-[22px] text-center">
            Apaixonado por criar experiências digitais incríveis. Especialista
            em React e Node.js
          </p>
        </div>
      </main>
    </div>
  );
}
