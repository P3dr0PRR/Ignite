import { Header } from "./Components/HeaderComponent";
import { Body } from "./Components/Body/BodyComponent";
import { Post } from "./types";

const posts: Post[] = [
  {
    id: 1,
    author: {
      avatar_url: "https://github.com/P3dr0PRR.png",
      name: "Pedro Paulo",
      role: "Desenvolvedor Frontend",
      email: "pedropaulo@interlinksistemas.com.br",
      phone: "+55 34 99796-7512",
      location: "Uberlândia, MG, Brazil",
    },
    content: [
      { type: "paragraph", content: "Faaala pessoal" },
      {
        type: "paragraph",
        content:
          "Estou desenvolvendo este projeto como parte do curso de React da Rocketseat...",
      },
      {
        type: "link",
        content: "LinkedIn",
        url: "https://www.linkedin.com/in/pedrocadev",
      },
      {
        type: "hashtags",
        content: "#NovoProjeto #RocketSeat #Ignite #ConnectWave",
      },
    ],
    publishedAt: new Date("2026-01-20 00:05:00"),
  },
  {
    id: 2,
    author: {
      avatar_url: "https://github.com/diego3g.png",
      name: "Diego Fernandes",
      role: "CTO @RocketSeat",
      email: "diego@rocketseat.com",
      phone: "+55 11 99999-9999",
      location: "Rio Do Sul, SC, Brazil",
    },
    content: [
      { type: "paragraph", content: "Faaala pessoal" },
      {
        type: "paragraph",
        content: "Acabei de lançar mais um projeto no meu portfólio...",
      },
      {
        type: "link",
        content: "LinkedIn",
        url: "https://www.linkedin.com/in/diego-schell-fernandes?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BgLh3SAvgTZy5Enj8hiXNrw%3D%3D",
      },
      {
        type: "hashtags",
        content: "#NovoProjeto #RocketSeat #Ignite #ConnectWave",
      },
    ],
    publishedAt: new Date("2026-01-20 01:05:00"),
  },
];

export default function App() {
  return (
    <div className="bg-gray-900 min-h-screen outline-none">
      <Header />
      <Body posts={posts} />
    </div>
  );
}
