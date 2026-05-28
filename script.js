const input = document.getElementById('input');
const output = document.getElementById('output');

const commands = {
  help: `\n\nAvailable commands: help, about, projects, contact, clear, [project name]\n\n`,
  about: `\n\nWhat do you even want to know about? What are you, a creep?! Oh, okay. Cool yeah I love creeps.\n\nHEY! I’m Aaron May — a Creative Director who’s been leading digital design teams for nearly two decades. I help brands turn complex problems into clear, human-centered solutions. Whether it’s building scalable design systems, shaping product vision, or guiding teams through uncharted creative territory, I bring craft, curiosity, and a little bit of chaos (the good kind) to the table.\n\nI believe great work happens when you stay curious, keep things real, and never lose sight of the people you’re designing for. Let’s make something meaningful.\n\n`,
  contact: `\n\nEmail: aaronbmay@gmail.com\n\n`,
 projects: `\n\nAvailable projects:\n- NameShame: a Figma plugin that roasts lazy layer names\n- Warped: 25th anniversary Vans Warped Tour visuals\n\nTo view a project, type: nameshame or warped\n\n`,
  clear: `__clear__`
};

function appendText(text) {
  const response = document.createElement('p');
  response.classList.add('response');
  response.textContent = text;
  output.appendChild(response);
}

function appendTemplate(templateId) {
  const tpl = document.getElementById(templateId);
  if (tpl) {
    const clone = tpl.content.cloneNode(true);
    output.appendChild(clone);
  } else {
    appendText(`\n\nTemplate not found: ${templateId}\n\n`);
  }
}

function handleCommand(cmd) {
  const lowerCmd = cmd.toLowerCase();

  if (lowerCmd === 'clear') {
    output.innerHTML = '';
    addPromptLine();
    return;
  }

if (commands[lowerCmd]) {
  appendText(commands[lowerCmd]);
} else if (lowerCmd === 'nameshame') {
  appendTemplate('project-nameshame');
} else if (lowerCmd === 'warped') {
  appendTemplate('project-warped');
} else {
  appendText(`\n\nCommand not found: ${cmd}\n\n`);
}
  addPromptLine();
  scrollToBottom();
}

let inputSpan;

function addPromptLine(cmd = '') {
  const line = document.createElement('p');
  line.innerHTML = `<span style="color:#fff">visitor@ABMv01:</span><span style="color:#00ff00">~$</span> <span id="live-input"></span><span class="cursor">█</span>`;
  output.appendChild(line);
  inputSpan = line.querySelector("#live-input");
  scrollToBottom();
}

input.addEventListener('input', () => {
  if (inputSpan) {
    inputSpan.textContent = input.value;
  }
});

input.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') {
    const cmd = input.value.trim();
    input.value = '';
    const cursor = document.querySelector(".cursor");
    if (cursor) cursor.remove();

    const userLine = document.createElement('p');
    userLine.innerHTML = `<span style="color:#fff">visitor@ABMv01:</span><span style="color:#00ff00">~$</span> ${cmd}`;
    output.appendChild(userLine);

    handleCommand(cmd);
  }
});

function scrollToBottom() {
  setTimeout(() => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  }, 0);
}

document.addEventListener('click', () => input.focus());

// Initial load
addPromptLine();
input.focus();
