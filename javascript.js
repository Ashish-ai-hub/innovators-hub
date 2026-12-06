const SQUAD_MEMBERS = [
  {
    id: "khaja",
    initials: "SK",
    name: "Sk. Khaja Babu",
    role: "Team Leader & System Architect",
    leader: true,
    summary: "Leads overall Work Connect architecture, sprint coordination, code reviews, and cross-module delivery.",
    phone: "+91 98480 11201",
    email: "khajababu.lead@innovatorshub.dev",
    vaultId: "IH-LEAD-001"
  },
  {
    id: "ashish",
    initials: "JA",
    name: "J. Ashish",
    role: "Frontend & UI Developer",
    leader: false,
    summary: "Main application screens, navigation flows, responsive layouts, and user interface polish.",
    phone: "+91 98480 11202",
    email: "ashish.ui@innovatorshub.dev",
    vaultId: "IH-DEV-002"
  },
  {
    id: "manikanta",
    initials: "PM",
    name: "P. Manikanta",
    role: "Worker Module Developer",
    leader: false,
    summary: "Worker registration, candidate profiles, skill tagging, and job application workflows.",
    phone: "+91 98480 11203",
    email: "manikanta.worker@innovatorshub.dev",
    vaultId: "IH-DEV-003"
  },
  {
    id: "priya",
    initials: "VP",
    name: "V. Priya",
    role: "Backend & Database Developer",
    leader: false,
    summary: "Authentication, login security, database schema, job records, and application management.",
    phone: "+91 98480 11204",
    email: "priya.backend@innovatorshub.dev",
    vaultId: "IH-DEV-004"
  },
  {
    id: "sania",
    initials: "SS",
    name: "Sk. Sania",
    role: "Employer Module Developer",
    leader: false,
    summary: "Employer registration, job posting pipelines, and applicant review dashboards.",
    phone: "+91 98480 11205",
    email: "sania.employer@innovatorshub.dev",
    vaultId: "IH-DEV-005"
  },
  {
    id: "keerthana",
    initials: "PK",
    name: "P. Keerthana",
    role: "Job Discovery & Integration Developer",
    leader: false,
    summary: "Job search engine, location filters, connecting frontend/backend modules, and deployment.",
    phone: "+91 98480 11206",
    email: "keerthana.deploy@innovatorshub.dev",
    vaultId: "IH-DEV-006"
  }
];

const STORAGE_KEYS = {
  PASS: "ih_squad_password_v1",
  UNLOCKED: "ih_vault_unlocked_v1",
  THEME: "ih_theme_v1",
  POSTS: "ih_discussion_posts_v1",
  TASKS: "ih_squad_tasks_v1"
};

const DEFAULT_POSTS = [
  {
    id: 1,
    author: "Sk. Khaja Babu",
    time: "Today • 09:30 AM",
    text: "Sprint milestone review at 6:00 PM. Please push latest Work Connect module commits before standup."
  },
  {
    id: 2,
    author: "J. Ashish",
    time: "Today • 10:15 AM",
    text: "Completed responsive navigation shell and mobile login screen transitions for Work Connect."
  },
  {
    id: 3,
    author: "V. Priya",
    time: "Today • 11:05 AM",
    text: "Auth endpoints and job record tables are live and ready for Worker & Employer module binding."
  }
];

const DEFAULT_TASKS = [
  { id: 101, owner: "J. Ashish", title: "Finalize Work Connect main dashboard & navigation", done: true },
  { id: 102, owner: "P. Manikanta", title: "Connect worker skill tags & job apply modal", done: false },
  { id: 103, owner: "V. Priya", title: "Verify login session tokens & job record queries", done: true },
  { id: 104, owner: "Sk. Sania", title: "Publish employer job posting & applicant status view", done: false },
  { id: 105, owner: "P. Keerthana", title: "Integrate location filters & staging deployment", done: false }
];

if (!localStorage.getItem(STORAGE_KEYS.PASS)) {
  localStorage.setItem(STORAGE_KEYS.PASS, "SPIDEY2026");
}

let isUnlocked = sessionStorage.getItem(STORAGE_KEYS.UNLOCKED) === "true";
let posts = JSON.parse(localStorage.getItem(STORAGE_KEYS.POSTS) || "null") || DEFAULT_POSTS;
let tasks = JSON.parse(localStorage.getItem(STORAGE_KEYS.TASKS) || "null") || DEFAULT_TASKS;

const waveOverlay = document.getElementById("colorWaveOverlay");
function triggerColorShift(targetTheme) {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const nextTheme = targetTheme || (currentTheme === "crimson" ? "ivory" : "crimson");
  waveOverlay.style.backgroundColor = nextTheme === "ivory" ? "#FFF0DC" : "#790B13";
  waveOverlay.classList.add("active");

  setTimeout(() => {
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem(STORAGE_KEYS.THEME, nextTheme);
  }, 360);

  setTimeout(() => {
    waveOverlay.classList.remove("active");
  }, 820);
}

const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME);
if (savedTheme) {
  document.documentElement.setAttribute("data-theme", savedTheme);
}

document.getElementById("themeToggleBtn").addEventListener("click", () => {
  triggerColorShift();
});

const squadGrid = document.getElementById("squadGrid");
function renderSquad() {
  document.getElementById("vaultStateStat").textContent = isUnlocked ? "UNLOCKED" : "LOCKED";
  document.getElementById("vaultBtnLabel").textContent = isUnlocked ? "Vault Unlocked" : "Unlock Squad Vault";

  squadGrid.innerHTML = SQUAD_MEMBERS.map((m) => `
    <article class="member-card ${m.leader ? "leader" : ""}">
      <div class="member-top">
        <div class="avatar">${m.initials}</div>
        <div>
          <div class="member-name">${m.name}</div>
          <span class="member-role-badge">${m.role}</span>
        </div>
      </div>
      <p class="member-desc">${m.summary}</p>
      <div class="vault-box">
        ${
          isUnlocked
            ? `<div class="vault-unlocked-list">
                <div><span>Phone</span><span>${m.phone}</span></div>
                <div><span>Email</span><span>${m.email}</span></div>
                <div><span>Squad ID</span><span>${m.vaultId}</span></div>
               </div>`
            : `<div class="vault-locked-msg">
                <span>Private Contact & Squad ID Locked</span>
                <span>🔒</span>
               </div>`
        }
      </div>
    </article>
  `).join("");
}

const vaultModal = document.getElementById("vaultModal");
const unlockFormWrap = document.getElementById("unlockFormWrap");
const manageVaultWrap = document.getElementById("manageVaultWrap");
const vaultPasswordInput = document.getElementById("vaultPasswordInput");
const vaultError = document.getElementById("vaultError");
const manageError = document.getElementById("manageError");

function openVaultModal() {
  vaultError.textContent = "";
  manageError.textContent = "";
  if (isUnlocked) {
    document.getElementById("modalTitle").textContent = "VAULT UNLOCKED";
    document.getElementById("modalDesc").textContent = "All 6 member contacts are visible. You can update the shared squad password or lock the vault.";
    unlockFormWrap.style.display = "none";
    manageVaultWrap.style.display = "block";
  } else {
    document.getElementById("modalTitle").textContent = "SQUAD VAULT ACCESS";
    document.getElementById("modalDesc").innerHTML = "Enter the shared Innovators Hub password (default: <strong>SPIDEY2026</strong>) to unlock private contact details.";
    unlockFormWrap.style.display = "block";
    manageVaultWrap.style.display = "none";
    vaultPasswordInput.value = "";
  }
  vaultModal.classList.add("open");
  setTimeout(() => {
    if (!isUnlocked) vaultPasswordInput.focus();
  }, 60);
}

function closeVaultModal() {
  vaultModal.classList.remove("open");
}

document.getElementById("vaultTriggerBtn").addEventListener("click", openVaultModal);
document.getElementById("inlineVaultBtn").addEventListener("click", openVaultModal);
document.getElementById("closeModalBtn").addEventListener("click", closeVaultModal);
document.getElementById("closeManageBtn").addEventListener("click", closeVaultModal);

function attemptUnlock() {
  const entered = vaultPasswordInput.value.trim();
  const actual = localStorage.getItem(STORAGE_KEYS.PASS);
  if (entered === actual) {
    isUnlocked = true;
    sessionStorage.setItem(STORAGE_KEYS.UNLOCKED, "true");
    closeVaultModal();
    triggerColorShift();
    renderSquad();
  } else {
    vaultError.textContent = "Incorrect squad password. Try SPIDEY2026 or your updated team key.";
  }
}

document.getElementById("confirmUnlockBtn").addEventListener("click", attemptUnlock);
vaultPasswordInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") attemptUnlock();
});

document.getElementById("lockVaultBtn").addEventListener("click", () => {
  isUnlocked = false;
  sessionStorage.removeItem(STORAGE_KEYS.UNLOCKED);
  closeVaultModal();
  renderSquad();
});

document.getElementById("updatePassBtn").addEventListener("click", () => {
  const nextPass = document.getElementById("newPasswordInput").value.trim();
  if (nextPass.length < 4) {
    manageError.textContent = "Password must be at least 4 characters.";
    return;
  }
  localStorage.setItem(STORAGE_KEYS.PASS, nextPass);
  document.getElementById("newPasswordInput").value = "";
  closeVaultModal();
});

function populateSelects() {
  const options = SQUAD_MEMBERS.map((m) => `<option value="${m.name}">${m.name}</option>`).join("");
  document.getElementById("postAuthorSelect").innerHTML = options;
  document.getElementById("taskOwnerSelect").innerHTML = options;
}

function renderPosts() {
  const feed = document.getElementById("discussionFeed");
  feed.innerHTML = posts.map((p) => `
    <div class="post-item">
      <div class="post-meta">
        <span class="post-author">${p.author}</span>
        <span>${p.time}</span>
      </div>
      <div>${p.text}</div>
    </div>
  `).join("");
}

document.getElementById("discussionForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const author = document.getElementById("postAuthorSelect").value;
  const input = document.getElementById("postMessageInput");
  const text = input.value.trim();
  if (!text) return;

  const now = new Date();
  const timeStr = "Today • " + now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  posts.unshift({ id: Date.now(), author, time: timeStr, text });
  localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
  input.value = "";
  renderPosts();
});

function renderTasks() {
  const list = document.getElementById("taskList");
  const completed = tasks.filter((t) => t.done).length;
  document.getElementById("taskCountStat").textContent = `${completed}/${tasks.length}`;

  list.innerHTML = tasks.map((t) => `
    <div class="task-item">
      <label class="task-left">
        <input type="checkbox" ${t.done ? "checked" : ""} onchange="toggleTask(${t.id})" />
        <span class="${t.done ? "task-done" : ""}">${t.title}</span>
      </label>
      <span class="task-owner">${t.owner}</span>
    </div>
  `).join("");
}

window.toggleTask = function (id) {
  tasks = tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
  localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
  renderTasks();
};

document.getElementById("taskForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const owner = document.getElementById("taskOwnerSelect").value;
  const input = document.getElementById("taskTitleInput");
  const title = input.value.trim();
  if (!title) return;

  tasks.unshift({ id: Date.now(), owner, title, done: false });
  localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
  input.value = "";
  renderTasks();
});

const canvas = document.getElementById("silkCanvas");
const ctx = canvas.getContext("2d");
let webs = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function shootPureSilkWeb(originX, originY) {
  const targets = [
    { x: Math.min(window.innerWidth - 30, originX + 340), y: Math.max(30, originY - 130) },
    { x: Math.min(window.innerWidth - 20, originX + 420), y: originY + 40 },
    { x: Math.max(30, originX - 260), y: Math.max(24, originY - 150) }
  ];
  const target = targets[Math.floor(Math.random() * targets.length)];
  webs.push({
    x1: originX,
    y1: originY,
    x2: target.x,
    y2: target.y,
    progress: 0,
    alpha: 1,
    phase: Math.random() * Math.PI * 2
  });
}

function animateWebs() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const isIvory = document.documentElement.getAttribute("data-theme") === "ivory";
  const strokeColor = isIvory ? "121, 11, 19" : "255, 240, 220";

  for (let i = webs.length - 1; i >= 0; i--) {
    const w = webs[i];
    if (w.progress < 1) {
      w.progress = Math.min(1, w.progress + 0.085);
    } else {
      w.alpha -= 0.022;
    }

    if (w.alpha <= 0) {
      webs.splice(i, 1);
      continue;
    }

    const curX = w.x1 + (w.x2 - w.x1) * w.progress;
    const curY = w.y1 + (w.y2 - w.y1) * w.progress;

    ctx.beginPath();
    ctx.moveTo(w.x1, w.y1);
    ctx.lineTo(curX, curY);
    ctx.strokeStyle = `rgba(${strokeColor}, ${w.alpha * 0.95})`;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    ctx.beginPath();
    const steps = 28;
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const px = w.x1 + (curX - w.x1) * t;
      const py = w.y1 + (curY - w.y1) * t;
      const wave = Math.sin(t * Math.PI * 6 + w.phase) * 5 * Math.sin(t * Math.PI);
      if (s === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py + wave);
    }
    ctx.strokeStyle = `rgba(${strokeColor}, ${w.alpha * 0.65})`;
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  requestAnimationFrame(animateWebs);
}
animateWebs();

document.getElementById("shootWebBtn").addEventListener("click", (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  shootPureSilkWeb(rect.left + rect.width / 2, rect.top + rect.height / 2);
});

populateSelects();
renderSquad();
renderPosts();
renderTasks();