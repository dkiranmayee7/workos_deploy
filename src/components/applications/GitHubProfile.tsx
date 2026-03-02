"use client";

import {
  IconBrandGithub,
  IconStar,
  IconGitFork,
  IconExternalLink,
} from "@tabler/icons-react";

interface GitHubRepo {
  id: string;
  repoName: string;
  description?: string | null;
  stars: number;
  forks: number;
  language?: string | null;
  url: string;
}

interface GitHubProfileProps {
  repos: GitHubRepo[];
  githubUsername: string;
}

const languageColors: Record<string, string> = {
  JavaScript: "bg-yellow-400",
  TypeScript: "bg-blue-500",
  Python: "bg-green-500",
  Java: "bg-orange-500",
  Go: "bg-cyan-500",
  Rust: "bg-orange-600",
  Ruby: "bg-red-500",
  PHP: "bg-purple-500",
  "C++": "bg-pink-500",
  C: "bg-gray-500",
  "C#": "bg-purple-600",
  Swift: "bg-orange-400",
  Kotlin: "bg-purple-400",
  Dart: "bg-blue-400",
  HTML: "bg-orange-500",
  CSS: "bg-blue-600",
  Shell: "bg-green-600",
  default: "bg-gray-400",
};

export function GitHubProfile({ repos, githubUsername }: GitHubProfileProps) {
  if (repos.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <IconBrandGithub className="h-8 w-8 mx-auto mb-2 text-gray-300" />
        <p>No repositories synced</p>
        <a
          href={`https://github.com/${githubUsername}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-[#800020] hover:underline mt-2 inline-block"
        >
          View GitHub Profile
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
          <IconBrandGithub className="h-4 w-4" />
          GitHub Repositories
        </h3>
        <a
          href={`https://github.com/${githubUsername}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-gray-500 hover:text-[#800020] flex items-center gap-1 transition-colors"
        >
          View all
          <IconExternalLink className="h-3 w-3" />
        </a>
      </div>
      <div className="space-y-2">
        {repos.map((repo) => (
          <a
            key={repo.id}
            href={repo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition-colors group"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <div className="font-medium text-gray-900 group-hover:text-[#800020] transition-colors text-sm truncate">
                  {repo.repoName}
                </div>
                {repo.description && (
                  <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">
                    {repo.description}
                  </p>
                )}
              </div>
              <IconExternalLink className="h-4 w-4 text-gray-300 group-hover:text-gray-500 flex-shrink-0" />
            </div>
            <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
              {repo.language && (
                <span className="flex items-center gap-1">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      languageColors[repo.language] || languageColors.default
                    }`}
                  />
                  {repo.language}
                </span>
              )}
              <span className="flex items-center gap-1">
                <IconStar className="h-3.5 w-3.5" />
                {repo.stars}
              </span>
              <span className="flex items-center gap-1">
                <IconGitFork className="h-3.5 w-3.5" />
                {repo.forks}
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
