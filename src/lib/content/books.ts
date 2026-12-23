import type { BooksContent } from "@/types/content";

export const booksContent: BooksContent = {
  heading: "Livros publicados",
  subtitle: "Obras escritas e coescritas por Sérgio Pedra sobre superação, propósito e desenvolvimento pessoal.",
  items: [
    {
      title: "Por que não consigo passar em concursos públicos?",
      description:
        "Um relato sobre superar barreiras pessoais para conquistar a aprovação em concursos públicos, mostrando que todos temos um potencial adormecido esperando para ser desenvolvido.",
      coverSrc: "/images/livro-concursos-capa.webp",
      href: "https://loja.uiclap.com/titulo/ua8900/",
    },
    {
      title: "O Poder do Brilho Feminino",
      description:
        "Uma reflexão sobre a trajetória das mulheres rumo ao protagonismo de sua própria história e as conquistas do empoderamento feminino.",
      coverSrc: "/images/livro-brilho-feminino-capa.webp",
      href: "https://loja.uiclap.com/titulo/ua12327/",
    },
    {
      title: "Os Variados Rostos da Mulher na Sociedade Pós-moderna",
      description:
        "Um ensaio coletivo sobre as múltiplas faces da mulher na contemporaneidade, unindo perspectivas históricas e filosóficas sobre identidade e comunicação.",
      coverSrc: "/images/livro-rostos-da-mulher-capa.webp",
      href: "https://www.livrariadopsicologo.com.br/produto/variados-rostos-da-mulher-na-sociedade-posmoderna-os,s37569.html",
      authors: ["Ângela Mathylde Soares", "Mônica Hussein Nasser", "Sérgio Pedra", "Sandro Marcio Pessutti"],
    },
  ],
};
