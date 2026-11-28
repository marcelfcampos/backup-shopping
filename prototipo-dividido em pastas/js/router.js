const Router = {
    go(path) { window.location.hash = path.startsWith('#') ? path : `#${path}`; },
    current() { return window.location.hash.slice(1) || '/splash'; },
    parse() { const parts = this.current().split('/').filter(Boolean); return { area: parts[0] || 'splash', page: parts[1] || null, id: parts[2] || null }; }
};
