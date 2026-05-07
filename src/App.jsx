import logo from "./assets/Unipar.png";
import Patrick from "./assets/image.png";

import {
  FaGithub,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaInstagram,
} from "react-icons/fa";

import { SiVercel } from "react-icons/si";

import "./App.css";

function App() {
  const tecnologias = [
    {
      nome: "React",
      icone: <FaReact />,
      link: "https://react.dev/",
    },
    {
      nome: "GitHub",
      icone: <FaGithub />,
      link: "https://github.com/",
    },
    {
      nome: "Git",
      icone: <FaGitAlt />,
      link: "https://git-scm.com/",
    },
    {
      nome: "Node.js",
      icone: <FaNodeJs />,
      link: "https://nodejs.org/",
    },
    {
      nome: "Vercel",
      icone: <SiVercel />,
      link: "https://vercel.com/",
    },
  ];

  return (
    <div className="container">
      {/* HEADER */}
      <header className="header">
        <h1 className="titulo">Unipar</h1>

        <p className="subtitulo">
          Curso de ADS - Desenvolvimento Web com React
        </p>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="hero-text">
          <h2>DevOps
          </h2>

          <p>
            Projeto desenvolvido para apresentar conceitos de React, Git,
            versionamento e deploy utilizando tecnologias modernas de
            desenvolvimento.
          </p>

          <button className="botao">Acessar Projeto</button>
        </div>
      </section>

      {/* SOBRE */}
      <section className="sobre-container">
        {/* UNIPAR */}
<div className="sobre-card">
  <a
    href="https://www.unipar.br/"
    target="_blank"
    rel="noreferrer"
    className="patrick-link"
  >
    <img src={logo} alt="Unipar" className="sobre-img" />

    <div className="insta">
      <span>Site Oficial da UNIPAR</span>
    </div>
  </a>

  <h2>Universidade UNIPAR</h2>

  <p>
    A UNIPAR é uma universidade reconhecida no Paraná, oferecendo cursos de
    graduação e pós-graduação com foco em tecnologia, inovação e qualidade no
    ensino superior.
  </p>
</div>
        {/* PROFESSOR */}
        <div className="sobre-card">
          <a
            href="https://www.instagram.com/_patrick.edueu_?igsh=eW5jZWkycXMwdTht"
            target="_blank"
            rel="noreferrer"
            className="patrick-link"
          >
            <img src={Patrick} alt="Patrick" className="sobre-img" />

            <div className="insta">
              <FaInstagram />
              <span>Instagram do Professor</span>
            </div>
          </a>

          <h2>Professor Patrick</h2>

          <p>
            Professor responsável pela matéria de DevOps, auxiliando os alunos
            no aprendizado de versionamento, deploy, integração contínua e boas
            práticas no desenvolvimento de software.
          </p>
        </div>
      </section>

      {/* TECNOLOGIAS */}
      <section className="tecnologias">
        <h2 className="section-title">Tecnologias Utilizadas</h2>

        <div className="tech-container">
          {tecnologias.map((tech, index) => (
            <a
              key={index}
              href={tech.link}
              target="_blank"
              rel="noreferrer"
              className="tech-card"
            >
              <div className="icone">{tech.icone}</div>

              <span>{tech.nome}</span>
            </a>
          ))}
        </div>
      </section>

      {/* CARDS */}
      <section className="cards-container">
        <h2 className="section-title">Conceitos Aplicados</h2>

        <div className="cards">
          <div className="card">
            <h3>Versionamento</h3>

            <p>
              Controle de versões utilizando Git e GitHub para organização do
              projeto.
            </p>
          </div>

          <div className="card">
            <h3>Deploy</h3>

            <p>
              Publicação automática do projeto utilizando a plataforma Vercel.
            </p>
          </div>

          <div className="card">
            <h3>Integração Contínua</h3>

            <p>
              Atualizações rápidas e organizadas utilizando práticas modernas de
              DevOps.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 - Projeto criado para a matéria de DevOps</p>
      </footer>
    </div>
  );
}

export default App;