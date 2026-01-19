import { Post } from "./Post";

export function Timeline({ role }) {
  return (
    <div className="cursor-default">
      <Post
        author="Pedro Paulo"
        role={role}
        subject="Faaala pessoal"
        content={
          <>
            Estou desenvolvendo este projeto como parte do curso de React da
            Rocketseat, aplicando conceitos práticos de componentização, estados
            e boas práticas no desenvolvimento front-end. Saiba mais sobre minha
            trajetória profissional no meu{" "}
            <a
              className="text-blue-700"
              href="https://www.linkedin.com/in/pedrocadev"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            .
          </>
        }
        hashtags="#NovoProjeto #RocketSeat #Ignite #ConnectWave"
      />

      <Post author="Jon doe" role="Web-Developer" />
      <Post author="Jane smith" role="Web-Developer" />
      <Post author="Alice Johnson" role="Web-Developer" />
    </div>
  );
}
