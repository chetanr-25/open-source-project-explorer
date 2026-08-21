# Open Source Project Explorer

### About
Open Source Project Explorer is a modern, responsive web application built with Next.js that helps developers explore, search, filter, and bookmark real open-source repositories. The application makes it easy for developers to find their next repository to contribute to based on domain, difficulty level, and technology stack.

### Features
* **Live Search**: Fast, dynamic search across repository name, description, and technologies.
* **Granular Filtering**: Filter repositories by domain (e.g. Web Development, Backend, AI/ML, DevOps, Mobile), difficulty levels (Beginner, Intermediate, Advanced), "Beginner Friendly" status, and "Good First Issue" availability.
* **Persistent Bookmarks**: Save/bookmark repositories of interest with local persistence using localStorage so that your bookmarks survive page reloads.
* **Responsive Grid Layout**: Desktop, tablet, and mobile-friendly layouts with intuitive dark-theme design.
* **Dynamic Sorting**: Sort repositories by star counts, alphabetical name, or recently added dates.

### Tech Stack
* **Framework**: Next.js 15 (App Router)
* **Library**: React 19 (functional components, hooks)
* **Styling**: Tailwind CSS v4 & Vanilla CSS
* **Persistence**: Client-side localStorage

### Getting Started
To get the project running locally:

1. Clone the repository
2. Navigate into the directory and install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Screenshots
* **Home Page**: ![Home Page](./screenshots/home.png)
* **Projects Listing**: ![Projects Listing](./screenshots/projects.png)
* **Project Details**: ![Project Details](./screenshots/details.png)
* **Bookmarked Projects**: ![Saved Projects](./screenshots/saved.png)

### Live Demo
Live Demo: https://open-source-project-explorer-beta.vercel.app/

### What I Learned
During the development of this project, I gained hands-on experience using the Next.js 15 App Router. Managing client state alongside dynamic client-side filtering and search logic in a single-page list application was highly intuitive. Implementing client-side persistent storage helpers (with proper server-side rendering guards to avoid hydration mismatches) helped reinforce React hydration safety patterns. Finally, building components like `BookmarkButton` with nested event handling constraints (`stopPropagation`) reinforced good event propagation practices in React.
# open-source-project-explorer
