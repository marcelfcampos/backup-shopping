const merchantMenu = [['dashboard', 'Dashboard'], ['store', 'Minha loja'], ['posts', 'Publicações'], ['products', 'Produtos'], ['campaigns', 'Campanhas'], ['followers', 'Seguidores'], ['metrics', 'Métricas']];
function workspaceShell(role, page, content) { const shopping = role === 'shopping'; const menu = shopping ? shoppingMenu : merchantMenu; return `<div class="workspace ${shopping ? 'shopping-workspace' : ''}"><aside class="workspace-sidebar"><a class="wordmark" href="#/${role}/dashboard">gru<span>place</span></a><p class="workspace-label mono">${shopping ? 'Shopping center' : 'Área do lojista'}</p><nav class="workspace-menu">${menu.map(([key, label]) => `<button class="${page === key ? 'active' : ''}" data-route="#/${role}/${key === 'dashboard' ? 'dashboard' : key}">${label}</button>`).join('')}</nav><div class="workspace-footer">Sessão demonstrativa<br><button class="quiet-button" style="color:#aaa;padding-left:0" data-route="/consumer/feed">← Experiência consumidor</button></div></aside><main class="workspace-main">${content}</main></div>`; }
function workspaceHeader(eyebrow, title, actions = '') { return `<header class="workspace-header"><div><p class="eyebrow">${eyebrow}</p><h1>${title}</h1></div><div class="inline-actions">${actions}<button class="icon-button" data-route="/profiles">Trocar papel</button></div></header>`; }
function renderMerchant(page = 'dashboard') { const views = { dashboard: merchantDashboard, store: merchantStore, posts: merchantPosts, products: merchantProducts, campaigns: merchantCampaigns, followers: merchantFollowers, metrics: merchantMetrics }; return workspaceShell('merchant', page, (views[page] || merchantDashboard)()); }
function merchantDashboard() {
    const interactions = state.interactions.length;
    const views = 2842 + interactions * 34;
    const engaged = 684 + interactions;
    const newFollowers = 127 + state.followedStores.filter(id => id === 1).length;
    const activePublications = state.publications.filter(p => p.storeId === 1).length;

    return workspaceHeader('Atelier Norte · visão geral', 'Sua loja em movimento.', '<button class="primary-button" data-route="/merchant/posts/new">+ Nova publicação</button>') + `
        <div class="stat-grid">
            <div class="surface stat">
                <span class="eyebrow">Visualizações</span>
                <strong>${formatNumber(views)}</strong>
                <small>+18,4% este mês</small>
            </div>
            <div class="surface stat">
                <span class="eyebrow">Interações</span>
                <strong>${formatNumber(engaged)}</strong>
                <small>ações no conteúdo</small>
            </div>
            <div class="surface stat">
                <span class="eyebrow">Novos seguidores</span>
                <strong>${newFollowers}</strong>
                <small>nesta semana</small>
            </div>
            <div class="surface stat">
                <span class="eyebrow">Publicações</span>
                <strong>${activePublications}</strong>
                <small>ativas</small>
            </div>
        </div>
        <div class="grid grid-2" style="margin-top:18px">
            <section class="surface chart-panel">
                <div class="section-title" style="margin:0 0 10px">
                    <h2>Desempenho da loja</h2>
                    <span class="muted mono">últimos 7 dias</span>
                </div>
                <div class="bar-chart">
                    ${[42, 55, 48, 76, 62, 89, 72].map((height, i) => `<div class="bar" style="height:${height}%"><span>${['S', 'T', 'Q', 'Q', 'S', 'S', 'D'][i]}</span></div>`).join('')}
                </div>
            </section>
            <section class="surface workspace-card">
                <div class="section-title" style="margin:0 0 8px">
                    <h2>Interações recentes</h2>
                </div>
                ${state.interactions.slice(-4).reverse().map(i => `
                    <p style="padding:11px 0;border-bottom:1px solid var(--line);margin:0">
                        <strong>${i.type === 'like' ? '♡ Curtida' : i.type === 'follow' ? '＋ Novo seguidor' : '□ Conteúdo salvo'}</strong>
                        <br><small class="muted">agora mesmo · impacto compartilhado</small>
                    </p>
                `).join('') || '<p class="muted">As próximas ações dos consumidores aparecem aqui.</p>'}
            </section>
        </div>
    `;
}
function merchantStore() {
    const s = getStore(1);
    return workspaceHeader('Perfil público', 'Minha loja', '<button class="outline-button">Editar loja</button>') + `
        <section class="surface workspace-card" style="padding:0;overflow:hidden">
            <div style="height:150px;background:linear-gradient(110deg,#182b70,#9aaeff);padding:25px;color:#fff">
                <span class="pill lime">Ativa</span>
            </div>
            <div style="padding:25px;display:flex;gap:18px;align-items:center">
                <div class="store-logo" style="background:${s.color};width:82px;height:82px">${s.logo}</div>
                <div>
                    <h2 style="margin:0">${s.name}</h2>
                    <p class="muted">${s.category} · ${s.floor} · ${getShopping().name}</p>
                </div>
            </div>
            <div class="grid grid-3" style="padding:0 25px 25px">
                <div>
                    <small class="muted">Descrição</small>
                    <p>${s.description}</p>
                </div>
                <div>
                    <small class="muted">Horário</small>
                    <p>Seg a sáb, 10h às 22h</p>
                </div>
                <div>
                    <small class="muted">Contato</small>
                    <p>(48) 3333-0101</p>
                </div>
            </div>
        </section>
    `;
}
function merchantPosts() {
    const publications = state.publications.filter(p => p.storeId === 1);
    return workspaceHeader('Conteúdo', 'Publicações', '<button class="primary-button" data-route="/merchant/posts/new">+ Nova publicação</button>') + `
        <section class="surface workspace-card">
            <div class="table-scroll">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Publicação</th>
                            <th>Tipo</th>
                            <th>Alcance</th>
                            <th>Status</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${publications.map(p => `
                            <tr>
                                <td><strong>${p.title}</strong><br><small class="muted">${p.tag}</small></td>
                                <td>${p.type}</td>
                                <td>${formatNumber(p.likes * 8)}</td>
                                <td><span class="pill ${p.status === 'Ativa' ? 'lime' : ''}">${p.status}</span></td>
                                <td>
                                    <button class="quiet-button" data-toggle-post="${p.id}">${p.status === 'Ativa' ? 'Pausar' : 'Ativar'}</button>
                                    <button class="quiet-button" data-duplicate-post="${p.id}">Duplicar</button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </section>
    `;
}
function merchantNewPost() {
    return workspaceHeader('Conteúdo', 'Nova publicação') + `
        <form class="surface workspace-card form-grid" id="new-post-form">
            <div class="field">
                <label>Tipo</label>
                <select name="type">
                    <option>Lançamento</option>
                    <option>Novidade</option>
                    <option>Promoção</option>
                    <option>Evento</option>
                    <option>Produto</option>
                </select>
            </div>
            <div class="field">
                <label>Categoria</label>
                <select name="category">
                    ${state.categories.map(c => `<option>${c}</option>`).join('')}
                </select>
            </div>
            <div class="field full">
                <label>Título</label>
                <input name="title" placeholder="Ex.: O próximo capítulo da estação" required>
            </div>
            <div class="field full">
                <label>Descrição</label>
                <textarea name="description" placeholder="Conte o que torna essa novidade interessante." required></textarea>
            </div>
            <div class="field">
                <label>Etiqueta</label>
                <input name="tag" value="NOVIDADE">
            </div>
            <div class="field">
                <label>CTA</label>
                <input name="cta" value="Conhecer agora">
            </div>
            <div class="field full inline-actions">
                <button class="primary-button">Publicar no Gruplace →</button>
                <button type="button" class="outline-button" data-route="/merchant/posts">Cancelar</button>
            </div>
        </form>
    `;
}
function merchantProducts() {
    const products = state.products.filter(p => p.storeId === 1);
    return workspaceHeader('Catálogo', 'Produtos', '<button class="primary-button" data-add-product="true">+ Adicionar produto</button>') + `
        <div class="grid grid-3">
            ${products.map(productCard).join('')}
        </div>
    `;
}
function merchantCampaigns() {
    return workspaceHeader('Ativação', 'Campanhas', '<button class="primary-button">+ Nova campanha</button>') + `
        <div class="grid grid-3">
            ${state.campaigns.map(c => `
                <article class="surface workspace-card">
                    <span class="pill ${c.status === 'Ativa' ? 'lime' : ''}">${c.status}</span>
                    <h2>${c.name}</h2>
                    <p class="muted">${c.goal}</p>
                    <p class="mono">${c.period}</p>
                    <div class="publication-meta">
                        <strong>${c.reach}</strong>
                        <small class="muted">alcance</small>
                    </div>
                </article>
            `).join('')}
        </div>
    `;
}
function merchantFollowers() {
    const count = 1248 + state.followedStores.filter(id => id === 1).length;
    return workspaceHeader('Comunidade', 'Quem escolhe sua loja.') + `
        <div class="stat-grid">
            <div class="surface stat">
                <span class="eyebrow">Seguidores</span>
                <strong>${formatNumber(count)}</strong>
                <small>+10,2% no período</small>
            </div>
            <div class="surface stat">
                <span class="eyebrow">Novos seguidores</span>
                <strong>127</strong>
                <small>últimos 7 dias</small>
            </div>
        </div>
        <section class="surface workspace-card" style="margin-top:18px">
            <h2>Interesses predominantes</h2>
            <div class="inline-actions" style="margin-top:20px">
                <span class="pill blue">Moda · 42%</span>
                <span class="pill">Casa · 28%</span>
                <span class="pill">Gastronomia · 18%</span>
            </div>
        </section>
    `;
}
function merchantMetrics() {
    const likeCount = state.publications.reduce((sum, p) => sum + p.likes, 0);
    const stats = [
        ['Visualizações', '2.842'],
        ['Cliques', '936'],
        ['Curtidas', String(likeCount)],
        ['Salvamentos', '406'],
        ['Compartilhamentos', '116'],
        ['Seguidores', '1.248'],
        ['Intenção de visita', '68%'],
        ['Conversão de conteúdo', '24%']
    ];
    return workspaceHeader('Inteligência', 'Métricas de atenção.') + `
        <div class="stat-grid">
            ${stats.map(([label, value]) => `
                <div class="surface stat">
                    <span class="eyebrow">${label}</span>
                    <strong>${value}</strong>
                    <small>dados simulados</small>
                </div>
            `).join('')}
        </div>
    `;
}
