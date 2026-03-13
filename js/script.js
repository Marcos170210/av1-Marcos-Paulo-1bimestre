// AV1 - Lista de Tarefas (Create + Read)
const tarefas = [];

const form = document.querySelector('#tarefaForm');
const input = document.querySelector('#tarefaInput');
const feedback = document.querySelector('#feedback');
const list = document.querySelector('#tarefasList');

function validarTarefa(texto){
  if (!texto || texto.trim() === ''){
    feedback.textContent = 'Por favor, escreva uma tarefa válida.';
    return false;
  }
  return true;
}

function renderTarefas(){
  list.innerHTML = '';
  tarefas.forEach((tarefa, index) => {
    const li = document.createElement('li');

    const text = document.createElement('span');
    text.textContent = tarefa;
    text.className = 'tarefa-text';

    const actions = document.createElement('div');
    actions.className = 'actions';

    const editBtn = document.createElement('button');
    editBtn.className = 'btn-edit';
    editBtn.textContent = 'Editar';

    const removeBtn = document.createElement('button');
    removeBtn.className = 'btn-remove';
    removeBtn.textContent = 'Remover';

    actions.appendChild(editBtn);
    actions.appendChild(removeBtn);

    li.appendChild(text);
    li.appendChild(actions);
    list.appendChild(li);

    // Remover tarefa
    removeBtn.addEventListener('click', () => {
      tarefas.splice(index, 1);
      renderTarefas();
    });

    // Editar tarefa (inline)
    editBtn.addEventListener('click', () => {
      li.innerHTML = '';
      const inputEdit = document.createElement('input');
      inputEdit.type = 'text';
      inputEdit.value = tarefa;
      inputEdit.className = 'edit-input';

      const saveBtn = document.createElement('button');
      saveBtn.className = 'btn-save';
      saveBtn.textContent = 'Salvar';

      const cancelBtn = document.createElement('button');
      cancelBtn.className = 'btn-cancel';
      cancelBtn.textContent = 'Cancelar';

      li.appendChild(inputEdit);
      li.appendChild(saveBtn);
      li.appendChild(cancelBtn);

      inputEdit.focus();

      saveBtn.addEventListener('click', () => {
        const novo = inputEdit.value;
        if (!validarTarefa(novo)) return;
        tarefas[index] = novo.trim();
        feedback.textContent = '';
        renderTarefas();
      });

      cancelBtn.addEventListener('click', () => {
        renderTarefas();
      });
    });
  });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const valor = input.value;
  if (!validarTarefa(valor)) return;
  tarefas.push(valor.trim());
  input.value = '';
  feedback.textContent = '';
  renderTarefas();
});

// remove feedback quando o usuário corrige o texto
input.addEventListener('input', () => {
  if (input.value.trim() !== '') feedback.textContent = '';
});

// render inicial (lista vazia)
renderTarefas();
