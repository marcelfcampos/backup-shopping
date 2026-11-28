const shoppingMenu = [['dashboard', 'Visão geral'], ['stores', 'Lojas'], ['consumers', 'Consumidores'], ['content', 'Conteúdos'], ['campaigns', 'Campanhas'], ['events', 'Eventos'], ['map', 'Mapa'], ['analytics', 'Analytics'], ['intelligence', 'Inteligência']];
function renderShopping(page = 'dashboard') { const views = { dashboard: shoppingDashboard, stores: shoppingStores, consumers: shoppingConsumers, content: shoppingContent, campaigns: shoppingCampaigns, events: shoppingEvents, map: shoppingMap, analytics: shoppingAnalytics, intelligence: shoppingIntelligence }; return workspaceShell('shopping', page, (views[page] || shoppingDashboard)()); }
function shoppingDashboard() {
    const activeConsumers = 8421 + state.interactions.length;
    const totalInteractions = 24832 + state.interactions.length;
    const totalPublications = 492 + state.publications.length;

    return workspaceHeader('Shopping Gruplace · centro de comando', 'O lugar em movimento.', '<button class="outline-button">Exportar visão</button>') + `
        <div class="stat-grid">
            <div class="surface stat">
                <span class="eyebrow">Lojas ativas</span>
                <strong>186</strong>
                <small>92% da operação</small>
            </div>
            <div class="surface stat">
                <span class="eyebrow">Consumidores ativos</span>
                <strong>${formatNumber(activeConsumers)}</strong>
                <small>+12% esta semana</small>
            </div>
            <div class="surface stat">
                <span class="eyebrow">Interações</span>
                <strong>${formatNumber(totalInteractions)}</strong>
                <small>na rede Gruplace</small>
            </div>
            <div class="surface stat">
                <span class="eyebrow">Publicações</span>
                <strong>${totalPublications}</strong>
                <small>conteúdo vivo</small>
            </div>
        </div>
        <div class="grid grid-2" style="margin-top:18px">
            <section class="surface chart-panel">
                <div class="section-title" style="margin:0">
                    <h2>Engajamento</h2>
                    <span class="muted mono">semana atual</span>
                </div>
                <div class="bar-chart">
                    ${[45, 62, 53, 71, 80, 63, 91].map((height, i) => `
                        <div class="bar" style="height:${height}%;background:${i > 4 ? 'var(--coral)' : 'var(--blue)'}">
                            <span>${['S', 'T', 'Q', 'Q', 'S', 'S', 'D'][i]}</span>
                        </div>
                    `).join('')}
                </div>
            </section>
            <section class="surface workspace-card">
                <div class="section-title" style="margin:0">
                    <h2>Sinais agora</h2>
                </div>
                <p><strong>Moda</strong><br><span class="muted">categoria mais procurada</span></p>
                <p><strong>18h–20h</strong><br><span class="muted">maior intenção de visita</span></p>
                <p><strong>+24%</strong><br><span class="muted">interações vs. semana anterior</span></p>
            </section>
        </div>
    `;
}
function shoppingStores() {
    return workspaceHeader('Ecossistema', 'Lojas conectadas.') + `
        <section class="surface workspace-card">
            <div class="table-scroll">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Loja</th>
                            <th>Categoria</th>
                            <th>Status</th>
                            <th>Seguidores</th>
                            <th>Interações</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        ${state.stores.map(s => `
                            <tr>
                                <td><strong>${s.name}</strong><br><small class="muted">${s.floor}</small></td>
                                <td>${s.category}</td>
                                <td><span class="pill lime">Ativa</span></td>
                                <td>${formatNumber(s.followers)}</td>
                                <td>${formatNumber(Math.round(s.followers * .68))}</td>
                                <td><button class="quiet-button" data-route="/consumer/store/${s.id}">Abrir →</button></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </section>
    `;
}
function shoppingConsumers() {
    return workspaceHeader('Pessoas', 'Consumidores ativos.') + `
        <div class="grid grid-2">
            <section class="surface workspace-card">
                <span class="eyebrow">Base ativa</span>
                <h2 style="font-size:52px;margin:13px 0">8.421</h2>
                <p class="muted">consumidores com alguma interação nos últimos 30 dias.</p>
            </section>
            <section class="surface workspace-card">
                <span class="eyebrow">Afinidades</span>
                <p><strong>Moda + Gastronomia</strong><br><span class="muted">a combinação que mais cresce</span></p>
                <p><strong>34% novos visitantes</strong><br><span class="muted">descobriram uma loja pelo conteúdo</span></p>
            </section>
        </div>
    `;
}
function shoppingContent() {
    return workspaceHeader('Conteúdo da rede', 'Tudo que está acontecendo.') + `
        <div class="feed-filters">
            <button class="filter-button active">Todos</button>
            <button class="filter-button">Promoções</button>
            <button class="filter-button">Produtos</button>
            <button class="filter-button">Eventos</button>
            <button class="filter-button">Novidades</button>
        </div>
        <div class="grid grid-2" style="margin-top:18px">
            ${state.publications.map(p => {
        const s = getStore(p.storeId);
        return `
                    <article class="surface workspace-card">
                        <div class="publication-meta">
                            <span class="pill blue">${p.type}</span>
                            <span class="muted mono">${s.name}</span>
                        </div>
                        <h2>${p.title}</h2>
                        <p class="muted">${p.description}</p>
                        <div class="publication-meta">
                            <span>♡ ${p.likes} curtidas</span>
                            <span>□ ${p.saves} salvos</span>
                            <button class="quiet-button" data-route="/consumer/publication/${p.id}">Ver →</button>
                        </div>
                    </article>
                `;
    }).join('')}
        </div>
    `;
}
function shoppingCampaigns() {
    return workspaceHeader('Ativações', 'Campanhas do shopping', '<button class="primary-button">+ Criar campanha</button>') + `
        <div class="grid grid-3">
            ${state.campaigns.map(c => `
                <article class="surface workspace-card">
                    <span class="pill ${c.status === 'Ativa' ? 'lime' : ''}">${c.status}</span>
                    <h2>${c.name}</h2>
                    <p class="muted">${c.goal}</p>
                    <hr style="border:0;border-top:1px solid var(--line)">
                    <div class="publication-meta">
                        <span>
                            <strong>${c.participants || 42}</strong>
                            <br><small class="muted">lojas</small>
                        </span>
                        <span>
                            <strong>${c.reach}</strong>
                            <br><small class="muted">alcance</small>
                        </span>
                    </div>
                </article>
            `).join('')}
        </div>
    `;
}
function shoppingEvents() {
    return workspaceHeader('Agenda', 'Eventos que criam fluxo.', '<button class="primary-button">+ Criar evento</button>') + `
        <div class="grid grid-3">
            ${state.events.map(e => `
                <article class="surface workspace-card">
                    <span class="eyebrow">${e.date} · ${e.location}</span>
                    <h2>${e.name}</h2>
                    <p class="muted">${e.description}</p>
                    <span class="pill">${e.status}</span>
                    <p class="mono" style="margin-bottom:0">${e.participants} participantes</p>
                </article>
            `).join('')}
        </div>
    `;
}
function shoppingMap() {
    return workspaceHeader('Mapa vivo', 'O shopping por dentro.') + `
        <section class="surface map-panel">
            <div class="map-road horizontal"></div>
            <div class="map-road vertical"></div>
            <button class="map-pin one" data-map-store="1">Atelier Norte</button>
            <button class="map-pin two" data-map-store="3">Lume Beauty</button>
            <button class="map-pin three" data-map-store="5">Mesa 7</button>
            <button class="map-pin four" data-map-store="4">Pixel Lab</button>
        </section>
        <p class="muted mono" style="margin-top:14px">Clique em uma loja para abrir sua presença no ecossistema.</p>
    `;
}
function shoppingAnalytics() {
    return workspaceHeader('Dados', 'Analytics da experiência.') + `
        <div class="stat-grid">
            <div class="surface stat">
                <span class="eyebrow">Fluxo médio</span>
                <strong>6.4k</strong>
                <small>pessoas / dia</small>
            </div>
            <div class="surface stat">
                <span class="eyebrow">Conteúdo→visita</span>
                <strong>31%</strong>
                <small>intenção declarada</small>
            </div>
            <div class="surface stat">
                <span class="eyebrow">Pico de atenção</span>
                <strong>19h</strong>
                <small>sexta-feira</small>
            </div>
            <div class="surface stat">
                <span class="eyebrow">Afinidade</span>
                <strong>+18%</strong>
                <small>moda e gastronomia</small>
            </div>
        </div>
        <section class="surface chart-panel" style="margin-top:18px">
            <h2>Comportamento por horário</h2>
            <div class="bar-chart">
                ${[18, 28, 36, 52, 66, 84, 96, 74, 48, 32].map((h, i) => `
                    <div class="bar" style="height:${h}%">
                        <span>${i + 10}h</span>
                    </div>
                `).join('')}
            </div>
        </section>
    `;
}
function shoppingIntelligence() {
    return workspaceHeader('Gruplace intelligence', 'O que os dados estão dizendo.') + `
        <section class="insight-panel">
            <span class="eyebrow" style="color:var(--lime)">Inteligência Gruplace</span>
            <h2>Dados de comportamento traduzidos em decisões para o espaço físico.</h2>
            <div class="insight-grid">
                <div class="insight-item"><strong>+24% · Moda</strong>Moda apresentou aumento de 24% nas interações nesta semana.</div>
                <div class="insight-item"><strong>31% · Lançamentos</strong>Publicações de lançamento geram 31% mais salvamentos.</div>
                <div class="insight-item"><strong>18h–20h · Visita</strong>O período entre 18h e 20h apresenta maior intenção de visita.</div>
                <div class="insight-item"><strong>Alta afinidade</strong>Consumidores interessados em tecnologia também demonstram alta afinidade com gastronomia.</div>
            </div>
        </section>
    `;
}
