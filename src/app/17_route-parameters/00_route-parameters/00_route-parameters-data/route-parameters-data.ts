import type { RouteLesson } from '../00_route-parameters-models/route-lesson-model';

export const routeLessons: readonly RouteLesson[] = [
  {
    id: 1,
    name: 'Read a parameter with ActivatedRoute',
    description: 'Read the active route ID and use it to identify the requested lesson.',
  },
  {
    id: 2,
    name: 'Navigate between parameter values',
    description: 'Change the ID with Router.navigate while staying on the detail route.',
  },
  {
    id: 3,
    name: 'Render nested child routes',
    description: 'Show a child page inside the parent detail page with RouterOutlet.',
  },
  {
    id: 4,
    name: 'Share a deep link',
    description: 'Open or share a lesson directly using its URL.',
  },
  {
    id: 5,
    name: 'Keep the parent ID in a child route',
    description: 'Navigate to nested content without losing the parent lesson ID.',
  },
];
