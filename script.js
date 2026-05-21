const cursosUrl = 'cursos.json';
const container = document.getElementById('container-cursos');
const categoriaSelect = document.getElementById('categoriaSelect');
let cursos = [];

async function carregarCursos() {
  try {
    const resposta = await fetch(cursosUrl);
    if (!resposta.ok) {
      throw new Error(`Erro ao carregar cursos: ${resposta.status}`);
    }

    cursos = await resposta.json();
    renderizarCursos(cursos);
  } catch (erro) {
    container.innerHTML = `<p style="color: #b91c1c">Não foi possível carregar os cursos.</p>`;
    console.error(erro);
  }
}

function renderizarCursos(listaCursos) {
  if (!Array.isArray(listaCursos) || listaCursos.length === 0) {
    container.innerHTML = '<p>Nenhum curso encontrado para essa categoria.</p>';
    return;
  }

  container.innerHTML = listaCursos
    .map(curso => {
      const modulosHTML = curso.modulos
        .map(modulo => `<li>${modulo}</li>`)
        .join('');

      const classesCard = curso.vagasEsgotadas ? 'curso-card vagas-esgotadas' : 'curso-card';
      const aviso = curso.vagasEsgotadas
        ? '<span class="tag-esgotado">Inscrições Encerradas</span>'
        : '';

      return `
        <article class="${classesCard}">
          <div class="card-header">
            <h2 class="curso-titulo">${curso.titulo}</h2>
            ${aviso}
          </div>
          <div class="info">
            <span><strong>Categoria:</strong> ${curso.categoria}</span>
            <span><strong>Instrutor:</strong> ${curso.instrutor.nome}</span>
            <span><strong>Experiência:</strong> ${curso.instrutor.experiencia}</span>
          </div>
          <dl class="curso-detalhes">
            <div>
              <dt>ID do curso</dt>
              <dd>${curso.id}</dd>
            </div>
          </dl>
          <div>
            <strong>Módulos:</strong>
            <ul>${modulosHTML}</ul>
          </div>
        </article>
      `;
    })
    .join('');
}

categoriaSelect.addEventListener('change', () => {
  const categoriaSelecionada = categoriaSelect.value;
  const cursosFiltrados = categoriaSelecionada === 'Todos'
    ? cursos
    : cursos.filter(curso => curso.categoria === categoriaSelecionada);

  renderizarCursos(cursosFiltrados);
});

window.addEventListener('DOMContentLoaded', carregarCursos);
