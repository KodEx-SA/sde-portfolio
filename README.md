# Ashley K Motsie - Portfolio

This is the cleaned first-pass source snapshot of the portfolio project.

## Project structure

- `frontend/` - Next.js 16, React 19, TypeScript and Tailwind CSS 4 portfolio.
- `backend/` - Node.js/TypeScript API used by the portfolio, including the Smith assistant knowledge base.

## Run locally

### Frontend

```bash
cd frontend
yarn install
yarn dev
```

### Backend

```bash
cd backend
yarn install
yarn dev
```

Check each package's scripts and environment requirements before running. Create local environment files from your own service credentials; secret environment files are intentionally excluded from this archive.

## First-pass updates

- Updated the site's canonical URL and metadata to `https://ashleydevhub.vercel.app`.
- Reworked the hero and about copy to reflect the current professional profile.
- Replaced the outdated experience timeline with the four roles listed in the profile.
- Reorganised the skills section to match the supplied skills inventory and removed unsupported experience/project counters.
- Rebuilt the project list around the projects in the supplied profile; unverified source/demo links are omitted.
- Updated contact details, footer wording and the education/certifications section.
- Removed the stale resume download because the archive did not contain a current CV; add the updated PDF before restoring that button.
- Reworked Smith's knowledge base to remove outdated roles, unsupported production claims and unverified technologies.

## Important

This is a content and consistency pass, not yet a completed visual redesign. Dependencies, generated `.next` output, `node_modules`, and local environment files are excluded to keep the source archive portable and avoid sharing secrets. The TypeScript/TSX files passed a syntax-transpilation check; a full Next.js build and runtime test still need to be run after dependencies and local environment variables are configured.
