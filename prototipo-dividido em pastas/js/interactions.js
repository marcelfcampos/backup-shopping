function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove('show'), 2500);
}

function requireAccount(action) {
    if (state.currentRole === 'visitor') {
        const okay = window.confirm(`Crie sua conta para ${action}.\n\nCadastre-se gratuitamente para salvar conteúdos, seguir lojas e personalizar sua experiência.`);
        if (okay) Router.go('/login/consumer');
        return false;
    }
    return true;
}

function toggleLike(publicationId) {
    const publication = getPublication(publicationId);
    if (!publication || !requireAccount('continuar')) return;
    const liked = state.likedPublications.includes(publication.id);
    publication.likes += liked ? -1 : 1;
    state.likedPublications = liked ? state.likedPublications.filter(id => id !== publication.id) : [...state.likedPublications, publication.id];
    state.interactions.push({ type: liked ? 'unlike' : 'like', publicationId, timestamp: Date.now() });
    render();
    showToast(liked ? 'Curtida removida' : 'Publicação curtida');
}

function toggleSave(publicationId) {
    if (!requireAccount('salvar este conteúdo')) return;
    const saved = state.favorites.includes(`publication-${publicationId}`);
    state.favorites = saved ? state.favorites.filter(item => item !== `publication-${publicationId}`) : [...state.favorites, `publication-${publicationId}`];
    state.interactions.push({ type: saved ? 'unsave' : 'save', publicationId, timestamp: Date.now() });
    render();
    showToast(saved ? 'Removido dos favoritos' : 'Salvo nos favoritos');
}

function toggleFollow(storeId) {
    if (!requireAccount('seguir esta loja')) return;
    const following = state.followedStores.includes(Number(storeId));
    state.followedStores = following ? state.followedStores.filter(id => id !== Number(storeId)) : [...state.followedStores, Number(storeId)];
    state.interactions.push({ type: following ? 'unfollow' : 'follow', storeId, timestamp: Date.now() });
    render();
    showToast(following ? 'Loja deixou de ser seguida' : 'Agora você segue esta loja');
}

function sharePublication() { navigator.clipboard?.writeText(window.location.href); showToast('Link copiado para compartilhar'); }
function goBack() { window.history.length > 1 ? window.history.back() : Router.go('/consumer/feed'); }
