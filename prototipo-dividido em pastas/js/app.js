function renderSplash() { return `<div class="splash"><div><span class="eyebrow">A camada digital do espaço físico</span><div class="splash-logo">gru<span>place</span></div><p>Descubra o que acontece perto de você.</p></div><span class="mono">carregando experiência...</span></div>`; }
function renderOnboarding() {
    return `
        <div class="onboarding-shell">
            <div class="onboarding">
                <div class="onboarding-art">
                    <span class="eyebrow">GRUPLACE / 01</span>
                    <div class="orbit orbit-a"></div>
                    <div class="orbit orbit-b"></div>
                    <div class="art-note">físico + digital<br><strong>em um só lugar</strong></div>
                </div>
                <div class="onboarding-copy">
                    <span class="eyebrow">Bem-vindo ao Gruplace</span>
                    <h1>Descubra.<br>Escolha.<br><em>Conecte-se.</em></h1>
                    <p>Uma nova forma de viver o shopping: encontre novidades, acompanhe suas lojas e escolha melhor como ocupar seu tempo.</p>
                    <button class="primary-button" data-route="/profiles">Começar →</button>
                </div>
            </div>
        </div>
    `;
}
function renderProfiles() {
    return `
        <div class="profile-select consumer-shell">
            <div>
                <a class="wordmark" href="#/onboarding">gru<span>place</span></a>
                <p class="eyebrow" style="margin-top:70px">Um ecossistema, três pontos de vista</p>
                <h1>Como você quer<br>entrar?</h1>
                <p class="muted">Escolha uma experiência para começar a explorar.</p>
            </div>
            <div class="profile-options">
                <button class="profile-option" data-route="/consumer/shopping"><span class="profile-index">01</span><strong>Consumidor</strong><small>Descubra lojas, produtos e experiências.</small><span>↗</span></button>
                <button class="profile-option" data-route="/merchant/dashboard"><span class="profile-index">02</span><strong>Lojista</strong><small>Conecte sua marca a quem está por perto.</small><span>↗</span></button>
                <button class="profile-option" data-route="/shopping/dashboard"><span class="profile-index">03</span><strong>Shopping Center</strong><small>Gerencie o pulso do seu ecossistema.</small><span>↗</span></button>
                <button class="visitor-link" data-route="/consumer/shopping">Entrar como visitante →</button>
            </div>
        </div>
    `;
}
function renderShoppingChoice() {
    return `
        <div class="consumer-shell">
            <header class="app-header container">
                <a class="wordmark" href="#/consumer/feed">gru<span>place</span></a>
                <nav class="consumer-nav" aria-label="Navegação principal">
                    <a href="#/consumer/feed">Explorar</a>
                    <a href="#/consumer/favorites">Favoritos</a>
                    <a href="#/consumer/profile">Perfil</a>
                </nav>
                <div class="header-actions">
                    <span class="shopping-switcher">● ${getShopping().name}</span>
                    <button class="outline-button hide-mobile" data-route="/login">Entrar</button>
                    <button class="icon-button" data-route="/profiles" aria-label="Abrir menu">☰</button>
                </div>
            </header>
            <main class="container page">
                <div class="page-heading">
                    <div>
                        <p class="eyebrow">Primeiro, o seu lugar</p>
                        <h1>Escolha o shopping<br>que faz parte da sua rotina.</h1>
                    </div>
                    <p>Personalizamos o que aparece para você a partir do espaço que você frequenta.</p>
                </div>
                <div class="grid grid-3">
                    ${state.shoppings.map(s => `<button class="surface shopping-choice ${state.selectedShopping === s.id ? 'selected' : ''}" data-shopping="${s.id}"><span class="shopping-mark" style="background:${s.accent}">${s.initials}</span><span class="eyebrow">${s.city}</span><h2>${s.name}</h2><p class="muted">${s.stores} lojas · ${formatNumber(s.consumers)} consumidores</p><strong>${state.selectedShopping === s.id ? 'Selecionado ✓' : 'Escolher →'}</strong></button>`).join('')}
                </div>
                <div class="section-title">
                    <span></span>
                    <button class="primary-button" data-route="/consumer/interests">Continuar →</button>
                </div>
            </main>
            <nav class="bottom-nav" aria-label="Navegação inferior">
                <button data-route="/consumer/feed">⌂<br>Explorar</button>
                <button data-route="/consumer/favorites">♡<br>Favoritos</button>
                <button data-route="/consumer/profile">○<br>Perfil</button>
            </nav>
        </div>
    `;
}

function renderInterests() {
    return `
        <div class="consumer-shell">
            <header class="app-header container">
                <a class="wordmark" href="#/consumer/feed">gru<span>place</span></a>
                <nav class="consumer-nav" aria-label="Navegação principal">
                    <a href="#/consumer/feed">Explorar</a>
                    <a href="#/consumer/favorites">Favoritos</a>
                    <a href="#/consumer/profile">Perfil</a>
                </nav>
                <div class="header-actions">
                    <span class="shopping-switcher">● ${getShopping().name}</span>
                    <button class="outline-button hide-mobile" data-route="/login">Entrar</button>
                    <button class="icon-button" data-route="/profiles" aria-label="Abrir menu">☰</button>
                </div>
            </header>
            <main class="container page">
                <div class="page-heading">
                    <div>
                        <p class="eyebrow">Agora, suas afinidades</p>
                        <h1>O que desperta<br>sua curiosidade?</h1>
                    </div>
                    <p>Selecione o que combina com você. O feed muda junto.</p>
                </div>
                <div class="interest-grid">
                    ${state.categories.map(category => `<button class="interest-choice ${state.interests.includes(category) ? 'selected' : ''}" data-interest="${category}"><span>${['✦', '◌', '⌁', '□', '◒', '＋', '◍', '△', '○'][state.categories.indexOf(category)]}</span>${category}<b>${state.interests.includes(category) ? '✓' : '+'}</b></button>`).join('')}
                </div>
                <div class="section-title">
                    <button class="quiet-button" data-route="/consumer/shopping">← Voltar</button>
                    <button class="primary-button" data-route="/consumer/feed">Ver meu feed →</button>
                </div>
            </main>
            <nav class="bottom-nav" aria-label="Navegação inferior">
                <button data-route="/consumer/feed">⌂<br>Explorar</button>
                <button data-route="/consumer/favorites">♡<br>Favoritos</button>
                <button data-route="/consumer/profile">○<br>Perfil</button>
            </nav>
        </div>
    `;
}
function renderLogin() {
    return `
        <div class="login-page consumer-shell">
            <a class="wordmark" href="#/profiles">gru<span>place</span></a>
            <div class="login-panel surface">
                <span class="eyebrow">Acesso demonstrativo</span>
                <h1>Entre para continuar.</h1>
                <p class="muted">Use qualquer e-mail e senha. Esta é uma autenticação simulada.</p>
                <form id="login-form">
                    <div class="field">
                        <label>E-mail</label>
                        <input type="email" value="marina@exemplo.com" required>
                    </div>
                    <div class="field" style="margin-top:14px">
                        <label>Senha</label>
                        <input type="password" value="123456" required>
                    </div>
                    <button class="primary-button" style="width:100%;margin-top:20px">Entrar →</button>
                </form>
                <div class="login-shortcuts">
                    <button data-route="/merchant/dashboard">Entrar como lojista</button>
                    <button data-route="/shopping/dashboard">Entrar como shopping</button>
                </div>
            </div>
        </div>
    `;
}
function render() { const route = Router.parse(); let html = ''; if (route.area === 'splash') html = renderSplash(); else if (route.area === 'onboarding') html = renderOnboarding(); else if (route.area === 'profiles') html = renderProfiles(); else if (route.area === 'login') html = renderLogin(); else if (route.area === 'consumer') { if (route.page === 'shopping') html = renderShoppingChoice(); else if (route.page === 'interests') html = renderInterests(); else if (route.page === 'publication') html = renderPublication(route.id); else if (route.page === 'store') html = renderStore(route.id); else if (route.page === 'product') html = renderProduct(route.id); else if (route.page === 'favorites') html = renderFavorites(); else if (route.page === 'profile') html = renderProfile(); else html = renderConsumerFeed(); } else if (route.area === 'merchant') { html = route.page === 'posts' && route.id === 'new' ? merchantNewPost() : renderMerchant(route.page || 'dashboard'); } else if (route.area === 'shopping') html = renderShopping(route.page || 'dashboard'); else html = renderOnboarding(); document.getElementById('app').innerHTML = html; window.scrollTo(0, 0); }
function bindEvents() { document.addEventListener('click', event => { const target = event.target.closest('[data-route]'); if (target) { event.preventDefault(); Router.go(target.dataset.route); return; } if (event.target.closest('[data-back]')) { goBack(); return; } const filter = event.target.closest('[data-filter]'); if (filter) { state.activeFilter = filter.dataset.filter; render(); return; } const shopping = event.target.closest('[data-shopping]'); if (shopping) { state.selectedShopping = Number(shopping.dataset.shopping); render(); return; } const interest = event.target.closest('[data-interest]'); if (interest) { const value = interest.dataset.interest; state.interests = state.interests.includes(value) ? state.interests.filter(item => item !== value) : [...state.interests, value]; render(); return; } const like = event.target.closest('[data-like]'); if (like) { toggleLike(like.dataset.like); return; } const save = event.target.closest('[data-save]'); if (save) { toggleSave(save.dataset.save); return; } const follow = event.target.closest('[data-follow]'); if (follow) { toggleFollow(follow.dataset.follow); return; } const share = event.target.closest('[data-share]'); if (share) { sharePublication(); return; } const toggle = event.target.closest('[data-toggle-post]'); if (toggle) { const p = getPublication(toggle.dataset.togglePost); p.status = p.status === 'Ativa' ? 'Pausada' : 'Ativa'; render(); showToast(`Publicação ${p.status.toLowerCase()}`); return; } const duplicate = event.target.closest('[data-duplicate-post]'); if (duplicate) { const p = getPublication(duplicate.dataset.duplicatePost); state.publications.push({ ...p, id: Math.max(...state.publications.map(item => item.id)) + 1, title: `Cópia de ${p.title}`, status: 'Rascunho' }); render(); showToast('Publicação duplicada'); return; } const mapStore = event.target.closest('[data-map-store]'); if (mapStore) { Router.go(`/consumer/store/${mapStore.dataset.mapStore}`); } }); document.addEventListener('submit', event => { if (event.target.id === 'login-form') { event.preventDefault(); state.currentRole = 'consumer'; state.currentUser = { name: 'Marina' }; Router.go('/consumer/feed'); } if (event.target.id === 'new-post-form') { event.preventDefault(); const form = new FormData(event.target); state.publications.unshift({ id: Math.max(...state.publications.map(p => p.id)) + 1, storeId: 1, type: form.get('type'), tag: form.get('tag'), title: form.get('title'), description: form.get('description'), cta: form.get('cta'), image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=85', likes: 0, saves: 0, shares: 0, status: 'Ativa' }); state.lastCreatedPublication = state.publications[0].id; Router.go('/merchant/posts'); showToast('Publicado no feed do Gruplace'); } }); }
window.addEventListener('hashchange', render); window.addEventListener('DOMContentLoaded', () => { bindEvents(); if (!window.location.hash) { Router.go('/splash'); setTimeout(() => Router.go('/onboarding'), 1500); } else render(); });
