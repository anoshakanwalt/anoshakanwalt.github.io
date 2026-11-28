import type { ProjectStatus } from '@/data/portfolio';

export function statusLabel(status: ProjectStatus): string {
  switch (status) {
    case 'completed':
      return 'Completed';
    case 'in-progress':
      return 'In Progress';
    case 'planned':
      return 'Planned';
  }
}

export function statusClasses(status: ProjectStatus): string {
  switch (status) {
    case 'completed':
      return 'text-emerald-300 border-emerald-400/30 bg-emerald-400/5';
    case 'in-progress':
      return 'text-lavender-200 border-lavender-400/30 bg-lavender-400/5';
    case 'planned':
      return 'text-bone-300 border-bone-400/20 bg-bone-400/5';
  }
}
