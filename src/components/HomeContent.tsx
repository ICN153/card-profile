import Image from "next/image";
import { ProfileCard } from "./ProfileCard";

export function HomeContent() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-zinc-50">
      <main className="flex flex-col items-center justify-center gap-8 bg-violet-100 p-8 rounded-2xl">
        
        <Image
          src="/isaias.jpg"
          alt="Imagem de Perfil"
          width={120}
          height={120}
          className="rounded-full"
        />

        <ProfileCard />

        <p className="text-zinc-600">
          Conteúdo da sua página 🚀
        </p>

      </main>
    </div>
  );
}