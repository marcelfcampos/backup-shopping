function consumerHeader() { return `<header class="app-header container"><a class="wordmark" href="#/consumer/feed">gru<span>place</span></a><div class="consumer-nav"><a href="#/consumer/feed">Explorar</a><a href="#/consumer/favorites">Favoritos</a><a href="#/consumer/profile">Perfil</a></div><div class="header-actions"><span class="shopping-switcher">● ${getShopping().name}</span><button class="outline-button hide-mobile" data-route="/login">Entrar</button><button class="icon-button" data-route="/profiles">☰</button></div></header>`; }
function consumerShell(content) { return `<div class="consumer-shell">${consumerHeader()}<main class="container page">${content}</main><nav class="bottom-nav"><button data-route="/consumer/feed">⌂<br>Explorar</button><button data-route="/consumer/favorites">♡<br>Favoritos</button><button data-route="/consumer/profile">○<br>Perfil</button></nav></div>`; }
function renderConsumerFeed() {
    const filters = ['Para você', 'Promoção', 'Lançamento', 'Evento', 'Novidade', 'Produto'];
    let publications = state.publications.filter(item => item.status !== 'Pausada');
    if (state.activeFilter !== 'Para você') publications = publications.filter(item => item.type === state.activeFilter);
    if (state.interests.length) publications.sort((a, b) => Number(state.interests.includes(getStore(b.storeId).category)) - Number(state.interests.includes(getStore(a.storeId).category)));

    const html = document.createElement('div');
    html.innerHTML = `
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
                <section class="consumer-hero">
                    <div>
                        <p class="eyebrow">${getShopping().city} · sua camada digital</p>
                        <h1>O que acontece <em>perto</em> de você.</h1>
                    </div>
                    <p>Descubra lojas, produtos e experiências para transformar uma visita ao shopping em algo que começa antes de chegar.</p>
                </section>
                <div class="feed-filters" aria-label="Filtros do feed">
                    ${filters.map(filter => `<button class="filter-button ${state.activeFilter === filter ? 'active' : ''}" data-filter="${filter}">${filter}</button>`).join('')}
                </div>
                <div class="section-title">
                    <h2>Selecionado para você</h2>
                    <span class="muted mono">${publications.length} histórias</span>
                </div>
                <section class="feed-grid">
                    ${publications.map((publication, index) => publicationCard(publication, index === 0)).join('')}
                </section>
            </main>
            <nav class="bottom-nav" aria-label="Navegação inferior">
                <button data-route="/consumer/feed">⌂<br>Explorar</button>
                <button data-route="/consumer/favorites">♡<br>Favoritos</button>
                <button data-route="/consumer/profile">○<br>Perfil</button>
            </nav>
        </div>
    `;

    return html.innerHTML;
}
function publicationCard(publication, featured = false) { const store = getStore(publication.storeId); const liked = state.likedPublications.includes(publication.id); const saved = state.favorites.includes(`publication-${publication.id}`); return `<article class="publication-card ${featured ? 'featured' : ''}"><div class="publication-image"><img src="${publication.image}" alt="${publication.title}" onerror="this.style.display='none'"></div><div class="publication-content"><div class="publication-meta"><span class="pill blue">${publication.tag}</span><span class="muted mono">${store.name} · ${store.category}</span></div><h2>${publication.title}</h2><p>${publication.description}</p><div class="inline-actions"><button class="primary-button" data-route="/consumer/publication/${publication.id}">${publication.cta} →</button><button class="quiet-button" data-route="/consumer/store/${store.id}">Ver loja</button></div><div class="card-actions"><button class="action-button ${liked ? 'active' : ''}" data-like="${publication.id}">${liked ? '♥ Curtido' : '♡ Curtir'} ${formatNumber(publication.likes)}</button><button class="action-button ${saved ? 'active' : ''}" data-save="${publication.id}">${saved ? '▣ Salvo' : '□ Salvar'} ${formatNumber(publication.saves)}</button><button class="action-button" data-share="${publication.id}">↗ Compartilhar</button><button class="action-button" data-follow="${store.id}">${state.followedStores.includes(store.id) ? 'Seguindo' : 'Seguir'}</button></div></div></article>`; }
function renderPublication(id) {
    const p = getPublication(id);
    if (!p) return consumerShell('<div class="empty">Publicação não encontrada.</div>');

    const store = getStore(p.storeId);
    const related = state.products.filter(product => product.storeId === store.id);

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
                <button class="quiet-button" data-back="true">← Voltar</button>
                <section class="surface detail-hero" style="margin-top:18px">
                    <div class="detail-image"><img src="${p.image}" alt="${p.title}"></div>
                    <div class="detail-copy">
                        <span class="pill lime">${p.tag}</span>
                        <h1>${p.title}</h1>
                        <p class="muted">${store.name} · ${getShopping().name}</p>
                        <p>${p.description} Uma curadoria criada para você encontrar novos motivos para visitar, experimentar e ficar mais um pouco.</p>
                        <div class="inline-actions">
                            <button class="primary-button" data-route="/consumer/store/${store.id}">Visitar loja →</button>
                            <button class="outline-button" data-save="${p.id}">${state.favorites.includes(`publication-${p.id}`) ? 'Salvo' : 'Salvar'}</button>
                            <button class="icon-button" data-share="${p.id}">↗</button>
                        </div>
                    </div>
                </section>
                <div class="section-title"><h2>Produtos relacionados</h2></div>
                <div class="grid grid-3">${related.map(productCard).join('')}</div>
            </main>
            <nav class="bottom-nav" aria-label="Navegação inferior">
                <button data-route="/consumer/feed">⌂<br>Explorar</button>
                <button data-route="/consumer/favorites">♡<br>Favoritos</button>
                <button data-route="/consumer/profile">○<br>Perfil</button>
            </nav>
        </div>
    `;
}

function productCard(product) {
    const store = getStore(product.storeId);
    return `<article class="product-card"><img src="${product.image}" alt="${product.name}"><div class="product-card-content"><span class="eyebrow">${store.name}</span><h3>${product.name}</h3><div class="publication-meta"><strong>${product.price}</strong><button class="quiet-button" data-route="/consumer/product/${product.id}">Abrir →</button></div></div></article>`;
}

function renderStore(id) {
    const store = getStore(id);
    const products = state.products.filter(product => product.storeId === store.id);
    const publications = state.publications.filter(publication => publication.storeId === store.id);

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
                <section class="surface store-banner">
                    <div class="store-logo" style="background:${store.color}">${store.logo}</div>
                    <div>
                        <span class="eyebrow">${store.category} · ${getShopping().name}</span>
                        <h1 style="margin:7px 0;font-size:32px">${store.name}</h1>
                        <span class="muted" style="color:#bbb">${formatNumber(store.followers + (state.followedStores.includes(store.id) ? 1 : 0))} seguidores · ${store.floor}</span>
                    </div>
                    <button class="primary-button" style="margin-left:auto" data-follow="${store.id}">${state.followedStores.includes(store.id) ? 'Seguindo' : 'Seguir loja'}</button>
                </section>
                <section class="page-heading" style="margin-top:48px">
                    <div>
                        <p class="eyebrow">A loja por trás das escolhas</p>
                        <h1>${store.description}</h1>
                    </div>
                    <p>Uma presença viva no shopping, com novidades, produtos e experiências que você pode conhecer de perto.</p>
                </section>
                <div class="section-title"><h2>Publicações</h2></div>
                <div class="feed-grid">${publications.map((p, i) => publicationCard(p, i === 0)).join('')}</div>
                <div class="section-title"><h2>Produtos</h2></div>
                <div class="grid grid-3">${products.map(productCard).join('')}</div>
            </main>
            <nav class="bottom-nav" aria-label="Navegação inferior">
                <button data-route="/consumer/feed">⌂<br>Explorar</button>
                <button data-route="/consumer/favorites">♡<br>Favoritos</button>
                <button data-route="/consumer/profile">○<br>Perfil</button>
            </nav>
        </div>
    `;
}

function renderProduct(id) {
    const product = getProduct(id);
    const store = getStore(product.storeId);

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
                <button class="quiet-button" data-back="true">← Voltar</button>
                <section class="surface detail-hero" style="margin-top:18px">
                    <div class="detail-image"><img src="${product.image}" alt="${product.name}"></div>
                    <div class="detail-copy">
                        <span class="eyebrow">${store.name} · ${product.category}</span>
                        <h1>${product.name}</h1>
                        <strong style="font-size:26px">${product.price}</strong>
                        <p>${product.description}</p>
                        <span class="pill lime" style="width:max-content">${product.status}</span>
                        <div class="inline-actions" style="margin-top:25px">
                            <button class="primary-button" data-route="/consumer/store/${store.id}">Visitar loja →</button>
                            <button class="outline-button" data-save-product="${product.id}">□ Salvar produto</button>
                        </div>
                        <small class="muted">Disponibilidade sujeita ao estoque da loja. Sem checkout no Gruplace.</small>
                    </div>
                </section>
            </main>
            <nav class="bottom-nav" aria-label="Navegação inferior">
                <button data-route="/consumer/feed">⌂<br>Explorar</button>
                <button data-route="/consumer/favorites">♡<br>Favoritos</button>
                <button data-route="/consumer/profile">○<br>Perfil</button>
            </nav>
        </div>
    `;
}

function renderFavorites() {
    const saved = state.publications.filter(p => state.favorites.includes(`publication-${p.id}`));
    const followed = state.stores.filter(s => state.followedStores.includes(s.id));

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
                        <p class="eyebrow">Sua curadoria</p>
                        <h1>Favoritos que pedem uma visita.</h1>
                    </div>
                </div>
                <div class="section-title"><h2>Publicações salvas</h2></div>
                ${saved.length ? `<div class="feed-grid">${saved.map((p, i) => publicationCard(p, i === 0)).join('')}</div>` : '<div class="surface empty">Você ainda não salvou publicações. Explore o feed e guarde o que chamou atenção.</div>'}
                <div class="section-title"><h2>Lojas seguidas</h2></div>
                <div class="grid grid-3">${followed.length ? followed.map(s => `<article class="surface workspace-card"><div class="store-logo" style="background:${s.color}">${s.logo}</div><h3>${s.name}</h3><p class="muted">${s.category}</p><button class="outline-button" data-route="/consumer/store/${s.id}">Abrir loja →</button></article>`).join('') : '<div class="surface empty">Siga suas lojas preferidas para encontrá-las aqui.</div>'}</div>
            </main>
            <nav class="bottom-nav" aria-label="Navegação inferior">
                <button data-route="/consumer/feed">⌂<br>Explorar</button>
                <button data-route="/consumer/favorites">♡<br>Favoritos</button>
                <button data-route="/consumer/profile">○<br>Perfil</button>
            </nav>
        </div>
    `;
}

function renderProfile() {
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
                    <div><p class="eyebrow">Perfil consumidor</p><h1>Olá, Marina.</h1></div>
                    <button class="outline-button" data-route="/profiles">Trocar experiência</button>
                </div>
                <div class="grid grid-2">
                    <section class="surface workspace-card">
                        <span class="eyebrow">Seu lugar</span>
                        <h2>${getShopping().name}</h2>
                        <p class="muted">${getShopping().city} · shopping favorito</p>
                        <button class="quiet-button" data-route="/consumer/shopping">Alterar shopping →</button>
                    </section>
                    <section class="surface workspace-card">
                        <span class="eyebrow">Seu mapa de interesses</span>
                        <div class="inline-actions" style="flex-wrap:wrap;margin-top:18px">${state.interests.map(i => `<span class="pill">${i}</span>`).join('')}</div>
                        <button class="quiet-button" data-route="/consumer/interests" style="margin-top:20px">Editar interesses →</button>
                    </section>
                </div>
                <div class="section-title"><h2>Resumo da jornada</h2></div>
                <div class="stat-grid">
                    <div class="surface stat"><span class="eyebrow">Seguindo</span><strong>${state.followedStores.length}</strong><small>lojas</small></div>
                    <div class="surface stat"><span class="eyebrow">Favoritos</span><strong>${state.favorites.length}</strong><small>conteúdos salvos</small></div>
                    <div class="surface stat"><span class="eyebrow">Interações</span><strong>${state.interactions.length}</strong><small>ações nesta sessão</small></div>
                    <div class="surface stat"><span class="eyebrow">Intenção</span><strong>${Math.max(1, state.interactions.filter(i => i.type === 'follow').length + 2)}</strong><small>visitas demonstradas</small></div>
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
