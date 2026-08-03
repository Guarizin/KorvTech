import { ExternalLink, Star, GitFork } from 'lucide-react';
import { useGithubRepos } from './useGithubRepos';

interface GithubProjectsProps {
  username: string;
}

const languageColors: Record<string, string> = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Python: '#3572A5',
  Java: '#b07219',
  PHP: '#4F5D95',
  'C#': '#178600',
  C: '#555555',
  'C++': '#f34b7d',
  Ruby: '#701516',
  Go: '#00ADD8',
  Vue: '#41b883',
  Shell: '#89e051',
};

// Ícone do GitHub em SVG (evita conflito de nomes)
function GithubIcon({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.35-1.29-1.71-1.29-1.71-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.72 1.27 3.38.97.1-.75.4-1.27.73-1.56-2.55-.29-5.24-1.28-5.24-5.71 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.19 1.18a11.09 11.09 0 0 1 5.8 0c2.22-1.49 3.19-1.18 3.19-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.44-2.7 5.41-5.27 5.7.41.35.78 1.05.78 2.11v3.13c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
    </svg>
  );
}

export default function GithubProjects({ username }: GithubProjectsProps) {
  const { repos, loading, error } = useGithubRepos(username);

  if (loading) {
    return (
      <div className="github-loading">
        <div className="loading-spinner" />
        <p>Carregando projetos do GitHub...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="github-error">
        <p>Não consegui carregar os projetos agora. 😕</p>
        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noreferrer"
          className="btn"
        >
          <GithubIcon size={18} />
          Ver no GitHub
        </a>
      </div>
    );
  }

  if (repos.length === 0) {
    return (
      <div className="github-error">
        <p>Nenhum projeto público encontrado ainda.</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid cards-3">
        {repos.map((repo) => (
          <article className="github-card" key={repo.id}>
            <div className="github-card-top">
              <div className="github-card-icon">
                <GithubIcon size={22} />
              </div>
              <div className="github-card-stats">
                {repo.stargazers_count > 0 && (
                  <span title="Estrelas">
                    <Star size={14} />
                    {repo.stargazers_count}
                  </span>
                )}
                {repo.forks_count > 0 && (
                  <span title="Forks">
                    <GitFork size={14} />
                    {repo.forks_count}
                  </span>
                )}
              </div>
            </div>

            <h3 className="github-card-title">{repo.name}</h3>

            <p className="github-card-desc">
              {repo.description || 'Projeto sem descrição.'}
            </p>

            {repo.topics && repo.topics.length > 0 && (
              <div className="github-card-topics">
                {repo.topics.slice(0, 3).map((topic) => (
                  <span key={topic} className="github-topic">
                    {topic}
                  </span>
                ))}
              </div>
            )}

            <div className="github-card-footer">
              {repo.language && (
                <span className="github-language">
                  <span
                    className="github-language-dot"
                    style={{
                      background: languageColors[repo.language] || '#8b949e',
                    }}
                  />
                  {repo.language}
                </span>
              )}

              <div className="github-card-links">
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="github-link"
                  title="Ver código no GitHub"
                >
                  <GithubIcon size={16} />
                </a>
                {repo.homepage && (
                  <a
                    href={repo.homepage}
                    target="_blank"
                    rel="noreferrer"
                    className="github-link"
                    title="Ver site no ar"
                  >
                    <ExternalLink size={16} />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="github-cta">
        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noreferrer"
          className="btn btn-secondary"
        >
          <GithubIcon size={18} />
          Ver todos no GitHub
        </a>
      </div>
    </>
  );
}
