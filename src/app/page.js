import Image from "next/image";
import LucasPic from "./images/Lucas.jpg";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col gap-8 p-6 max-w-5xl mx-auto">
      {/* 1. Apresentação Pessoal */}
      <section className="bg-white p-6 rounded-2xl border-1 text-center">
        <Image
          src={LucasPic}
          alt="Minha Foto"
          width={120}
          height={120}
          className="rounded-full mx-auto"
        />
        <h1 className="text-3xl font-bold mt-4">Lucas ALves da Silva</h1>
        <p className="text-gray-600 mt-2">
          21 anos | Aluno do senai| Residente de CataguasesMG
        </p>
        <p className="mt-4">
          Olá sou Lucas, estudante do curso Rio Pomba Valley, estudo o
          desenvolvimento de softwares em buscas de uma carreira no setor de TI.
        </p>
        <div className="mt-4 flex justify-center gap-4">
          <a
            href="https://linkedin.com/in/lucas-alves-da-silva-6a544a382"
            target="_blank"
            className="text-blue-600 hover:underline"
          >
            LinkedIn
          </a>
        </div>
      </section>

      {/* 2. Linha do Tempo */}
      <section className="bg-white p-6 rounded-2xl border-1">
        <h2 className="text-2xl font-semibold mb-4">Linha do Tempo da Vida</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>
            <strong>2004</strong> – Nascimento
          </li>
          <li>
            <strong>2007</strong> – Início escolar
          </li>
          <li>
            <strong>2021</strong> – Primeiro emprego
          </li>
          <li>
            <strong>2021</strong> – Ensino medio completo
          </li>
          <li>
            <strong>2023</strong> – Capacitação como Tecnico de segurança do
            trabalho
          </li>
        </ul>
      </section>

      {/* 3. Mapa de Interesses */}
      <section className="bg-white p-6 rounded-2xl border-1">
        <h2 className="text-2xl font-semibold mb-4">
          Mapa de Interesses e Paixões
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-gray-100 p-4 rounded-xl text-center">
            Video games
          </div>
          <div className="bg-gray-100 p-4 rounded-xl text-center">
            Tecnologia
          </div>
          <div className="bg-gray-100 p-4 rounded-xl text-center">Música</div>
          <div className="bg-gray-100 p-4 rounded-xl text-center">Art</div>
          <div className="bg-gray-100 p-4 rounded-xl text-center">Leitura</div>
          <div className="bg-gray-100 p-4 rounded-xl text-center">História</div>
        </div>
      </section>

      {/* 4. Forças */}
      <section className="bg-white p-6 rounded-2xl border-1">
        <h2 className="text-2xl font-semibold mb-4">
          Forças e Qualidades Pessoais
        </h2>
        <ul className="list-disc list-inside space-y-1">
          <li>Tolerância</li>
          <li>Conhecimento</li>
          <li>Respeito</li>
          <li>Comprometimento</li>
          <li>Criatividade</li>
          <li>Empatia</li>
        </ul>
      </section>

      {/* 5. Áreas de Melhoria */}
      <section className="bg-white p-6 rounded-2xl border-1">
        <h2 className="text-2xl font-semibold mb-4">
          Áreas de Melhoria / Desafios
        </h2>
        <ul className="list-disc list-inside space-y-1">
          <li>Liderança</li>
          <li>Rotina consistente</li>
          <li>Comunicação</li>
        </ul>
      </section>

      {/* 6. Valores Pessoais */}
      <section className="bg-white p-6 rounded-2xl border-1">
        <h2 className="text-2xl font-semibold mb-4">Valores Pessoais</h2>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="bg-gray-100 p-3 rounded-xl">Conhecimento</div>
          <div className="bg-gray-100 p-3 rounded-xl">Futuro</div>
          <div className="bg-gray-100 p-3 rounded-xl">Inovação</div>
        </div>
      </section>

      {/* 7. Testes e Reflexões */}
      <section className="bg-white p-6 rounded-2xl border-1">
        <h2 className="text-2xl font-semibold mb-4">Testes e Reflexões</h2>
        <p>
          <strong>Ikigai:</strong> Meu proposito esta interligado a procura e
          criação de novas experiências
        </p>
        <p>
          <strong>DISC:</strong> Entendi meu perfil comportamental e como
          interajo em equipe.
        </p>
      </section>

      {/* 8. Sonhos e Objetivos */}
      <section className="bg-white p-6 rounded-2xl border-1">
        <h2 className="text-2xl font-semibold mb-4">
          Sonhos e Objetivos Futuros
        </h2>
        <ol className="list-decimal list-inside space-y-1">
          <li>Curto prazo: Concluir graduação do RPV</li>
          <li>Médio prazo: Trabalhar na Energisa</li>
          <li>Longo prazo: Contribuir minhas abilidades mundialmente</li>
        </ol>
      </section>

      {/* 9. Frases e Inspirações */}
      <section className="bg-white p-6 rounded-2xl border-1">
        <h2 className="text-2xl font-semibold mb-4">Frases ou Inspirações</h2>
        <blockquote className=" italic">
          “Knowledge, like air, is vital to life. Like air, no one should be
          denied it.” ― Alan Moore, V for Vendetta
        </blockquote>
        <blockquote className="italic mt-2">
          “In a time of deceit telling the truth is a revolutionary act.” ―
          George Orwell
        </blockquote>
      </section>

      {/* 10. Espaço Multimídia */}
      <section className="bg-white p-6 rounded-2xl border-1">
        <h2 className="text-2xl font-semibold mb-4">Espaço Multimídia</h2>
        <p>
          <a
            href="https://www.lesswrong.com/"
            target="_blank"
            className="text-blue-600 hover:underline"
          >
            LessWrong{" "}
          </a>
        </p>
      </section>

      <h2 className="text-2xl text-center font-semibold mb-4">
        <Link href="/feedback" className="text-blue-600 hover:underline">
          Feedback?
        </Link>
      </h2>

      <footer className="text-center text-gray-500 text-sm py-6">
        &copy; 2025 - Lucas Alves
      </footer>
    </main>
  );
}
