const defaultName = 'Yuvaraj';
const terminalTitle = document.querySelector('#terminal-title');
const terminalStatus = document.querySelector('#terminal-status');
const terminalDescription = document.querySelector('#terminal-description');
const keys = [...document.querySelectorAll('.key')];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const welcome = () => `${getName()}'s portfolio`;
let typeTimer;
let typeStartTimer;
let restoreTimer;
let activeText = '';
let waveTimer;
let lastFocused;

const sections = {
  work: {
    label: 'Selected Projects',
    intro: 'Recent work across multimodal interfaces, private AI tools, and retrieval-augmented applications.',
    items: [
      'Gesture Voice Board | Multimodal Interaction System (January 2026): A touchless web app for drawing, notes, and controls with MediaPipe Hands, Canvas API air drawing, and Web Speech voice commands.',
      'Resume Genie | AI Resume Analysis & Career Toolkit (October 2026): A private Streamlit toolkit that audits resumes, compares them with job descriptions, generates cover letters, and provides career coaching with LangChain, Ollama, and Llama 3.2.',
      'Claim Tracker | AI-Powered Insurance Claims Processing (November 2026): A Flask RAG app that extracts medical-bill details and validates health-insurance claims against policy terms, returning a clear verdict and summary.',
      'Chat Scholar | Document Q&A & Essay Evaluation Platform (November 2026): A Flask platform for grounded academic PDF Q&A and rubric-based essay feedback, using PyPDF2, LangChain chunking, retrieval, and Google Gemini.'
    ]
  },
  about: {
    label: 'About',
    intro: 'G. Yuvaraj is a Bengaluru-based Computer Science and Engineering graduate focused on Generative AI and backend development.',
    items: ['Builds practical, scalable applications with secure backend integrations.', 'Works with LLM-powered experiences, RAG pipelines, prompt engineering, and context-aware assistants.']
  },
  experience: {
    label: 'Experience',
    intro: 'KodNest Technologies Pvt. Ltd. | Python Full Stack Intern | Bengaluru, Karnataka | January 2026 - July 2026.',
    items: [
      'Built around four AI applications using Hugging Face models and APIs, integrating LLM responses into working Python applications.',
      'Applied prompt engineering and developed knowledge of agentic AI and core generative AI concepts.',
      'Developed Python backend logic using object-oriented, modular design and connected it to HTML5, CSS3, and JavaScript web pages.',
      'Managed MySQL data with queries for storage and retrieval, while following Git version-control and code-review practices.'
    ]
  },
  education: {
    label: 'Education',
    intro: 'Bachelor of Engineering in Computer Science and Engineering, Sai Vidya Institute of Technology, Bengaluru.',
    items: ['CGPA: 8.21/10.0, August 2022 to May 2026.', 'Relevant coursework: data structures and algorithms, object-oriented programming, databases, computer networks, operating systems, machine learning, and software engineering.', 'Kendriya Vidyalaya Rail Wheel Factory, Bengaluru, India — Class 10: 72% | Class 12: 76%.']
  },
  skills: {
    label: 'Technical Skills',
    intro: 'A practical toolkit for data work, full-stack applications, and generative AI solutions.',
    items: [
      'Programming Languages: Python, C, JavaScript, SQL.',
      'Python Libraries: Pandas, NumPy, Matplotlib, Seaborn, Plotly, Streamlit.',
      'Web Technologies: HTML5, CSS3, Flask, FastAPI, React.js.',
      'Databases: MySQL, MongoDB, Pinecone.',
      'Generative AI & ML: NLP, LLMs, Hugging Face, Transformers, RAG, prompt engineering, Ollama, and LLM fine-tuning.',
      'Cloud & DevOps: Vercel, Docker.',
      'Other Technologies: Git, GitHub, OOPs.'
    ]
  },
  contact: {
    label: 'Let’s Connect',
    intro: 'For opportunities, collaborations, and software projects, contact Yuvaraj directly.',
    items: ['Email: yuvrazz21@gmail.com', 'LinkedIn: linkedin.com/in/g-yuvaraj-42b1b634a', 'GitHub: github.com/yuviii21']
  }
};

function getName() { return localStorage.getItem('yuvaraj-console-name') || defaultName; }
function setName(name) { localStorage.setItem('yuvaraj-console-name', name); document.querySelector('#display-name').textContent = name; }

function typeText(text, description, immediate = false) {
  if (text === activeText && (typeTimer || typeStartTimer)) return;
  clearInterval(typeTimer); clearTimeout(typeStartTimer); clearTimeout(restoreTimer);
  activeText = text;
  terminalTitle.setAttribute('aria-label', text);
  terminalDescription.textContent = description;
  if (reduceMotion.matches || immediate) {
    terminalTitle.textContent = text;
    terminalStatus.textContent = 'READY';
    typeTimer = null;
    return;
  }
  terminalTitle.textContent = '';
  terminalStatus.textContent = 'TYPING';
  let index = 0;
  const begin = () => {
    typeTimer = setInterval(() => {
      terminalTitle.textContent += text[index++] || '';
      if (index >= text.length) { clearInterval(typeTimer); typeTimer = null; terminalStatus.textContent = 'READY'; }
    }, 110);
  };
  typeStartTimer = setTimeout(() => { typeStartTimer = null; begin(); }, 350);
}

function restoreWelcome() {
  clearTimeout(restoreTimer);
  restoreTimer = setTimeout(() => {
    const noKeyFocused = !keys.some(key => key.matches(':focus'));
    if (noKeyFocused && !document.querySelector('dialog[open]')) typeText(welcome(), 'Generative AI, backend systems, and thoughtful products.');
  }, 350);
}

function pauseWave() { clearInterval(waveTimer); keys.forEach(key => key.classList.remove('idle')); }
function playWave() {
  if (reduceMotion.matches || document.hidden || document.querySelector('dialog[open]') || keys.some(key => key.matches(':focus'))) return;
  keys.forEach(key => key.classList.remove('idle'));
  requestAnimationFrame(() => keys.forEach(key => key.classList.add('idle')));
}
function startWaves() { pauseWave(); playWave(); waveTimer = setInterval(playWave, 7000); }

function previewKey(key) { pauseWave(); typeText(key.dataset.title, key.dataset.description); }
keys.forEach(key => {
  key.addEventListener('pointerenter', () => previewKey(key));
  key.addEventListener('focus', () => previewKey(key));
  key.addEventListener('pointerleave', restoreWelcome);
  key.addEventListener('blur', () => { restoreWelcome(); startWaves(); });
  key.addEventListener('click', () => openSection(key.dataset.section, key));
});

const modal = document.querySelector('#section-modal');
const modalTitle = document.querySelector('#modal-title');
const modalCopy = document.querySelector('#modal-copy');
function openSection(id, origin) {
  const section = sections[id];
  if (!section) return;
  lastFocused = origin;
  modalTitle.textContent = section.label;
  modalCopy.replaceChildren();
  const intro = document.createElement('p');
  intro.textContent = section.intro;
  modalCopy.append(intro);
  if (section.items?.length) {
    const list = document.createElement('ul');
    section.items.forEach(item => { const listItem = document.createElement('li'); listItem.textContent = item; list.append(listItem); });
    modalCopy.append(list);
  }
  typeText(section.label, section.intro);
  pauseWave();
  modal.showModal();
  modal.querySelector('.modal-close').focus();
}
function closeModal() { if (modal.open) modal.close(); }
modal.addEventListener('close', () => { lastFocused?.focus(); restoreWelcome(); startWaves(); });
modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
modal.querySelector('.modal-close').addEventListener('click', closeModal);
modal.querySelector('.modal-action').addEventListener('click', closeModal);
document.querySelectorAll('[data-section]').forEach(control => {
  if (!control.classList.contains('key')) control.addEventListener('click', () => openSection(control.dataset.section, control));
});

const nameModal = document.querySelector('#name-modal');
const nameInput = document.querySelector('#name-input');
document.querySelector('.name-edit').addEventListener('click', () => { nameInput.value = getName(); nameModal.showModal(); nameInput.focus(); nameInput.select(); });
document.querySelector('#name-form').addEventListener('submit', event => {
  if (event.submitter.value === 'save') { const value = nameInput.value.trim(); if (value) { setName(value); typeText(welcome(), 'A curious mind. A world of possibilities.', true); } }
});
nameModal.addEventListener('close', () => document.querySelector('.name-edit').focus());
nameModal.addEventListener('click', event => { if (event.target === nameModal) nameModal.close(); });

document.addEventListener('visibilitychange', () => document.hidden ? pauseWave() : startWaves());
reduceMotion.addEventListener('change', () => { typeText(welcome(), 'Generative AI, backend systems, and thoughtful products.', true); startWaves(); });
setName(getName());
typeText(welcome(), 'Generative AI, backend systems, and thoughtful products.');
startWaves();
