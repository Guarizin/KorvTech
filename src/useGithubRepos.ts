import { useEffect, useState } from 'react';

export interface Repo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
  updated_at: string;
}

interface UseGithubReposReturn {
  repos: Repo[];
  loading: boolean;
  error: string | null;
}

export function useGithubRepos(username: string): UseGithubReposReturn {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchRepos() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`,
          {
            headers: {
              Accept: 'application/vnd.github.mercy-preview+json',
            },
          }
        );

        if (!response.ok) {
          throw new Error(`Erro ao buscar repositórios: ${response.status}`);
        }

        const data: Repo[] = await response.json();

        // Filtra forks e ordena por data de atualização
        const filtered = data
          .filter((repo: any) => !repo.fork)
          .sort(
            (a, b) =>
              new Date(b.updated_at).getTime() -
              new Date(a.updated_at).getTime()
          );

        setRepos(filtered);
      } catch (err) {
        console.error(err);
        setError(err instanceof Error ? err.message : 'Erro desconhecido');
      } finally {
        setLoading(false);
      }
    }

    fetchRepos();
  }, [username]);

  return { repos, loading, error };
}
