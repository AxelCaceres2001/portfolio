// Renderiza el portafolio a partir de data.js y los textos de i18n.
// Para agregar contenido, editá assets/js/data.js.
import es from './i18n/es.js';
import en from './i18n/en.js';
import { SECTIONS, ICONS } from './data.js';

const I18N = { es, en };
const LANG_KEY = 'lang';

let lang = 'es';
try {
    const saved = localStorage.getItem(LANG_KEY);
    lang = (saved === 'en' || saved === 'es')
        ? saved
        : (((navigator.language || 'es').slice(0, 2) === 'en') ? 'en' : 'es');
} catch (e) { }

let ui = I18N[lang];

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FALLBACK_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/></svg>';
const REPO_ICON = '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';
const LIVE_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 13v6a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h6"/></svg>';

function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

// Devuelve el texto en el idioma actual. Acepta strings u objetos { es, en }.
function t(value) {
    if (typeof value === 'string') return value;
    if (!value) return '';
    return value[lang] ?? value.es ?? '';
}

function fmt(template, vars) {
    return template.replace(/\{(\w+)\}/g, function (_, key) {
        return vars[key] ?? '';
    });
}

function icon(name) {
    const value = ICONS[name] || FALLBACK_ICON;
    const span = el('span', 'ico');
    span.setAttribute('aria-hidden', 'true');
    if (value.trim().charAt(0) === '<') {
        span.innerHTML = value;
    } else {
        const img = new Image();
        img.src = value;
        img.alt = '';
        span.appendChild(img);
    }
    return span;
}

function chip(label, iconName) {
    const node = el('span', 'chip', label);
    if (iconName) node.prepend(icon(iconName));
    return node;
}

function svgLink(href, ariaLabel, title, svg) {
    const link = document.createElement('a');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', ariaLabel);
    link.title = title;
    link.innerHTML = svg;
    return link;
}

function youtubeId(url) {
    if (!url) return '';
    const match = String(url).match(
        /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
    );
    return match ? match[1] : '';
}

function renderMedia(container, item, title) {
    const images = Array.isArray(item.images)
        ? item.images.filter(Boolean)
        : (item && item.media ? [item.media] : []);
    const video = item && item.video ? String(item.video) : '';
    const yt = youtubeId(video);
    const slides = [];

    images.forEach(function (src, index) {
        const slide = el('div', 'slide');
        if (index === 0) slide.classList.add('active');
        const img = new Image();
        img.src = src;
        img.alt = title;
        img.loading = 'lazy';
        slide.appendChild(img);
        slides.push(slide);
    });

    if (yt) {
        const slide = el('div', 'slide slide-video');
        if (slides.length === 0) slide.classList.add('active');
        const iframe = document.createElement('iframe');
        iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(yt);
        iframe.title = title + ' - ' + ui.media.video;
        iframe.loading = 'lazy';
        iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
        iframe.setAttribute('allowfullscreen', '');
        slide.appendChild(iframe);
        slides.push(slide);
    }

    if (!slides.length) return;

    const viewport = el('div', 'media-viewport');
    slides.forEach(function (slide) { viewport.appendChild(slide); });
    container.appendChild(viewport);

    if (slides.length === 1) return;

    let current = 0;

    function goTo(next) {
        slides[current].classList.remove('active');
        dots[current].classList.remove('active');
        dots[current].setAttribute('aria-pressed', 'false');
        current = (next + slides.length) % slides.length;
        slides[current].classList.add('active');
        dots[current].classList.add('active');
        dots[current].setAttribute('aria-pressed', 'true');
    }

    const prev = el('button', 'media-nav prev');
    prev.type = 'button';
    prev.setAttribute('aria-label', ui.media.prev);
    prev.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>';
    prev.addEventListener('click', function () { goTo(current - 1); });

    const next = el('button', 'media-nav next');
    next.type = 'button';
    next.setAttribute('aria-label', ui.media.next);
    next.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
    next.addEventListener('click', function () { goTo(current + 1); });

    const dotsWrap = el('div', 'media-dots');
    const dots = slides.map(function (_, index) {
        const dot = el('button', 'media-dot' + (index === 0 ? ' active' : ''));
        dot.type = 'button';
        dot.setAttribute('aria-label', fmt(ui.media.slide, { n: index + 1 }));
        dot.setAttribute('aria-pressed', String(index === 0));
        dot.addEventListener('click', function () { goTo(index); });
        dotsWrap.appendChild(dot);
        return dot;
    });

    container.appendChild(prev);
    container.appendChild(next);
    container.appendChild(dotsWrap);
}

function renderNav() {
    const nav = document.querySelector('nav');
    if (!nav) return;

    nav.textContent = '';
    nav.setAttribute('aria-label', ui.nav.label);

    SECTIONS.forEach(function (section) {
        const link = document.createElement('a');
        link.href = '#' + section.id;
        link.appendChild(el('span', 'm', 'GET'));
        link.appendChild(document.createTextNode(' ' + t(section.path)));
        link.addEventListener('click', function (event) {
            const target = document.querySelector(link.getAttribute('href'));
            if (!target) return;
            event.preventDefault();
            try { history.replaceState(null, '', link.getAttribute('href')); } catch (err) { }
            if (target._open && target.querySelector('.body').hidden) {
                target._goto = true;
                target._open();
            } else {
                target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
            }
        });
        nav.appendChild(link);
    });

    const group = el('span', 'lang');
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', ui.nav.langLabel);

    ['es', 'en'].forEach(function (code) {
        const button = el('button', '', code.toUpperCase());
        button.type = 'button';
        button.dataset.l = code;
        button.setAttribute('aria-pressed', String(code === lang));
        button.addEventListener('click', function () {
            if (lang === code) return;
            lang = code;
            ui = I18N[lang];
            try { localStorage.setItem(LANG_KEY, lang); } catch (err) { }
            applyLang();
        });
        group.appendChild(button);
    });

    nav.appendChild(group);
}

function renderHero() {
    document.title = ui.meta.title;

    const name = document.querySelector('.hero h1');
    if (name) name.textContent = ui.hero.name;

    const role = document.querySelector('.hero .role');
    if (role) role.textContent = ui.hero.role;

    const avatar = document.querySelector('.avatar');
    if (avatar) {
        avatar.setAttribute('aria-label', ui.hero.photo);
        if (!avatar.querySelector('img')) avatar.textContent = ui.hero.initials;
    }

    const request = document.querySelector('.resp .req');
    if (request) request.textContent = ui.hero.request;

    document.querySelectorAll('[data-social]').forEach(function (link) {
        const label = ui.hero[link.dataset.social];
        if (!label) return;
        link.setAttribute('aria-label', label);
        link.setAttribute('title', label);
    });

    const json = document.getElementById('perfil');
    if (json) json.setAttribute('aria-label', ui.hero.profileLabel);
}

function extraTraining(extra) {
    const block = el('div', 'division extra');
    block.appendChild(el('h3', '', t(extra.title)));

    const list = plainList('box rows courses');
    extra.items.forEach(function (course) {
        const row = el('li', 'course');
        row.appendChild(el('span', 'course-name', t(course.title)));
        // El espacio separa ambos textos para los lectores de pantalla.
        row.appendChild(document.createTextNode(' '));
        row.appendChild(el('span', 'course-org', t(course.org)));
        list.appendChild(row);
    });
    block.appendChild(list);

    return block;
}

function renderTimeline(items, extra) {
    const fragment = document.createDocumentFragment();

    items.forEach(function (item) {
        const article = el('article', 'box job');
        article.appendChild(el('div', 'when', t(item.when)));

        const body = document.createElement('div');
        body.appendChild(el('h3', '', t(item.title)));
        if (item.org) body.appendChild(el('p', 'org', t(item.org)));

        if (item.bullets && item.bullets.length) {
            const list = el('ul');
            item.bullets.forEach(function (bullet) {
                list.appendChild(el('li', '', t(bullet)));
            });
            body.appendChild(list);
        }

        article.appendChild(body);
        fragment.appendChild(article);
    });

    if (extra) fragment.appendChild(extraTraining(extra));

    return fragment;
}

function renderProjects(items) {
    const wrap = el('div', 'projects');

    items.forEach(function (item) {
        const article = el('article', 'box proj');
        const media = el('div', item.contain ? 'media contain' : 'media');
        renderMedia(media, item, t(item.title));
        article.appendChild(media);

        article.appendChild(el('h3', '', t(item.title)));
        article.appendChild(el('p', '', t(item.description)));

        if (item.chips && item.chips.length) {
            const chips = el('div', 'chips');
            item.chips.forEach(function (chipItem) {
                chips.appendChild(chip(t(chipItem.label), chipItem.icon));
            });
            article.appendChild(chips);
        }

        const links = el('div', 'links');
        if (item.repo) {
            links.appendChild(svgLink(
                item.repo,
                fmt(ui.links.repositoryLabel, { title: t(item.title) }),
                ui.links.repository,
                REPO_ICON
            ));
        }
        if (item.live) {
            links.appendChild(svgLink(
                item.live,
                fmt(ui.links.liveLabel, { title: t(item.title) }),
                ui.links.live,
                LIVE_ICON
            ));
        }
        if (links.childElementCount) article.appendChild(links);

        wrap.appendChild(article);
    });

    return wrap;
}

// Lista sin viñetas. El role explícito evita que Safari/VoiceOver
// deje de anunciarla como lista por el `list-style: none`.
function plainList(className) {
    const list = el('ul', className);
    list.setAttribute('role', 'list');
    return list;
}

function knowledgeChips(items) {
    const list = plainList('chips');
    items.forEach(function (item) {
        list.appendChild(el('li', 'chip', t(item.label)));
    });
    return list;
}

function specialtyCard(item) {
    const box = el('div', 'box specialty');

    const head = el('div', 'specialty-head');
    head.appendChild(icon(item.icon));
    head.appendChild(el('h4', '', t(item.title)));

    const badge = el('span', 'badge');
    const star = el('span', 'star', '★');
    star.setAttribute('aria-hidden', 'true');
    badge.appendChild(star);
    badge.appendChild(el('span', '', ui.knowledge.main));
    head.appendChild(badge);

    box.appendChild(head);
    box.appendChild(knowledgeChips(item.items));
    return box;
}

function knowledgeRows(groups) {
    const box = el('div', 'box rows');

    groups.forEach(function (group) {
        const row = el('div', 'row');
        row.appendChild(el('h4', '', t(group.title)));
        if (group.items && group.items.length) {
            row.appendChild(knowledgeChips(group.items));
        }
        box.appendChild(row);
    });

    return box;
}

function renderKnowledge(section) {
    const wrap = el('div', 'knowledge');

    [
        ['specialty', specialtyCard],
        ['others', knowledgeRows],
        ['tools', knowledgeRows]
    ].forEach(function (entry) {
        const block = el('div', 'division');
        block.appendChild(el('h3', '', ui.knowledge[entry[0]]));
        block.appendChild(entry[1](section[entry[0]]));
        wrap.appendChild(block);
    });

    return wrap;
}

function renderContent(section) {
    switch (section.type) {
        case 'timeline':
            return renderTimeline(section.items, section.extra);
        case 'projects':
            return renderProjects(section.items);
        case 'knowledge':
            return renderKnowledge(section);
        default:
            return document.createDocumentFragment();
    }
}

function setupActions(section, heading, body, initiallyOpen) {
    const run = el('span', 'run');
    const status = el('span', 'st');
    status.setAttribute('role', 'status');
    const spinner = el('span', 'spin');
    spinner.setAttribute('aria-hidden', 'true');
    const button = el('button', 'exec');
    button.type = 'button';
    button.setAttribute('aria-controls', body.id);
    // Todos los botones dicen "Ejecutar": el título aclara a qué sección pertenece.
    button.setAttribute('aria-describedby', section.id + '-title');

    run.appendChild(spinner);
    run.appendChild(status);
    run.appendChild(button);
    heading.appendChild(run);

    let busy = false;
    let open = !!initiallyOpen;

    function sync() {
        body.hidden = !open;
        status.textContent = open ? '200 OK' : '';
        button.textContent = open ? ui.actions.clear : ui.actions.execute;
        button.setAttribute('aria-expanded', String(open));
    }

    sync();

    function setOpen(next) {
        if (busy || next === open) return;

        if (!next) {
            if (reduce) {
                open = false;
                sync();
                return;
            }
            busy = true;
            body.classList.add('closing');
            setTimeout(function () {
                open = false;
                body.classList.remove('closing');
                busy = false;
                sync();
            }, 160);
            return;
        }

        busy = true;
        button.disabled = true;
        button.textContent = ui.actions.running;
        run.classList.add('loading');

        setTimeout(function () {
            run.classList.remove('loading');
            open = true;
            button.disabled = false;
            busy = false;
            sync();

            if (section._goto) {
                section._goto = false;
                section.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
            }
        }, reduce ? 0 : 220);
    }

    button.addEventListener('click', function () { setOpen(!open); });
    section._open = function () { setOpen(true); };
}

function renderSection(section, isOpen) {
    const node = document.createElement('section');
    node.id = section.id;

    const heading = el('h2');
    heading.appendChild(el('span', 'verb', 'GET'));
    const title = el('span', '', t(section.title));
    title.id = section.id + '-title';
    heading.appendChild(title);
    heading.appendChild(el('span', 'path', t(section.path)));

    const body = el('div', 'body');
    body.id = section.id + '-res';
    body.hidden = !isOpen;
    body.appendChild(renderContent(section));

    node.appendChild(heading);
    node.appendChild(body);
    setupActions(node, heading, body, isOpen);

    return node;
}

function prim(value) {
    return typeof value === 'string'
        ? el('span', 's', '"' + value + '"')
        : el('span', 'n', String(value));
}

function jsonItems(data) {
    const isArray = Array.isArray(data);
    const keys = Object.keys(data);
    const list = el('ul');

    keys.forEach(function (key, index) {
        const value = data[key];
        const item = el('li');
        const comma = index === keys.length - 1 ? '' : ',';

        function addKey(row) {
            if (isArray) return;
            row.appendChild(el('span', 'k', '"' + key + '"'));
            row.appendChild(el('span', 'p', ': '));
        }

        if (value === null || typeof value !== 'object') {
            const line = el('div', 'ln');
            line.appendChild(el('span', 'sp'));
            addKey(line);
            // La coma va dentro del valor para que lo siga si baja de línea.
            const primitive = prim(value);
            primitive.appendChild(el('span', 'p', comma));
            line.appendChild(primitive);
            item.appendChild(line);
        } else {
            const array = Array.isArray(value);
            const openChar = array ? '[' : '{';
            const closeChar = array ? ']' : '}';
            const children = jsonItems(value);
            const toggle = el('button', 'ln');
            const closing = el('div', 'ln');
            const dots = el('span', 'p', ' … ' + closeChar + comma);
            dots.hidden = true;

            toggle.type = 'button';
            toggle.setAttribute('aria-expanded', 'true');
            toggle.appendChild(el('span', 'car'));
            addKey(toggle);
            toggle.appendChild(el('span', 'p', openChar));
            toggle.appendChild(dots);

            closing.appendChild(el('span', 'sp'));
            closing.appendChild(el('span', 'p', closeChar + comma));

            toggle.addEventListener('click', function () {
                const isOpen = toggle.getAttribute('aria-expanded') === 'true';
                toggle.setAttribute('aria-expanded', String(!isOpen));
                children.hidden = isOpen;
                closing.hidden = isOpen;
                dots.hidden = !isOpen;
            });

            item.appendChild(toggle);
            item.appendChild(children);
            item.appendChild(closing);
        }

        list.appendChild(item);
    });

    return list;
}

function renderPerfil() {
    const root = document.getElementById('perfil');
    if (!root) return;

    root.textContent = '';

    function brace(char) {
        const line = el('div', 'ln');
        line.appendChild(el('span', 'sp'));
        line.appendChild(el('span', 'p', char));
        return line;
    }

    root.appendChild(brace('{'));
    root.appendChild(jsonItems(ui.profile));
    root.appendChild(brace('}'));
}

function applyLang() {
    document.documentElement.lang = lang;

    const openSections = new Set(
        Array.from(document.querySelectorAll('section[id]')).filter(function (section) {
            const body = section.querySelector('.body');
            return body && !body.hidden;
        }).map(function (section) { return section.id; })
    );

    renderNav();
    renderHero();

    const main = document.getElementById('secciones');
    if (main) {
        main.textContent = '';
        SECTIONS.forEach(function (section) {
            main.appendChild(renderSection(section, openSections.has(section.id)));
        });
    }

    renderPerfil();
}

applyLang();

const hero = document.querySelector('.resp');
if (hero) {
    setTimeout(function () {
        hero.classList.remove('loading');
        hero.removeAttribute('aria-busy');
    }, reduce ? 0 : 700);
}
