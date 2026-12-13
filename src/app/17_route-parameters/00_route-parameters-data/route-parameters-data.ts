import type { RouteLesson } from '../00_route-parameters-models/route-lesson-model';

export const routeLessons: readonly RouteLesson[] = [
  {
    id: 1,
    name: 'Read a parameter with ActivatedRoute',
    description: 'Read the active route ID and use it to identify the requested lesson.',
    detail:
      "The route declares a dynamic :id segment. Inject ActivatedRoute and read paramMap.get('id'); for /home/route-parameter-lessons/1, Angular returns the string '1'.",
  },
  {
    id: 2,
    name: 'Navigate between parameter values',
    description: 'Change the ID with Router.navigate while staying on the detail route.',
    detail:
      'When the URL changes from one lesson ID to another, Angular can reuse the detail component. Subscribe to paramMap (or use its observable) so the displayed lesson updates when the parameter changes.',
  },
  {
    id: 3,
    name: 'Render nested child routes',
    description: 'Show a child page inside the parent detail page with RouterOutlet.',
    detail:
      'Declare child paths under the parameterized route and add RouterOutlet to the parent template. Angular renders the selected child component at that outlet.',
  },
  {
    id: 4,
    name: 'Share a deep link',
    description: 'Open or share a lesson directly using its URL.',
    detail:
      'Because the lesson ID is part of the URL, /home/route-parameter-lessons/4 opens the same detail directly, including after a refresh. Check for unknown IDs and show a useful fallback.',
  },
  {
    id: 5,
    name: 'Keep the parent ID in a child route',
    description: 'Navigate to nested content without losing the parent lesson ID.',
    detail:
      'A URL such as /home/route-parameter-lessons/5/test-one keeps the parent ID while activating a child route. A child that needs the ID can read the parent route parameters.',
  },
];
