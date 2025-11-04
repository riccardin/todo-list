const STORAGE_KEY = 'todo-items-v1';

const els = {
  form: document.getElementById('new-task-form'),
  input: document.getElementById('new-task-input'),
  list: document.getElementById('todo-list'),
  filters: document.querySelectorAll('.filter'),
  itemsLeft: document.getElementById('items-left'),
  clearCompleted: document.getElementById('clear-completed'),
};

const state = {
  items: [],
  filter: 'all', // 'all' | 'active' | 'completed'
};

function uid() {
  return (
    Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
  );
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) state.items = parsed;
    }
  } catch (e) {
    console.warn('Failed to load from localStorage', e);
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
  } catch (e) {
    console.warn('Failed to save to localStorage', e);
  }
}

function escapeHTML(s) {
  return s.replace(/[&<>"]+/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'
  })[c]);
}

function itemsForFilter() {
  switch (state.filter) {
    case 'active':
      return state.items.filter(i => !i.completed);
    case 'completed':
      return state.items.filter(i => i.completed);
    default:
      return state.items;
  }
}

function render() {
  const items = itemsForFilter();
  els.list.innerHTML = items.map(item => {
    return `
      <li class="todo-item ${item.completed ? 'completed' : ''}" data-id="${item.id}">
        <label class="checkbox">
          <input type="checkbox" class="toggle" ${item.completed ? 'checked' : ''} aria-label="Toggle complete" />
        </label>
        <div class="text" contenteditable="false" tabindex="0">${escapeHTML(item.text)}</div>
        <button class="edit" type="button" aria-label="Edit task">Edit</button>
        <button class="delete" type="button" aria-label="Delete task">Delete</button>
      </li>`;
  }).join('');

  const remaining = state.items.filter(i => !i.completed).length;
  els.itemsLeft.textContent = `${remaining} item${remaining === 1 ? '' : 's'} left`;

  // Update filters' aria-selected and active class
  document.querySelectorAll('.filter').forEach(btn => {
    const selected = btn.dataset.filter === state.filter;
    btn.classList.toggle('active', selected);
    btn.setAttribute('aria-selected', selected ? 'true' : 'false');
  });
}

function addItem(text) {
  const t = text.trim();
  if (!t) return;
  state.items.push({ id: uid(), text: t, completed: false, createdAt: Date.now() });
  save();
  render();
}

function updateItem(id, patch) {
  const idx = state.items.findIndex(i => i.id === id);
  if (idx === -1) return;
  state.items[idx] = { ...state.items[idx], ...patch };
  save();
  render();
}

function deleteItem(id) {
  state.items = state.items.filter(i => i.id !== id);
  save();
  render();
}

// Event: add new task
els.form.addEventListener('submit', (e) => {
  e.preventDefault();
  addItem(els.input.value);
  els.input.value = '';
  els.input.focus();
});

// Event delegation for list interactions
els.list.addEventListener('click', (e) => {
  const li = e.target.closest('.todo-item');
  if (!li) return;
  const id = li.dataset.id;

  if (e.target.classList.contains('delete')) {
    deleteItem(id);
    return;
  }

  if (e.target.classList.contains('edit')) {
    const textEl = li.querySelector('.text');
    startEditing(textEl, id);
    return;
  }
});

els.list.addEventListener('change', (e) => {
  const li = e.target.closest('.todo-item');
  if (!li) return;
  const id = li.dataset.id;

  if (e.target.classList.contains('toggle')) {
    updateItem(id, { completed: e.target.checked });
  }
});

// Inline editing helpers
function startEditing(textEl, id) {
  if (!textEl || textEl.getAttribute('contenteditable') === 'true') return;
  const original = textEl.textContent;
  textEl.setAttribute('contenteditable', 'true');
  textEl.focus();
  placeCaretAtEnd(textEl);

  const onKey = (ev) => {
    if (ev.key === 'Enter') { ev.preventDefault(); textEl.blur(); }
    if (ev.key === 'Escape') { ev.preventDefault(); cancelEdit(); }
  };
  const onBlur = () => {
    const next = textEl.textContent.trim();
    cleanup();
    if (!next) {
      deleteItem(id);
    } else if (next !== original) {
      updateItem(id, { text: next });
    }
  };
  const cancelEdit = () => {
    cleanup();
    textEl.textContent = original;
  };
  const cleanup = () => {
    textEl.removeEventListener('keydown', onKey);
    textEl.removeEventListener('blur', onBlur);
    textEl.setAttribute('contenteditable', 'false');
  };

  textEl.addEventListener('keydown', onKey);
  textEl.addEventListener('blur', onBlur, { once: true });
}

function placeCaretAtEnd(el) {
  const range = document.createRange();
  range.selectNodeContents(el);
  range.collapse(false);
  const sel = window.getSelection();
  sel.removeAllRanges();
  sel.addRange(range);
}

// Filters
document.querySelectorAll('.filter').forEach(btn => {
  btn.addEventListener('click', () => {
    state.filter = btn.dataset.filter;
    render();
  });
});

// Clear completed
els.clearCompleted.addEventListener('click', () => {
  const hadCompleted = state.items.some(i => i.completed);
  if (!hadCompleted) return;
  state.items = state.items.filter(i => !i.completed);
  save();
  render();
});

// Init
load();
render();