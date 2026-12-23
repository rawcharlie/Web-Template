# WebCraft template design and review

Apply these standards to every website template and page in this folder.

## Before building

- Review the registry, UI, forms, navigation, feedback and section source. Check props, variants, interaction states and existing examples before choosing components.
- Plan the visitor's main task, the information needed to make a decision and the next action. Use only sections that support that journey.
- Reuse existing components. Extend props, variants or styling compatibly when needed. Add a component only for a new interaction or visual structure.

## Design

- Give each family a distinct identity. Within a family, share navigation, footer, typography, colors, spacing, corners, button styles and interaction patterns.
- Use clear hierarchy, balanced proportions, deliberate whitespace and realistic, editable content. Give imagery an appropriate crop and meaningful placement. Avoid empty image boxes, implementation instructions and repetitive card grids.
- Use shadows, gradients, decoration and motion sparingly. Respect reduced motion. Keep preview and simulation notices next to the affected action.
- Keep links, controls and forms usable by keyboard and touch. Check focus, validation, wrapping, stacking and navigation in narrow and wide containers.

## Review before delivery

1. As a UI designer, inspect rendered mobile, tablet and desktop pages. Check type, contrast, spacing, alignment, illustrations and consistency.
2. As a UX designer, follow the main journey from navigation through the call to action. Verify destinations, form feedback and any simulated behavior.
3. As a frontend engineer, check reuse, dependency paths, responsive behavior and exports. Verify the library preview, Studio and downloaded project. Run the project tests, lint and production build.

Correct unfinished layouts, duplicated controls and interaction failures before delivery. Report anything that could not be verified.
