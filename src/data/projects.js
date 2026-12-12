const CARD_COLORS = ['v4-card-teal', 'v4-card-blue', 'v4-card-red', 'v4-card-green'];

function safeWebsite(value) {
    if (!value) return '';
    try {
        const url = new URL(value.startsWith('http') ? value : `https://${value}`);
        return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
    } catch { return ''; }
}

export async function fetchProjects() {
    const repos = [];
    for (let page = 1; page <= 5; page++) {
        const response = await fetch(`https://api.github.com/users/kuberbassi/repos?per_page=100&sort=updated&page=${page}`, { headers: { Accept: 'application/vnd.github+json' } });
        if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
        const data = await response.json();
        if (!Array.isArray(data)) throw new Error('Unexpected GitHub response');
        repos.push(...data);
        if (data.length < 100) break;
    }
    return repos.filter(repo => !repo.fork && !repo.archived && !repo.disabled).map((repo, i) => ({
        title: repo.name,
        desc: repo.description || 'Explore this project on GitHub.',
        language: repo.language || 'Repository',
        github: repo.html_url,
        link: safeWebsite(repo.homepage),
        projectId: repo.name,
        stat: repo.language || 'Project',
        version: `${repo.stargazers_count} stars`,
        cardClass: CARD_COLORS[i % CARD_COLORS.length],
    }));
}
