import { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [filmes, setFilmes] = useState([]);
  const [id, setId] = useState(null);
  const [titulo, setTitulo] = useState('');
  const [genero, setGenero] = useState('');
  const [ano, setAno] = useState('');
  const [avaliacao, setAvaliacao] = useState('');

  const API_URL = 'http://localhost:8080/filmes';

  useEffect(() => {
    carregarFilmes();
  }, []);

  const carregarFilmes = async () => {
    try {
      const response = await axios.get(API_URL);
      setFilmes(response.data);
    } catch (error) {
      console.error('Erro ao buscar filmes:', error);
    }
  };

  const handleSalvar = async (e) => {
    e.preventDefault();
    const filmeData = { titulo, genero, ano, avaliacao };

    try {
      if (id) {
        await axios.put(`${API_URL}/${id}`, filmeData);
      } else {
        await axios.post(API_URL, filmeData);
      }
      limparFormulario();
      carregarFilmes();
    } catch (error) {
      console.error('Erro ao salvar filme:', error);
    }
  };

  const handleEditar = (filme) => {
    setId(filme.id);
    setTitulo(filme.titulo);
    setGenero(filme.genero);
    setAno(filme.ano);
    setAvaliacao(filme.avaliacao);
  };

  const handleDeletar = async (idParaDeletar) => {
    try {
      await axios.delete(`${API_URL}/${idParaDeletar}`);
      carregarFilmes();
    } catch (error) {
      console.error('Erro ao deletar filme:', error);
    }
  };

  const limparFormulario = () => {
    setId(null);
    setTitulo('');
    setGenero('');
    setAno('');
    setAvaliacao('');
  };

  return (
    <div className="container">
      <h1>Gerenciador de Filmes</h1>

      <form onSubmit={handleSalvar} className="formulario">
        <input
          type="text"
          placeholder="Título do Filme"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Gênero"
          value={genero}
          onChange={(e) => setGenero(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Ano de Lançamento"
          value={ano}
          onChange={(e) => setAno(e.target.value)}
          required
        />
        <input
          type="number"
          step="0.1"
          placeholder="Avaliação (ex: 8.5)"
          value={avaliacao}
          onChange={(e) => setAvaliacao(e.target.value)}
          required
        />

        <button type="submit" className="btn-salvar">
          {id ? 'Atualizar Filme' : 'Cadastrar Filme'}
        </button>
      </form>

      <h2>Lista de Filmes</h2>

      <ul className="lista-filmes">
        {filmes.map((filme) => (
          <li key={filme.id} className="item-filme">
            <div className="info-filme">
              <span className="titulo-filme">{filme.titulo}</span>
              <span className="detalhes-filme">
                ({filme.ano}) - <i>{filme.genero}</i> | Nota: <strong>{filme.avaliacao}</strong>
              </span>
            </div>
            <div className="botoes-acao">
              <button className="btn-editar" onClick={() => handleEditar(filme)}>
                Editar
              </button>
              <button className="btn-excluir" onClick={() => handleDeletar(filme.id)}>
                Excluir
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;