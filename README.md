# shreedharj.github.io

Personal site, built with Jekyll and deployed by GitHub Pages from `main`.

## Run locally

```bash
export PATH="/opt/homebrew/opt/ruby@3.3/bin:$PATH"
bundle exec jekyll serve --livereload
```

Open <http://localhost:4000>. Restart the server after editing `_config.yml`.

## Editing content

| To change            | Edit                          |
| -------------------- | ----------------------------- |
| Name, title, email   | `_config.yml`                 |
| About and interests  | `index.md`                    |
| Publications         | `_data/publications.yml`      |
| News                 | `_data/news.yml`              |
| Activities           | `_data/activities.yml`        |
| Profile icon links   | `_data/links.yml`             |
| Blog posts           | `_blogs/*.md`                 |

## Structure

```
_config.yml          site settings
index.md             home page text
blog.html            blog index
_blogs/              blog posts (layout: post)
_data/               content as YAML
_layouts/
  base.html          <html> shell shared by every page
  homepage.html      profile column + content sections
  blog.html          blog index
  post.html          single post
_includes/           head, profile, publications, news, activities, ...
_sass/
  _tokens.scss       colours and fonts as CSS variables (light + dark)
  _base.scss         element defaults
  _home.scss, _publications.scss, _news.scss, _blog.scss, _theme-toggle.scss
assets/
  css/main.scss      imports the partials above
  js/                theme.js, publications.js, news.js, post.js
  img/               profile, favicon, publications/, blog/
```

Colours are never written directly in component styles; add or change them in
`_sass/_tokens.scss`.

## Acknowledgements

Originally based on [yaoyao-liu/minimal-light](https://github.com/yaoyao-liu/minimal-light),
with publication styling adapted from [al-folio](https://github.com/alshedivat/al-folio).
