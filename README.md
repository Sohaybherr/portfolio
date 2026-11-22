# Sohayb — Personal Portfolio

A responsive portfolio presenting my computer engineering interests, technical skills, applications, and academic projects.

## Project Highlights

- **Weather Forecast Client:** Python geocoding and forecast retrieval, environment-based API configuration, and isolated tests.
- **375Scores:** React frontend and Express/PostgreSQL API for football information.
- **Academic collection:** fourteen projects and exercises in algorithms, machine learning, Java, formal languages, web development, scientific computing, and embedded control.

The portfolio also presents existing work in networking, authentication, and frontend development. Private source repositories are explicitly labelled; visitors can request access through the contact section.

## Implementation

| File | Purpose |
| --- | --- |
| `index.html` | Profile, skills, project catalogue, and contact details |
| `style.css` | Responsive layout and dark/light presentation |
| `script.js` | Theme preference, smooth scrolling, and back-to-top control |
| `img/` | Profile image and favicon |

## Local Preview

No build step or package installation is required.

```sh
python -m http.server 8000
```

Open `http://localhost:8000`. The page uses a Google Fonts stylesheet with local system-font fallbacks.

## Publication

The site is hosted on GitHub Pages. The current repository configuration publishes through the branch-based Pages build. A GitHub Actions workflow is also included as an alternative; using it requires selecting GitHub Actions as the Pages source in the repository settings.

Portfolio: https://sohaybherr.github.io/portfolio/
