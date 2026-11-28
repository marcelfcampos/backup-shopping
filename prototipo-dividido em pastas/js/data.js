const seedData = {
    shoppings: [
        { id: 1, name: 'Shopping Gruplace', city: 'Florianópolis', initials: 'SG', stores: 186, consumers: 8421, accent: '#2457ff' },
        { id: 2, name: 'Shopping Demo', city: 'Lages', initials: 'SD', stores: 74, consumers: 2150, accent: '#ef6f5e' },
        { id: 3, name: 'Shopping Central', city: 'São Paulo', initials: 'SC', stores: 312, consumers: 18420, accent: '#e0a458' }
    ],
    categories: ['Moda', 'Beleza', 'Tecnologia', 'Casa', 'Gastronomia', 'Esportes', 'Infantil', 'Entretenimento', 'Serviços'],
    stores: [
        { id: 1, name: 'Atelier Norte', category: 'Moda', floor: 'Piso 2', followers: 1248, description: 'Moda autoral para dias que pedem presença.', color: '#c8d4ff', logo: 'AN' },
        { id: 2, name: 'Casa Oca', category: 'Casa', floor: 'Piso 1', followers: 932, description: 'Objetos que dão ritmo e intenção à casa.', color: '#e7cdb8', logo: 'CO' },
        { id: 3, name: 'Lume Beauty', category: 'Beleza', floor: 'Piso 2', followers: 2104, description: 'Beleza essencial, descoberta no seu tempo.', color: '#f2c3c9', logo: 'LB' },
        { id: 4, name: 'Pixel Lab', category: 'Tecnologia', floor: 'Piso 1', followers: 1587, description: 'Tecnologia para criar, trabalhar e viver melhor.', color: '#bde3dd', logo: 'PL' },
        { id: 5, name: 'Mesa 7', category: 'Gastronomia', floor: 'Piso 3', followers: 3110, description: 'Sabores locais em uma mesa sempre aberta.', color: '#f1d29a', logo: 'M7' },
        { id: 6, name: 'Âncora Sport', category: 'Esportes', floor: 'Piso 2', followers: 846, description: 'Equipamentos para sair do plano e ir para a rua.', color: '#c8e0b8', logo: 'AS' },
        { id: 7, name: 'Ninho Mini', category: 'Infantil', floor: 'Piso 1', followers: 1150, description: 'Pequenas descobertas para grandes começos.', color: '#f3d9a7', logo: 'NM' },
        { id: 8, name: 'Cine Aurora', category: 'Entretenimento', floor: 'Piso 3', followers: 4820, description: 'A cidade também cabe numa boa sessão.', color: '#d4c5eb', logo: 'CA' },
        { id: 9, name: 'Estúdio Linha', category: 'Serviços', floor: 'Piso 1', followers: 612, description: 'Serviços precisos para liberar seu dia.', color: '#cbd7dd', logo: 'EL' }
    ],
    products: [
        { id: 1, storeId: 1, name: 'Camisa Horizonte', category: 'Moda', price: 'R$ 289', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1000&q=80', status: 'Em destaque', description: 'Algodão premium e corte amplo para acompanhar a estação.' },
        { id: 2, storeId: 1, name: 'Bolsa Norte', category: 'Moda', price: 'R$ 420', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=80', status: 'Disponível', description: 'Couro macio, linhas limpas e espaço para o essencial.' },
        { id: 3, storeId: 2, name: 'Vaso Bruma', category: 'Casa', price: 'R$ 168', image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1000&q=80', status: 'Disponível', description: 'Cerâmica artesanal em tom mineral.' },
        { id: 4, storeId: 3, name: 'Duo Aurora', category: 'Beleza', price: 'R$ 132', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1000&q=80', status: 'Novo', description: 'Dois essenciais para uma rotina luminosa.' },
        { id: 5, storeId: 4, name: 'Fone Orbit', category: 'Tecnologia', price: 'R$ 699', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80', status: 'Disponível', description: 'Som imersivo com autonomia para o seu ritmo.' },
        { id: 6, storeId: 5, name: 'Menu de Inverno', category: 'Gastronomia', price: 'R$ 86', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=80', status: 'Hoje', description: 'Uma sequência de sabores para dividir a mesa.' }
    ],
    publications: [
        { id: 1, storeId: 1, type: 'Lançamento', tag: 'NOVA COLEÇÃO', title: 'A estação começa ao norte', description: 'Texturas leves, cores densas e peças para viver o agora.', cta: 'Ver coleção', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=85', likes: 286, saves: 74, shares: 21, status: 'Ativa' },
        { id: 2, storeId: 3, type: 'Novidade', tag: 'PELE EM FOCO', title: 'Um ritual de cinco minutos', description: 'Descubra os novos cuidados que chegaram à Lume.', cta: 'Conhecer ritual', image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1400&q=85', likes: 412, saves: 123, shares: 38, status: 'Ativa' },
        { id: 3, storeId: 4, type: 'Produto', tag: 'OUÇA MELHOR', title: 'Seu som, sem distrações', description: 'O novo Orbit chegou ao Pixel Lab.', cta: 'Ver produto', image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1400&q=85', likes: 198, saves: 51, shares: 12, status: 'Ativa' },
        { id: 4, storeId: 5, type: 'Evento', tag: 'MESA ABERTA', title: 'Inverno servido à mesa', description: 'Uma experiência para experimentar sem pressa.', cta: 'Reservar visita', image: 'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1400&q=85', likes: 320, saves: 92, shares: 27, status: 'Ativa' },
        { id: 5, storeId: 2, type: 'Novidade', tag: 'CASA OCA', title: 'O detalhe muda tudo', description: 'Peças que encontram espaço na sua rotina.', cta: 'Explorar peças', image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1400&q=85', likes: 164, saves: 66, shares: 18, status: 'Ativa' }
    ],
    campaigns: [
        { id: 1, name: 'Inverno em Camadas', goal: 'Aumentar descoberta', period: '01 Jun - 30 Jun', audience: 'Interessados em moda', status: 'Ativa', reach: '18.432', interactions: '4.821' },
        { id: 2, name: 'Experiência à Mesa', goal: 'Gerar intenção de visita', period: '15 Jun - 15 Jul', audience: 'Famílias e foodies', status: 'Rascunho', reach: '8.210', interactions: '1.204' },
        { id: 3, name: 'Tech para o cotidiano', goal: 'Apresentar novidades', period: '10 Jul - 31 Jul', audience: 'Interessados em tecnologia', status: 'Agendada', reach: '12.640', interactions: '2.031' }
    ],
    events: [
        { id: 1, name: 'Feira de Inverno Gruplace', date: '22 JUN', location: 'Praça central', description: 'Marcas, sabores e encontros para celebrar a estação.', status: 'Confirmado', participants: 42 },
        { id: 2, name: 'Oficina Pequenos Inventores', date: '29 JUN', location: 'Piso 1, sala 04', description: 'Uma tarde de experimentos para crianças curiosas.', status: 'Inscrições abertas', participants: 12 },
        { id: 3, name: 'Noite do Cinema', date: '06 JUL', location: 'Cine Aurora', description: 'Sessão especial com conversa depois do filme.', status: 'Em breve', participants: 86 }
    ]
};

const extraCategories = ['Moda', 'Beleza', 'Tecnologia', 'Casa', 'Gastronomia', 'Esportes', 'Infantil', 'Entretenimento', 'Serviços'];
for (let index = seedData.stores.length + 1; index <= 15; index += 1) {
    const category = extraCategories[(index - 1) % extraCategories.length];
    seedData.stores.push({ id: index, name: `${category} ${String(index).padStart(2, '0')}`, category, floor: `Piso ${(index % 3) + 1}`, followers: 420 + index * 31, description: `Uma seleção especial de ${category.toLowerCase()} para descobrir no shopping.`, color: ['#d5e0ff', '#f1cfbd', '#d4eadf'][index % 3], logo: `G${index}` });
}
for (let index = seedData.products.length + 1; index <= 30; index += 1) {
    const store = seedData.stores[(index - 1) % seedData.stores.length];
    seedData.products.push({ id: index, storeId: store.id, name: `${store.category} descoberta ${index}`, category: store.category, price: `R$ ${90 + index * 11}`, image: `https://images.unsplash.com/photo-${['1523275335684-37898b6baf30', '1494438639946-1ebd1d20bf85', '1515372039744-b8f02a3ae446'][index % 3]}?auto=format&fit=crop&w=1000&q=80`, status: 'Disponível', description: `Uma escolha da curadoria ${store.name}.` });
}
for (let index = seedData.publications.length + 1; index <= 30; index += 1) {
    const store = seedData.stores[(index - 1) % seedData.stores.length];
    seedData.publications.push({ id: index, storeId: store.id, type: ['Novidade', 'Produto', 'Lançamento'][index % 3], tag: 'DESCOBERTA GRUPLACE', title: `${store.name}: uma nova descoberta`, description: `Veja o que chegou e encontre seu próximo motivo para visitar.`, cta: 'Explorar agora', image: `https://images.unsplash.com/photo-${['1441986300917-64674bd600d8', '1445205170230-053b83016050', '1556742049-0cfed4f6a45d'][index % 3]}?auto=format&fit=crop&w=1400&q=80`, likes: 40 + index * 9, saves: 12 + index * 2, shares: index, status: 'Ativa' });
}
for (let index = seedData.campaigns.length + 1; index <= 8; index += 1) seedData.campaigns.push({ id: index, name: `Campanha ${index} · Descobertas`, goal: 'Aumentar descoberta', period: '01 Jul - 31 Jul', audience: 'Comunidade Gruplace', status: index % 2 ? 'Ativa' : 'Agendada', reach: formatSeedNumber(5000 + index * 700), interactions: formatSeedNumber(600 + index * 110) });
for (let index = seedData.events.length + 1; index <= 8; index += 1) seedData.events.push({ id: index, name: `Experiência Gruplace ${index}`, date: `${10 + index} JUL`, location: `Piso ${index % 3 + 1}`, description: 'Uma experiência para aproximar pessoas, marcas e espaço.', status: 'Em breve', participants: 20 + index * 8 });

function formatSeedNumber(value) { return new Intl.NumberFormat('pt-BR').format(value); }

const state = {
    ...JSON.parse(JSON.stringify(seedData)),
    currentRole: 'visitor', currentUser: null, selectedShopping: 1, interests: ['Moda', 'Gastronomia'],
    followedStores: [], favorites: [], likedPublications: [], interactions: [], activeFilter: 'Para você', lastCreatedPublication: null
};

function getStore(id) { return state.stores.find(store => store.id === Number(id)); }
function getProduct(id) { return state.products.find(product => product.id === Number(id)); }
function getPublication(id) { return state.publications.find(publication => publication.id === Number(id)); }
function getShopping() { return state.shoppings.find(shopping => shopping.id === Number(state.selectedShopping)); }
function formatNumber(value) { return new Intl.NumberFormat('pt-BR').format(value); }
