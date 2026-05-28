const input = document.getElementById('input');
const output = document.getElementById('output');

const commands = {
  help: `\n\nABMv01 help index\n----------------\nCore commands:\n  about       Who Aaron is and what he does\n  projects    A short index of selected work\n  contact     Email coordinates\n  clear       Wipe the terminal output\n\nProject commands:\n  ford        Ford Design System, shipped at scale\n  terminal    This site, pretending to be a useful machine\n  nameshame   Figma plugin that roasts lazy layer names\n  warped      25th anniversary Vans Warped Tour visuals\n\nSignal leaks:\n  roll d20    Let fate do some light consulting\n  coffee      Start the creative fuel service\n  idgie       Acknowledge the cat-shaped system event\n\nShortcuts:\n  work -> projects\n  email -> contact\n  cls -> clear\n\nTry: projects\n\n`,
  about: `\n\nuser.profile // aaron_may\n-------------------------\nRole:\n  Group Creative Director\n\nKnown aliases:\n  creative director, design systems person, dungeon master, artist, music nerd\n\nInstalled modules:\n  - Digital product and experience design\n  - Brand systems and creative direction\n  - Team leadership and mentorship\n  - Human-centered problem solving\n  - Making complicated things feel usable, useful, and maybe even fun\n\nCurrent build:\n  Nearly two decades leading digital design teams, shaping product vision,\n  building scalable systems, and helping brands turn messy problems into\n  clear, crafted experiences.\n\nActive quests:\n  - Keep the work curious\n  - Make the useful thing feel human\n  - Protect the idea without worshiping the process\n  - Leave the file cleaner than you found it\n\nSystem note:\n  Serious about the craft. Not interested in sounding like a LinkedIn smoothie.\n\nHuman-readable summary:\n  I help teams make meaningful digital work with clarity, personality, and a\n  healthy respect for the people who have to use the thing when we're done.\n\nTry: projects or contact\n\n`,
  contact: `\n\nEmail: aaronbmay@gmail.com\n\nTry: projects if you want a reason to send the email.\n\n`,
 projects: `\n\ninstalled_modules\n-----------------\nmodule: ford\n  type: global design system / deployed platform\n  status: shipped at scale\n  opens: Ford Design System, 100+ properties aligned\n\nmodule: terminal\n  type: personal interface layer\n  status: active / unstable but operational\n  opens: ABM Terminal, this static site as a living project\n\nmodule: nameshame\n  type: Figma plugin / file hygiene intervention\n  status: deployed experiment\n  opens: layer-name roasting and cleanup via AI-assisted spite\n\nmodule: warped\n  type: campaign visuals / analog-to-digital treatment\n  status: archived field work\n  opens: 25th anniversary Vans Warped Tour visuals\n\nType a module name to inspect it.\nTry: ford, terminal, nameshame, or warped\n\n`,
  clear: `__clear__`
};

const aliases = {
  cls: 'clear',
  email: 'contact',
  work: 'projects',
  portfolio: 'projects'
};

const knownCommands = Object.keys(commands).concat(['ford', 'ford design system', 'terminal', 'abm terminal', 'nameshame', 'warped', 'roll d20', 'idgie', 'coffee'], Object.keys(aliases));

function isMobileViewport() {
  return window.matchMedia('(max-width: 600px)').matches;
}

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

function rollD20() {
  const roll = Math.floor(Math.random() * 20) + 1;
  const previewRolls = Array.from({ length: 4 }, () => Math.floor(Math.random() * 20) + 1);
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let result;

  if (roll === 20) {
    result = 'NAT 20. Critical clarity. The deck approves, the client nods, the file is named properly.';
  } else if (roll === 1) {
    result = 'NAT 1. The concept tripped over a cable. Still art, technically.';
  } else if (roll >= 16) {
    result = 'Strong hit. The idea survives first contact with reality.';
  } else if (roll >= 10) {
    result = 'Mixed success. Usable, with one suspicious sticky note attached.';
  } else {
    result = 'Low roll. The muse has stepped out for snacks. Try again.';
  }

  const response = document.createElement('p');
  response.classList.add('response');
  output.appendChild(response);

  const finalOutput = `\n\nrolling d20: ${previewRolls.join(' -> ')} -> ${roll}\nresult: ${roll}\n${result}\n\n`;

  if (prefersReducedMotion) {
    response.textContent = finalOutput;
    addPromptLine();
    return;
  }

  response.textContent = '\n\nrolling d20...\n';

  const stages = [
    { delay: 220, text: `\n\nrolling d20: ${previewRolls[0]}\n` },
    { delay: 460, text: `\n\nrolling d20: ${previewRolls.slice(0, 2).join(' -> ')}\n` },
    { delay: 760, text: `\n\nrolling d20: ${previewRolls.slice(0, 3).join(' -> ')}\ncalibrating chaos engine...\n` },
    { delay: 1120, text: `\n\nrolling d20: ${previewRolls.join(' -> ')} -> ?\n` },
    { delay: 1500, text: finalOutput, done: true }
  ];

  stages.forEach((stage) => {
    setTimeout(() => {
      response.textContent = stage.text;
      if (stage.done) {
        addPromptLine();
      }
    }, stage.delay);
  });
}

function summonIdgie() {
  const messages = [
    'System interruption: soft paws on forbidden keys.',
    'Unauthorized loaf detected in the command buffer.',
    'Input confidence reduced by 12%. Charm increased by 400%.'
  ];
  const message = messages[Math.floor(Math.random() * messages.length)];

  appendText(`\n\n  ／l、\n（ °､ ｡ ７\n  l  ~ヽ\n  じしf_,)ノ\nidgie.signal detected\n${message}\n\nTry: coffee\n\n`);
}

function brewCoffee() {
  const statuses = [
    'status: creative fuel online',
    'status: ideas warming, judgment cooling',
    'status: acceptable chaos restored'
  ];
  const status = statuses[Math.floor(Math.random() * statuses.length)];

  appendText(`\n\n      )  (\n     (   ) )\n      ) ( (\n    _______)_\n .-'---------|\n( C|/\\/\\/\\/|\n '-./\\/\\/\\/|\n   '_________'\n    '-------'\ncoffee.service starting...\n${status}\n\nTry: about or roll d20\n\n`);
}

function getClosestCommand(cmd) {
  return knownCommands.find((knownCommand) => knownCommand.startsWith(cmd[0])) || 'help';
}

function handleCommand(cmd) {
  let lowerCmd = cmd.toLowerCase();

  if (!lowerCmd) {
    appendText(`\n\nSystem idle. Very dramatic pause. Try: help\n\n`);
    addPromptLine();
    return;
  }

  if (aliases[lowerCmd]) {
    lowerCmd = aliases[lowerCmd];
  }

  if (lowerCmd === 'clear') {
    output.innerHTML = '';
    addPromptLine();
    return;
  }

if (commands[lowerCmd]) {
  appendText(commands[lowerCmd]);
} else if (lowerCmd === 'ford' || lowerCmd === 'ford design system') {
  appendTemplate('project-ford');
  appendText(`\n\nTry: projects or contact\n\n`);
} else if (lowerCmd === 'nameshame') {
  appendTemplate('project-nameshame');
  appendText(`\n\nTry: projects or contact\n\n`);
} else if (lowerCmd === 'warped') {
  appendTemplate('project-warped');
  appendText(`\n\nTry: projects or contact\n\n`);
} else if (lowerCmd === 'terminal' || lowerCmd === 'abm terminal') {
  appendTemplate('project-abm-terminal');
  appendText(`\n\nTry: projects or contact\n\n`);
} else if (lowerCmd === 'roll d20') {
  rollD20();
  return;
} else if (lowerCmd === 'idgie') {
  summonIdgie();
} else if (lowerCmd === 'coffee') {
  brewCoffee();
} else {
  appendText(`\n\nCommand not found: ${cmd}\nSystem note: this terminal is moody, not psychic.\nTry: ${getClosestCommand(lowerCmd)} or help\n\n`);
}
  addPromptLine();
}

let inputSpan;

function addPromptLine(cmd = '') {
  const line = document.createElement('p');
  line.innerHTML = `<span style="color:#fff">visitor@ABMv01:</span><span style="color:#00ff00">~$</span> <span id="live-input"></span><span class="cursor">█</span>`;
  output.appendChild(line);
  inputSpan = line.querySelector("#live-input");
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

    if (isMobileViewport()) {
      input.blur();
    }
  }
});

input.addEventListener('focus', () => {
  document.body.classList.add('input-active');
});

input.addEventListener('blur', () => {
  document.body.classList.remove('input-active');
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
