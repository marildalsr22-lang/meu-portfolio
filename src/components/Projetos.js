function Projetos() {
  const projetos = [
    {
      nome: "Portfólio",
      descricao: "Meu primeiro site",
      link: "https://exemplo.com"
    },
    {
      nome: "Sistema",
      descricao: "Cadastro de alunos",
      link: "https://exemplo2.com"
    }
  ];

  return (
    <section>
      <h2>Meus Projetos</h2>

      {projetos.map((p, index) => (
        <div key={index}>
          <h3>{p.nome}</h3>
          <p>{p.descricao}</p>
          <a href={p.link}>Ver projeto</a>
        </div>
      ))}
    </section>
  );
}

export default Projetos;