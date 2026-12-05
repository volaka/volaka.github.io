export interface Project {
  name: string;
  description: string;
  tech: string[];
  repo: string;
  docs?: string;
  install?: string;
}

export const projects: Project[] = [
  {
    name: 'BrewNotifier',
    description: 'A macOS menu bar app that tracks outdated Homebrew packages and upgrades them from the menu.',
    tech: ['Swift'],
    repo: 'https://github.com/volaka/macos-homebrew-plugin',
    docs: '/macos-homebrew-plugin/',
    install: 'brew install volaka/tap/brewnotifier',
  },
  {
    name: 'Notekeeper',
    description: 'A desktop Markdown note-taking app. Notes stay as plain files in a folder you choose.',
    tech: ['Tauri', 'React', 'TipTap'],
    repo: 'https://github.com/volaka/notekeeper',
    docs: '/notekeeper/',
    install: 'brew install volaka/tap/notekeeper',
  },
  {
    name: 'MenuStats',
    description: 'CPU, memory, network and battery stats in a small macOS menu bar panel.',
    tech: ['Swift'],
    repo: 'https://github.com/volaka/macos-stats-utility',
  },
];
