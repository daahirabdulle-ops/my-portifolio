/* ================= Data ================= */
const DEFAULTS = {
    hero: {
        headline: "Crafting modern web experiences, from concept to production.",
        sub: "I'm a Software Engineering student and Full Stack Developer passionate about building modern, user-friendly digital experiences. From designing clean interfaces to developing scalable backend systems, I enjoy turning ideas into real world solutions with clean code and creative design."
    },
    about: {
        title: "Currently in semester 4 of my Software Engineering degree.",
        body: "I move across the whole stack. I design the screens, build the frontend and backend behind them, and lean on actual software engineering fundamentals (data structures, clean architecture, version control) to keep things maintainable. I'd rather build something solo and ship it than just talk about building it.",
        learning: "Data structures and algorithms, database design, and software architecture: the core of semester 4 right now."
    },
    modes: [
        {
            label: "01 · Full-Stack Developer", title: "Full-Stack Developer", color: "blue",
            text: "I build complete web apps solo: frontend, backend logic, data persistence, all of it, without needing a team to ship something usable.",
            stack: ["HTML/CSS/JS", "Backend logic", "Databases", "Git", "REST APIs"]
        },
        {
            label: "02 · Graphic Designer", title: "Graphic Designer", color: "violet",
            text: "Before I write a line of code, I think in layout, type, and color. Every interface I build starts as a design decision, not whatever the framework hands me by default.",
            stack: ["Layout & Type", "Color Systems", "Branding", "UI Design", "Figma"]
        },
        {
            label: "03 · Software Engineer", title: "Software Engineer", color: "amber",
            text: "Semester 4 has sharpened how I think about structure: data structures, algorithms, and writing software that still makes sense once it grows past a few hundred lines.",
            stack: ["Data Structures", "Algorithms", "OOP", "Software Architecture", "Problem Solving"]
        }
    ],
    contact: { blurb: "Open to internships, freelance work, and collaborations.", email: "daahir@example.com", github: "https://github.com/", linkedin: "https://linkedin.com/", whatsapp: "https://wa.me/", tiktok: "https://tiktok.com/", twitter: "https://x.com/", facebook: "https://facebook.com/" },
    projects: [
        { title: "MyDay Planner", desc: "A single-file productivity web app with a daily planner, task manager, focus timer, and weekly report. Built it around my own routine as a student.", tags: ["Full-Stack", "Vanilla JS", "localStorage"], file: "myday-planner.html", img: "" },
        { title: "FootballHub", desc: "A team management system with sidebar navigation, full team and player CRUD, and localStorage persistence, in a clean, light UI.", tags: ["Full-Stack", "Vanilla JS", "CRUD"], file: "footballhub.html", img: "" },
        { title: "This Portfolio", desc: "The site you're looking at right now. One file, with its own admin dashboard so I can edit everything without touching code.", tags: ["Full-Stack", "Design", "Admin Panel"], file: "portfolio.html", img: "" }
    ]
};

const STORE_KEY = "daahir_portfolio_data_v4";
const PW_KEY = "daahir_portfolio_pw_v1";
const DEFAULT_PW = "daahir8018";
const DEFAULT_NAME = "daahir";

function loadData() {
    try { const raw = localStorage.getItem(STORE_KEY); if (raw) return JSON.parse(raw); } catch (e) { }
    return JSON.parse(JSON.stringify(DEFAULTS));
}
let data = loadData();
function saveData() { localStorage.setItem(STORE_KEY, JSON.stringify(data)); }

const MODE_COLORS = {
    blue: { main: "var(--blue)", dim: "var(--blue-dim)" },
    violet: { main: "var(--violet)", dim: "var(--violet-dim)" },
    amber: { main: "var(--amber)", dim: "var(--amber-dim)" }
};
function escapeHtml(str) { const d = document.createElement('div'); d.textContent = str; return d.innerHTML; }

/* ================= Profile photo ================= */
function fillProfilePhotos() {
    document.querySelectorAll('.js-profile-photo').forEach(img => { img.src = 'profile.jpg'; });
}

/* ================= Public site is one scrolling page — anchors handle navigation natively ================= */

/* ================= Render (public site) ================= */
function renderStatic() {
    document.getElementById('heroHeadline').textContent = data.hero.headline;
    document.getElementById('heroSub').textContent = data.hero.sub;
    document.getElementById('aboutTitle').textContent = data.about.title;
    document.getElementById('aboutBody').textContent = data.about.body;
    document.getElementById('learningText').textContent = data.about.learning;
    document.getElementById('contactBlurb').textContent = data.contact.blurb;
    document.getElementById('linkEmail').href = "mailto:" + data.contact.email;
    document.getElementById('linkGithub').href = data.contact.github;
    document.getElementById('linkLinkedin').href = data.contact.linkedin;
    document.getElementById('linkWhatsapp').href = data.contact.whatsapp;
    document.getElementById('linkTiktok').href = data.contact.tiktok;
    document.getElementById('linkTwitter').href = data.contact.twitter;
    document.getElementById('linkFacebook').href = data.contact.facebook;
    document.getElementById('year').textContent = new Date().getFullYear();
}
// keep the custom headline (with gradient span) if the user only edited via admin as plain text
function applyHeroHeadline(text) {
    document.getElementById('heroHeadline').textContent = text;
}

/* ================= Hero headline: letter-by-letter typewriter ================= */
function typeHeadline() {
    const el = document.getElementById('heroHeadline');
    if (!el) return;
    const text = data.hero.headline;
    el.textContent = "";
    const cursor = document.createElement('span');
    cursor.className = 'brand-cursor';
    cursor.style.height = '0.85em';
    el.appendChild(cursor);
    let i = 0;
    const timer = setInterval(() => {
        cursor.insertAdjacentText('beforebegin', text[i]);
        i++;
        if (i >= text.length) {
            clearInterval(timer);
            setTimeout(() => cursor.remove(), 700);
        }
    }, 35);
}

let currentMode = 0;
function renderModeButtons() {
    const container = document.getElementById('modesContainer');
    if (!container) return;
    container.innerHTML = "";
    data.modes.forEach((m, idx) => {
        const btn = document.createElement('button');
        btn.className = 'mode-btn' + (idx === currentMode ? ' active' : '');
        btn.textContent = m.label;
        btn.addEventListener('click', () => renderMode(idx));
        container.appendChild(btn);
    });
}
function renderMode(i) {
    currentMode = i;
    const m = data.modes[i];
    const c = MODE_COLORS[m.color] || MODE_COLORS.blue;
    const panel = document.getElementById('modePanel');
    panel.style.setProperty('--mode', c.main);
    panel.style.setProperty('--mode-dim', c.dim);
    document.getElementById('modeTitle').textContent = m.title;
    document.getElementById('modeText').textContent = m.text;
    const stackEl = document.getElementById('modeStack');
    stackEl.innerHTML = "";
    m.stack.forEach(s => { const span = document.createElement('span'); span.className = 'chip'; span.textContent = s; stackEl.appendChild(span); });
    renderModeButtons();
}

function renderProjects() {
    const grid = document.getElementById('projectsGrid');
    grid.innerHTML = "";
    data.projects.forEach((p, idx) => {
        const card = document.createElement('div');
        card.className = 'proj-card';
        card.setAttribute('data-aos', 'fade-up');
        card.setAttribute('data-aos-delay', String((idx % 3) * 100));
        const imgHtml = p.img ? `<img class="proj-image" src="${escapeHtml(p.img)}" alt="${escapeHtml(p.title)}">` : '';
        card.innerHTML = `
      ${imgHtml}
      <div class="proj-card-body">
        <div class="proj-file">${escapeHtml(p.file || (p.title.toLowerCase().replace(/\s+/g, '-') + '.html'))}</div>
        <h4>${escapeHtml(p.title)}</h4>
        <p>${escapeHtml(p.desc)}</p>
        <div class="proj-tags">${p.tags.map(t => `<span>${escapeHtml(t)}</span>`).join('')}</div>
      </div>
    `;
        grid.appendChild(card);
    });
    if (window.AOS) AOS.refresh();
}

/* ================= Terminal boot ================= */
const bootLines = [
    { type: 'cmd', text: 'whoami' },
    { type: 'out', text: 'daahir — software engineering student, semester 4' },
    { type: 'cmd', text: 'cat roles.txt' },
    { type: 'out', text: 'full-stack developer / graphic designer / software engineer' },
    { type: 'cmd', text: './launch_portfolio.sh' },
    { type: 'out', text: 'build complete.' }
];
function typeTerminal() {
    const el = document.getElementById('termBody');
    el.innerHTML = "";
    let i = 0;
    function nextLine() {
        if (i >= bootLines.length) {
            const c = document.createElement('span'); c.className = 'cursor'; el.appendChild(c);
            return;
        }
        const line = bootLines[i];
        const div = document.createElement('div'); div.className = 'term-line'; el.appendChild(div);
        if (line.type === 'cmd') {
            let txt = "$ "; let j = 0;
            const prompt = document.createElement('span'); prompt.className = 'prompt'; div.appendChild(prompt);
            const typer = setInterval(() => {
                txt += line.text[j] || ""; prompt.textContent = txt; j++;
                if (j > line.text.length) { clearInterval(typer); i++; setTimeout(nextLine, 200); }
            }, 26);
        } else {
            div.innerHTML = `<span class="out">${escapeHtml(line.text)}</span>`;
            i++; setTimeout(nextLine, 240);
        }
    }
    nextLine();
}

/* ================= Header brand: letter-by-letter typewriter ================= */
function typeBrandName() {
    const el = document.getElementById('brandName');
    if (!el) return;
    const text = "Daahir";
    el.textContent = "";
    const cursor = document.createElement('span');
    cursor.className = 'brand-cursor';
    el.parentElement.appendChild(cursor);
    let i = 0;
    const timer = setInterval(() => {
        el.textContent += text[i];
        i++;
        if (i >= text.length) {
            clearInterval(timer);
            setTimeout(() => cursor.remove(), 800);
        }
    }, 110);
}

/* ================= Admin: login / dashboard toggle ================= */
function toggleModal(id, show) { document.getElementById(id).classList.toggle('show', show); }

function openLoginModal() {
    toggleModal('loginOverlay', true);
    document.getElementById('nameInput').value = "";
    document.getElementById('pwInput').value = "";
    document.getElementById('pwInput').type = "password";
    document.getElementById('pwToggle').textContent = "👁";
    document.getElementById('pwError').style.display = 'none';
    setTimeout(() => document.getElementById('nameInput').focus(), 50);
}
document.getElementById('lockIcon').addEventListener('click', openLoginModal);
document.getElementById('mobileAdminBtn').addEventListener('click', () => {
    closeMobileMenu();
    openLoginModal();
});
document.getElementById('cancelLogin').addEventListener('click', () => toggleModal('loginOverlay', false));
document.getElementById('pwToggle').addEventListener('click', () => {
    const pw = document.getElementById('pwInput');
    const btn = document.getElementById('pwToggle');
    const isHidden = pw.type === 'password';
    pw.type = isHidden ? 'text' : 'password';
    btn.textContent = isHidden ? '🙈' : '👁';
});

/* ================= Mobile hamburger menu ================= */
const hamburgerBtn = document.getElementById('hamburgerBtn');
const navTabsEl = document.getElementById('navTabs');
function closeMobileMenu() {
    hamburgerBtn.classList.remove('open');
    navTabsEl.classList.remove('open');
}
hamburgerBtn.addEventListener('click', () => {
    hamburgerBtn.classList.toggle('open');
    navTabsEl.classList.toggle('open');
});
document.querySelectorAll('#navTabs .nav-tab:not(.nav-tab-admin)').forEach(tab => {
    tab.addEventListener('click', closeMobileMenu);
});

function checkPassword() {
    const storedPw = localStorage.getItem(PW_KEY) || DEFAULT_PW;
    const nameVal = document.getElementById('nameInput').value.trim().toLowerCase();
    const pwVal = document.getElementById('pwInput').value;
    if (nameVal === DEFAULT_NAME && pwVal === storedPw) {
        toggleModal('loginOverlay', false);
        enterAdmin();
    } else {
        document.getElementById('pwError').style.display = 'block';
    }
}
document.getElementById('submitLogin').addEventListener('click', checkPassword);
document.getElementById('pwInput').addEventListener('keydown', e => { if (e.key === 'Enter') checkPassword(); });
document.getElementById('nameInput').addEventListener('keydown', e => { if (e.key === 'Enter') checkPassword(); });

function enterAdmin() {
    // Hide the public nav and every public page — only the admin dashboard is visible.
    closeMobileMenu();
    document.getElementById('publicNav').style.display = 'none';
    document.querySelectorAll('.page').forEach(el => el.classList.add('hidden'));
    document.getElementById('page-admin').classList.add('show');
    fillProfilePhotos();
    fillAdminFields();
    renderAdminSkills();
    renderAdminProjects();
}
document.getElementById('logoutBtn').addEventListener('click', () => {
    document.getElementById('page-admin').classList.remove('show');
    document.getElementById('publicNav').style.display = '';
    document.querySelectorAll('.page').forEach(el => el.classList.remove('hidden'));
    window.scrollTo(0, 0);
    if (window.AOS) AOS.refresh();
});

/* ================= Admin: sidebar file switching ================= */
document.querySelectorAll('.admin-file').forEach(f => {
    f.addEventListener('click', () => {
        document.querySelectorAll('.admin-file').forEach(x => x.classList.remove('active'));
        f.classList.add('active');
        document.querySelectorAll('.admin-panel').forEach(p => p.classList.toggle('active', p.dataset.panel === f.dataset.file));
    });
});

/* ================= Admin: fields ================= */
function fillAdminFields() {
    document.getElementById('edit-heroHeadline').textContent = data.hero.headline;
    document.getElementById('edit-heroSub').textContent = data.hero.sub;
    document.getElementById('edit-aboutTitle').textContent = data.about.title;
    document.getElementById('edit-aboutBody').textContent = data.about.body;
    document.getElementById('edit-learningText').textContent = data.about.learning;
    document.getElementById('edit-contactBlurb').textContent = data.contact.blurb;
    document.getElementById('edit-contactEmail').textContent = data.contact.email;
    document.getElementById('edit-contactGithub').textContent = data.contact.github;
    document.getElementById('edit-contactLinkedin').textContent = data.contact.linkedin;
    document.getElementById('edit-contactWhatsapp').textContent = data.contact.whatsapp;
    document.getElementById('edit-contactTiktok').textContent = data.contact.tiktok;
    document.getElementById('edit-contactTwitter').textContent = data.contact.twitter;
    document.getElementById('edit-contactFacebook').textContent = data.contact.facebook;
}

function flash(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = "<b>●</b> saved";
    clearTimeout(el._t);
    el._t = setTimeout(() => { el.innerHTML = ""; }, 1400);
}

function bindAdminField(elId, setFn, flagId, alsoRenderStatic) {
    const el = document.getElementById(elId);
    el.addEventListener('blur', () => {
        setFn(el.textContent.trim());
        saveData();
        if (alsoRenderStatic) renderStatic();
        flash(flagId);
    });
}
bindAdminField('edit-heroHeadline', v => data.hero.headline = v, 'flag-home', true);
bindAdminField('edit-heroSub', v => data.hero.sub = v, 'flag-home', true);
bindAdminField('edit-aboutTitle', v => data.about.title = v, 'flag-about', true);
bindAdminField('edit-aboutBody', v => data.about.body = v, 'flag-about', true);
bindAdminField('edit-learningText', v => data.about.learning = v, 'flag-about', true);
bindAdminField('edit-contactBlurb', v => data.contact.blurb = v, 'flag-contact', true);
bindAdminField('edit-contactEmail', v => data.contact.email = v, 'flag-contact', true);
bindAdminField('edit-contactGithub', v => data.contact.github = v, 'flag-contact', true);
bindAdminField('edit-contactLinkedin', v => data.contact.linkedin = v, 'flag-contact', true);
bindAdminField('edit-contactWhatsapp', v => data.contact.whatsapp = v, 'flag-contact', true);
bindAdminField('edit-contactTiktok', v => data.contact.tiktok = v, 'flag-contact', true);
bindAdminField('edit-contactTwitter', v => data.contact.twitter = v, 'flag-contact', true);
bindAdminField('edit-contactFacebook', v => data.contact.facebook = v, 'flag-contact', true);

/* ================= Admin: skills grid ================= */
function renderAdminSkills() {
    const list = document.getElementById('adminSkillsList');
    if (!list) return;
    list.innerHTML = "";
    data.modes.forEach((m, idx) => {
        const card = document.createElement('div');
        card.className = 'admin-proj-row';
        card.innerHTML = `
      <span class="field-label">Title</span>
      <div class="field-box" contenteditable="true" data-skill-field="title" data-idx="${idx}">${escapeHtml(m.title)}</div>
      <span class="field-label">Description</span>
      <div class="field-box" contenteditable="true" data-skill-field="text" data-idx="${idx}">${escapeHtml(m.text)}</div>
      <span class="field-label">Tags (comma separated)</span>
      <div class="field-box" contenteditable="true" data-skill-field="stack" data-idx="${idx}">${escapeHtml(m.stack.join(', '))}</div>
      <div class="admin-proj-del" data-skill-idx="${idx}">remove skill</div>
    `;
        list.appendChild(card);
    });

    list.querySelectorAll('[data-skill-field]').forEach(el => {
        el.addEventListener('blur', () => {
            const idx = parseInt(el.dataset.idx);
            const field = el.dataset.skillField;
            const val = el.textContent.trim();
            if (field === 'stack') {
                data.modes[idx].stack = val.split(',').map(t => t.trim()).filter(Boolean);
            } else if (field === 'title') {
                data.modes[idx].title = val;
                data.modes[idx].label = String(idx + 1).padStart(2, '0') + ' · ' + val;
            } else {
                data.modes[idx].text = val;
            }
            saveData();
            if (currentMode === idx) renderMode(idx); else renderModeButtons();
        });
    });

    list.querySelectorAll('[data-skill-idx]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const idx = parseInt(e.currentTarget.dataset.skillIdx);
            if (data.modes.length <= 1) return;
            data.modes.splice(idx, 1);
            if (currentMode >= data.modes.length) currentMode = data.modes.length - 1;
            saveData();
            renderAdminSkills();
            renderMode(currentMode);
        });
    });
}

const openAddSkillBtn = document.getElementById('openAddSkill');
if (openAddSkillBtn) {
    openAddSkillBtn.addEventListener('click', () => toggleModal('addSkillOverlay', true));
}
const cancelAddSkillBtn = document.getElementById('cancelAddSkill');
if (cancelAddSkillBtn) {
    cancelAddSkillBtn.addEventListener('click', () => toggleModal('addSkillOverlay', false));
}
const submitAddSkillBtn = document.getElementById('submitAddSkill');
if (submitAddSkillBtn) {
    submitAddSkillBtn.addEventListener('click', () => {
        const title = document.getElementById('nsTitle').value.trim();
        const text = document.getElementById('nsText').value.trim();
        const tags = document.getElementById('nsTags').value.split(',').map(t => t.trim()).filter(Boolean);
        if (!title) return;
        const colors = ['blue', 'violet', 'amber'];
        const idx = data.modes.length;
        data.modes.push({
            label: String(idx + 1).padStart(2, '0') + ' · ' + title,
            title, color: colors[idx % 3],
            text: text || "No description yet.",
            stack: tags.length ? tags : ["New Skill"]
        });
        saveData();
        renderAdminSkills();
        renderMode(idx);
        toggleModal('addSkillOverlay', false);
        document.getElementById('nsTitle').value = "";
        document.getElementById('nsText').value = "";
        document.getElementById('nsTags').value = "";
    });
}

/* ================= Admin: projects ================= */
function renderAdminProjects() {
    const list = document.getElementById('adminProjList');
    list.innerHTML = "";
    data.projects.forEach((p, idx) => {
        const row = document.createElement('div');
        row.className = 'admin-proj-row';
        const thumbSrc = p.img || "";
        row.innerHTML = `
      <div class="admin-proj-top">
        <img class="admin-proj-thumb" src="${thumbSrc}" style="${thumbSrc ? '' : 'display:none;'}">
        <div class="admin-proj-fields">
          <span class="field-label">Title</span>
          <div class="field-box" contenteditable="true" data-field="title" data-idx="${idx}">${escapeHtml(p.title)}</div>
          <span class="field-label">Description</span>
          <div class="field-box" contenteditable="true" data-field="desc" data-idx="${idx}">${escapeHtml(p.desc)}</div>
          <span class="field-label">Tags (comma separated)</span>
          <div class="field-box" contenteditable="true" data-field="tags" data-idx="${idx}">${escapeHtml(p.tags.join(', '))}</div>
        </div>
      </div>
      <span class="field-label">Replace image</span>
      <input type="file" accept="image/*" class="admin-proj-imgfile" data-idx="${idx}" style="margin-bottom:12px;">
      <div class="admin-proj-del" data-idx="${idx}">remove project</div>
    `;
        list.appendChild(row);
    });

    list.querySelectorAll('.admin-proj-del').forEach(btn => {
        btn.addEventListener('click', e => {
            data.projects.splice(parseInt(e.currentTarget.dataset.idx), 1);
            saveData(); renderAdminProjects(); renderProjects();
        });
    });

    list.querySelectorAll('[data-field]').forEach(el => {
        el.addEventListener('blur', () => {
            const idx = parseInt(el.dataset.idx);
            const field = el.dataset.field;
            const val = el.textContent.trim();
            if (field === 'tags') {
                data.projects[idx].tags = val.split(',').map(t => t.trim()).filter(Boolean);
            } else {
                data.projects[idx][field] = val;
            }
            saveData(); renderProjects();
        });
    });

    list.querySelectorAll('.admin-proj-imgfile').forEach(input => {
        input.addEventListener('change', (e) => {
            const idx = parseInt(e.target.dataset.idx);
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => {
                data.projects[idx].img = reader.result;
                saveData(); renderAdminProjects(); renderProjects();
            };
            reader.readAsDataURL(file);
        });
    });
}

document.getElementById('openAddProj').addEventListener('click', () => toggleModal('addProjOverlay', true));
document.getElementById('cancelAddProj').addEventListener('click', () => toggleModal('addProjOverlay', false));

let npImgData = "";
document.getElementById('npImgFile').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
        npImgData = reader.result;
        const preview = document.getElementById('npImgPreview');
        preview.src = npImgData;
        preview.style.display = 'block';
    };
    reader.readAsDataURL(file);
});

document.getElementById('submitAddProj').addEventListener('click', () => {
    const title = document.getElementById('npTitle').value.trim();
    const desc = document.getElementById('npDesc').value.trim();
    const tags = document.getElementById('npTags').value.split(',').map(t => t.trim()).filter(Boolean);
    if (!title) return;
    data.projects.push({ title, desc: desc || "No description yet.", tags: tags.length ? tags : ["Project"], file: title.toLowerCase().replace(/\s+/g, '-') + '.html', img: npImgData });
    saveData(); renderProjects(); renderAdminProjects();
    toggleModal('addProjOverlay', false);
    document.getElementById('npTitle').value = ""; document.getElementById('npDesc').value = ""; document.getElementById('npTags').value = "";
    document.getElementById('npImgFile').value = ""; document.getElementById('npImgPreview').style.display = 'none';
    npImgData = "";
});

/* ================= Init ================= */
fillProfilePhotos();
renderStatic();
renderMode(0);
renderProjects();
typeTerminal();
typeBrandName();
typeHeadline();

/* ================= Theme toggle (dark / light) — defaults to light ================= */
const THEME_KEY = "daahir_portfolio_theme";
function applyTheme(theme) {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    const btn = document.getElementById('themeToggle');
    if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
}
const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
applyTheme(savedTheme);

const themeToggleBtn = document.getElementById('themeToggle');
if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        const isDark = document.documentElement.classList.contains('dark');
        const next = isDark ? 'light' : 'dark';
        applyTheme(next);
        localStorage.setItem(THEME_KEY, next);
        if (window.AOS) AOS.refresh();
    });
}