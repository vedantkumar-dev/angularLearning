Build a full-featured Task Manager/Kanban app with an admin dashboard and public view, which forces use of Angular routing, guards, HTTP interceptors, feature modules, reactive forms, and RxJS while strengthening responsive HTML/CSS with Grid/Flexbox layouts and accessible components. This single capstone will cover authentication, CRUD workflows, validation, and dashboard UI patterns that map directly to real-world Angular expectations.
Project idea
	•	A Kanban-style task manager with workspaces, boards, lists, and cards, plus an admin area for users/roles, activity logs, and settings to exercise end‑to‑end Angular features and modern responsive UI.
	•	Reference a modern Angular portfolio app repo for structure and visual inspiration (Material, routing, testing) while building from scratch to learn fundamentals properly.
Angular concepts to apply
	•	Feature modules and lazy loading: split app into auth, boards, admin, and shared modules to practice modular design and route-level loading boundaries.
	•	Router setup with forRoot/forChild and common router tasks: define app routes, nested routes for boards/:id, and child routes for admin sections to keep router state clean.
	•	Route guards: protect boards and admin routes using CanActivate/CanActivateChild and a canDeactivate guard for unsaved forms to mirror production access patterns.
	•	HTTP interceptors: add auth token, handle 401 redirects, log/measure timing, and optionally cache GETs to centralize cross-cutting concerns.
	•	Reactive forms: implement board/card creation/edit forms with strong typing, custom validators, and dynamic forms for field configs (e.g., labels, due dates).
	•	Validation UX: show inline errors and disabled states for invalid submissions across both reactive and template-driven examples to compare approaches.
	•	RxJS and signals interop: model board streams, live search, and filters with Observables, and expose UI state using toSignal for ergonomic template binding.
	•	Style guide practices: keep components UI-focused, move logic to services, and prefer class/style bindings over NgClass/NgStyle for clarity and performance.
	•	Bootstrapping and app structure: organize providers and imports at root to keep startup clean and scalable as features grow.
HTML/CSS goals
•	Responsive layout with CSS Grid for the board and Flexbox for lanes/cards so columns wrap and resize fluidly without excessive media queries.
	•	Practice Grid/Flex properties for alignment, gaps, and auto-fit/auto-fill to build adaptive multi-column boards and card galleries efficiently.
	•	Follow accessible HTML patterns, semantic structure, and keyboard-friendly interactions while using class/style bindings for stateful styling.
Suggested milestones
	•	Week 1: Shell, routing, feature modules, auth pages, basic guards, and interceptor scaffolding to establish the spine of navigation and security.
	•	Week 2: Boards CRUD with reactive forms, validation messages, and list/card entities wired via services using HttpClient plus typed forms for safety.
	•	Week 3: Admin area (users/roles), canDeactivate on edit pages, and HTTP interceptor enhancements for errors/loading indicators and logging.
	•	Week 4: UI polish with CSS Grid/Flex patterns, responsive breakpoints minimized via auto-fit grids, and refactors per the Angular style guide to solidify maintainability.
Portfolio-ready extras
	•	A concise dashboard landing page summarizing counts, recent activity, and quick actions to demonstrate component composition and data fetching patterns cleanly.
	•	Visual and structural inspiration from a modern Angular portfolio repo (Material, layouts, and testing setup), while ensuring code is authored independently to cement understanding.
If preferred, the same scope can be implemented as an e‑commerce admin plus storefront to practice the identical Angular stack and responsive UI mechanics with product/catalog flows instead of boards/cards.