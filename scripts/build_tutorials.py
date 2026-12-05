#!/usr/bin/env python3
"""Build the offline tutorial pages and example projects from */course.json."""
import html
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ORDER = ['javaScript', 'java', 'scss', 'nodeJs', 'expressJs', 'reactJs', 'nextJs', 'mongodb', 'mysql', 'springBoot']


def esc(value):
    return html.escape(str(value), quote=True)


def course_icon(course, root=False, size=''):
    prefix = 'assets' if root else '../assets'
    return f'<span class="course-mark {esc(size)}" aria-hidden="true"><img src="{prefix}/icons/{esc(course["folder"])}.svg" alt="" width="32" height="32"></span>'


def code_block(label, code, language='text', file_link=None):
    source = f'<a href="{esc(file_link)}">View source file</a>' if file_link else ''
    return f'''<div class="code-block"><div class="code-label"><span>{esc(label)}</span>
    <div>{source}<span class="code-language">{esc(language)}</span><button class="copy-button js-only" type="button" aria-label="Copy {esc(label)}">Copy</button></div></div>
    <pre tabindex="0" aria-label="{esc(label)} code"><code class="language-{esc(language)}">{esc(code.rstrip())}</code></pre></div>'''


def head(title, description, root=False):
    return f'''<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="{esc(description)}">
  <meta name="color-scheme" content="light">
  <title>{esc(title)} · Learning Fieldnotes</title>
  <link rel="icon" href="{'assets' if root else '../assets'}/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="style.css">
  <script src="{'assets' if root else '../assets'}/tutorial.js" defer></script>
</head>'''


def header(root=False):
    home = 'index.html' if root else '../index.html'
    return f'''<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header"><div class="header-inner">
  <a class="brand" href="{home}" aria-label="Learning Fieldnotes home"><span class="brand-symbol" aria-hidden="true">&lt;/&gt;</span><span>learning<span class="brand-detail"> / fieldnotes</span></span></a>
  <nav aria-label="Main navigation"><a href="{home}#courses">All tutorials</a><a href="{home}#learning-path">Learning paths</a><span class="offline-label">Built for practice</span></nav>
</div></header>'''


def footer(root=False):
    return f'''<footer class="site-footer"><span>Learning Fieldnotes</span><span>Read. Run. Change something. Repeat.</span><a href="{'README.md' if root else '../README.md'}">Repository guide</a></footer>
<div id="announcement" class="sr-only" role="status" aria-live="polite"></div>'''


LEVELS = ('Foundation', 'Intermediate', 'Advanced')


def lab_link(block, number):
    if block.get('file'):
        return f'examples/{block["file"]}'
    if block.get('path'):
        return f'labs/lesson-{number:02d}/{block["path"]}'
    return None


def indexed_lessons(course, sidebar=False):
    rows = []
    previous = None
    for number, lesson in enumerate(course['modules'], 1):
        level = lesson.get('level', 'Foundation')
        if level != previous:
            rows.append(f'<li class="index-stage" data-index-stage="{esc(level)}">{esc(level)}</li>')
            previous = level
        if sidebar:
            rows.append(f'<li><a href="#lesson-{number:02d}" data-toc="{number}" data-level="{esc(level)}"><span class="toc-number">{number:02d}</span><span>{esc(lesson["title"])}</span><span class="toc-done" aria-label="Completed" hidden>✓</span></a></li>')
        else:
            kind = 'Project' if lesson.get('project') else level
            rows.append(f'<li><a href="#lesson-{number:02d}"><span class="curriculum-number">{number:02d}</span><span><strong>{esc(lesson["title"])}</strong><small>{esc(lesson["goal"])}</small></span><span class="lesson-kind">{esc(kind)}</span></a></li>')
    return ''.join(rows)


def stage_links(course):
    links = []
    for level in LEVELS:
        numbers = [i for i, lesson in enumerate(course['modules'], 1) if lesson.get('level', 'Foundation') == level]
        if numbers:
            links.append(f'<a href="#stage-{level.lower()}"><strong>{esc(level)}</strong><span>{numbers[0]:02d}–{numbers[-1]:02d}</span></a>')
    return '<nav class="stage-links" aria-label="Curriculum stages">' + ''.join(links) + '</nav>'


def course_lessons(course):
    sections = []
    previous = None
    for number, lesson in enumerate(course['modules'], 1):
        level = lesson.get('level', 'Foundation')
        if level != previous:
            sections.append(f'<div class="stage-heading" id="stage-{level.lower()}"><p class="eyebrow">{esc(level)} stage</p><h2>{esc(level)} modules</h2></div>')
            previous = level
        sections.append(lesson_html(course, lesson, number))
    return ''.join(sections)


def lesson_html(course, lesson, number):
    anchor = f'lesson-{number:02d}'
    blocks = ''.join(code_block(b['label'], b['code'], b['language'], lab_link(b, number)) for b in lesson['blocks'])
    references = ''.join(f'<li><a href="{esc(url)}">{esc(title)}</a></li>' for title, url in lesson.get('references', []))
    reference_html = f'<div class="lesson-references"><h3>Read further</h3><ul>{references}</ul></div>' if references else ''
    lab_html = f'<p class="lab-download"><a href="labs/lesson-{number:02d}/README.md">Open this lesson’s lab guide and source files</a></p>' if any(b.get('path') for b in lesson['blocks']) else ''
    walkthrough = ''.join(f'<li>{esc(item)}</li>' for item in lesson['walkthrough'])
    solution = f'<details class="solution"><summary>Check your approach</summary><p>{esc(lesson["solution"])}</p></details>'
    nav = []
    if number > 1:
        nav.append(f'<a href="#lesson-{number-1:02d}">Previous lesson</a>')
    if number < len(course['modules']):
        nav.append(f'<a href="#lesson-{number+1:02d}">Next: {esc(course["modules"][number]["title"])}</a>')
    else:
        nav.append('<a href="#next-steps">Continue learning</a>')
    return f'''<section class="lesson" id="{anchor}" data-lesson="{number}" aria-labelledby="{anchor}-title">
  <div class="lesson-heading"><span class="lesson-number">{number:02d}</span><div><p class="eyebrow">Lesson {number} of {len(course['modules'])} · {esc(lesson.get("level", "Foundation"))}</p><h2 id="{anchor}-title">{esc(lesson['title'])}</h2></div></div>
  <p class="lesson-goal">{esc(lesson['goal'])}</p>
  <p>{esc(lesson['explanation'])}</p>
  {blocks}
  {lab_html}
  <h3>How the code works</h3><ol class="walkthrough">{walkthrough}</ol>
  <h3>Run it</h3>{code_block('Run instructions', lesson['run'], 'shell / instructions')}
  <div class="expected"><h3>Expected result</h3><pre>{esc(lesson['output'])}</pre></div>
  <aside class="pitfall"><strong>Watch for this</strong><p>{esc(lesson['pitfall'])}</p></aside>
  <div class="exercise"><p class="eyebrow">Your turn</p><h3>Make one change</h3><p>{esc(lesson['exercise'])}</p>{solution}</div>
  {reference_html}
  <div class="lesson-end"><label class="completion js-only"><input type="checkbox" data-complete="{number}"> Mark lesson complete</label><nav aria-label="Lesson {number} navigation">{' '.join(nav)}</nav></div>
</section>'''


def build_course(course):
    folder = ROOT / course['folder']
    total = len(course['modules'])
    toc = indexed_lessons(course, sidebar=True)
    curriculum = indexed_lessons(course)
    prerequisites = ''.join(f'<li>{esc(p)}</li>' for p in course['prerequisites'])
    sources = ''.join(f'<li><a href="{esc(url)}" rel="noreferrer">{esc(title)}</a></li>' for title, url in course['sources'])
    next_steps = ''.join(f'<li>{esc(p)}</li>' for p in course['next_steps'])
    source_files = []
    for number, m in enumerate(course['modules'], 1):
        for block in m['blocks']:
            if block.get('file'):
                relative = Path(block['file'])
                if relative.is_absolute() or '..' in relative.parts:
                    raise ValueError(f'Unsafe example path: {relative}')
                dest = folder / 'examples' / relative
                dest.parent.mkdir(parents=True, exist_ok=True)
                dest.write_text(block['code'])
                source_files.append(str(relative))
        lab_files = [b for b in m['blocks'] if b.get('path')]
        if lab_files:
            lab_directory = folder/'labs'/f'lesson-{number:02d}'
            lab_directory.mkdir(parents=True, exist_ok=True)
            source_links = []
            for block in lab_files:
                relative = Path(block['path'])
                if relative.is_absolute() or '..' in relative.parts:
                    raise ValueError(f'Unsafe lab path: {relative}')
                destination = lab_directory/relative
                destination.parent.mkdir(parents=True, exist_ok=True)
                destination.write_text(block['code'])
                source_links.append(f'- [{relative}]({relative})')
                if block.get('integration') == 'spring-advanced':
                    companion = folder/'advanced'/relative
                    companion.parent.mkdir(parents=True, exist_ok=True)
                    companion.write_text(block['code'])
            lab_guide = f"# {course['title']} — lesson {number:02d}: {m['title']}\n\n{m['explanation']}\n\n## Source files\n\n" + '\n'.join(source_links)
            lab_guide += f"\n\n## Environment and run instructions\n\n{m['run']}\n\n## Expected result\n\n{m['output']}\n\n## Exercise\n\n{m['exercise']}\n\n## Check your approach\n\n{m['solution']}\n\n## Watch for this\n\n{m['pitfall']}\n"
            (lab_directory/'README.md').write_text(lab_guide)
    lab_directory = folder/'labs'
    lab_directory.mkdir(exist_ok=True)
    lab_index = f"# {course['title']} lesson labs\n\nUse a separate lab directory for each example. Install only the dependencies specified by that lesson. Framework snippets may require the scaffold or prerequisites described in the lab guide.\n\n"
    for number, lesson in enumerate(course['modules'], 1):
        if any(b.get('path') for b in lesson['blocks']):
            lab_index += f"- [{number:02d}. {lesson['title']}](lesson-{number:02d}/README.md)\n"
    if course['folder'] == 'springBoot':
        lab_index += '\nThe Spring advanced files are also assembled into the complete [advanced companion](../advanced/README.md).\n'
        (folder/'advanced'/'README.md').write_text('''# Spring Boot advanced companion

This local learning project assembles the code from lessons 09–24. Read those lessons for the responsibilities, assumptions, and limits of each module.

## Requirements

JDK 21+, Maven 3.9+, and network access for the initial dependency download. The default profile uses a disposable in-memory H2 database, Flyway schema migrations, and Basic authentication on loopback port 8081. Data resets when the JVM ends.

## Verify and run

From the repository root:

```sh
cd springBoot/advanced
mvn verify
```

The tests supply isolated test credentials. To start the local app, set `STUDY_PASSWORD` to your own practice password through the environment, then run `mvn spring-boot:run`. Use the configured `learner` user for authenticated reads. The default profile retains CSRF protection for unsafe browser-authenticated requests.

The `jwt` profile additionally requires an actual test authorization server through `STUDY_ISSUER`; it is not needed by the default tests. The `observe` and `production` profiles demonstrate operations and packaging settings. They do not provision production infrastructure or replace a deployment review.

The project persists an outbox fact with lesson creation but does not implement a durable external-message publisher. Its cache, scheduled jobs, and H2 storage are local learning examples.
''')
    (lab_directory/'README.md').write_text(lab_index)
    file_links = ''.join(f'<li><a href="examples/{esc(file)}">{esc(file)}</a></li>' for file in source_files)
    document = f'''{head(course['title'] + ' tutorial', course['description'])}
<body data-course="{esc(course['folder'])}">
{header()}
<div class="course-layout">
  <aside class="sidebar" aria-label="Course index">
    <a class="back-link" href="../index.html#courses">All tutorials</a>
    <div class="sidebar-title">{course_icon(course, size='small')}<div><strong>{esc(course['title'])}</strong><span>{esc(course['category'])} · {total} lessons</span></div></div>
    <div class="course-progress js-only"><label for="course-progress">Your progress <span data-progress-label>0/{total}</span></label><progress id="course-progress" value="0" max="{total}">0 of {total}</progress><p class="progress-note">Saved in this browser when storage is available.</p></div>
    <details class="toc" open><summary>Lesson index</summary>
      <div class="toc-search js-only"><label for="lesson-search" class="sr-only">Find a lesson in the index</label><input id="lesson-search" type="search" placeholder="Find a lesson…" autocomplete="off"></div>
      <ol>{toc}</ol><p class="toc-empty" hidden>No matching lessons. Try another term.</p>
    </details>
    <a class="sidebar-resource" href="#project-files">Project source files</a>
    <a class="sidebar-resource" href="#references">Official documentation</a>
  </aside>
  <main id="main" class="course-main">
    <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="../index.html">Library</a><span aria-hidden="true">/</span><span>{esc(course['title'])}</span></nav>
    <header class="course-hero"><p class="eyebrow">{esc(course['category'])} / step-by-step tutorial</p><h1>{esc(course['title'])}<span class="title-dot">.</span></h1><p class="lead">{esc(course['description'])}</p><div class="course-meta"><span>Foundation to advanced</span><span>{total} numbered lessons</span><span>{project_count(course)} practice project{'s' if project_count(course) != 1 else ''}</span></div><a class="button primary" href="#lesson-01">Start lesson 01</a>{stage_links(course)}</header>
    <section class="getting-started" id="before-you-start" aria-labelledby="setup-title"><div><p class="eyebrow">Before you start</p><h2 id="setup-title">Set yourself up</h2><h3>Prerequisites</h3><ul>{prerequisites}</ul></div><div class="environment"><h3>Your environment</h3><p>{esc(course['environment'])}</p><p>Follow lessons in order. Use a separate scratch directory for lesson snippets; the foundation project has its own <code>examples/</code> directory and later lessons have separate <code>labs/</code>. Commands beginning with a course folder assume your terminal starts at the repository root.</p></div></section>
    <section class="curriculum" id="curriculum" aria-labelledby="curriculum-title"><p class="eyebrow">The learning sequence</p><h2 id="curriculum-title">From the first line to a working project</h2><ol>{curriculum}</ol></section>
    <section class="structure-section" aria-labelledby="structure-title"><h2 id="structure-title">How the project is organized</h2><p>Use the file boundaries below to see which module owns each responsibility. The foundation project is in lesson 08; later lessons add focused intermediate and advanced labs.</p>{code_block('Final project structure', course['structure'], 'directory')}</section>
    {course_lessons(course)}
    <section class="resource-section" id="project-files" aria-labelledby="project-title"><p class="eyebrow">Keep practicing</p><h2 id="project-title">Project source files</h2><p>These files match the foundation project. Follow its environment and run instructions before starting the project. Intermediate and advanced examples have separate <a href="labs/README.md">lesson lab guides and source files</a>. <a href="examples/README.md">Open the project run guide</a>.</p><ul class="file-list">{file_links}</ul></section>
    <section class="resource-section" id="references" aria-labelledby="references-title"><h2 id="references-title">Official documentation</h2><p>Use these references for deeper API details. Framework and database examples were checked with Context7 during authoring; the JavaScript and Java language guides provide further reading.</p><ul>{sources}</ul></section>
    <section class="resource-section next-steps" id="next-steps" aria-labelledby="next-title"><p class="eyebrow">The next chapter</p><h2 id="next-title">Build on what you learned</h2><ul>{next_steps}</ul><a class="button primary" href="../index.html#courses">Choose another tutorial</a></section>
    {footer()}
  </main>
</div>
</body></html>'''
    (folder/'index.html').write_text('\n'.join(line if line.strip() else '' for line in document.splitlines()) + '\n')
    (folder/'style.css').write_text(f'/* Shared layout, with the {course["title"]} accent. */\n@import url("../assets/tutorial.css");\n:root {{ --accent: {course["color"]}; }}\n')
    last = course['modules'][course.get('project_lesson', len(course['modules'])) - 1]
    (folder/'examples'/'README.md').write_text(f'# {course["title"]}: {last["title"]}\n\n{last["explanation"]}\n\n## Requirements\n\n{course["environment"]}\n\n## Run\n\nCommands starting with `{course["folder"]}/examples` start at the repository root. If already in this directory, skip that `cd` line.\n\n```text\n{last["run"]}\n```\n\n## Expected result\n\n{last["output"]}\n\n## Exercise\n\n{last["exercise"]}\n\n{last["pitfall"]}\n')


def project_count(course):
    return sum(bool(m.get('project')) for m in course['modules']) + int(any(b.get('integration') for m in course['modules'] for b in m['blocks']))


def search_terms(course):
    return ' '.join([course['title'], course['description'], course['category'], *(m['title'] for m in course['modules'])]).lower()


def build_home(courses):
    total = sum(len(c['modules']) for c in courses)
    projects = sum(project_count(c) for c in courses)
    cards = ''.join(f'''<a class="course-card" href="{esc(c['folder'])}/index.html" data-category="{esc(c['category'])}" data-search="{esc(search_terms(c))}" style="--accent:{c['color']}"><div class="card-top">{course_icon(c, root=True)}<span class="category">{esc(c['category'])}</span></div><h3>{esc(c['title'])}</h3><p>{esc(c['description'])}</p><div class="card-bottom"><span>{len(c['modules'])} lessons · 3 stages</span><span class="card-cta">Open tutorial</span></div></a>''' for c in courses)
    paths = [
        ('01', 'Build interactive websites', [('javaScript','JavaScript'),('scss','SCSS'),('reactJs','React'),('nextJs','Next.js')], 'Start with the language, add styling, then compose interfaces and routes.'),
        ('02', 'Build JavaScript APIs', [('javaScript','JavaScript'),('nodeJs','Node.js'),('expressJs','Express'),('mongodb','MongoDB')], 'Move from language basics to server modules, HTTP endpoints, and documents.'),
        ('03', 'Build Java services', [('java','Java'),('mysql','MySQL'),('springBoot','Spring Boot')], 'Learn typed code, relational data, and a layered web service.')
    ]
    path_html = ''.join(f'<article class="path-card"><span class="path-number">{num}</span><h3>{esc(title)}</h3><p>{esc(desc)}</p><ol>{"".join(f"<li><a href=\"{folder}/index.html\">{esc(name)}</a></li>" for folder,name in links)}</ol></article>' for num,title,links,desc in paths)
    document = f'''{head('Programming tutorials', 'Step-by-step tutorials for Java, JavaScript, Node.js, Express, React, Next.js, MongoDB, MySQL, SCSS, and Spring Boot.', True)}
<body data-home>
{header(True)}
<main id="main" class="home-main">
  <section class="home-hero"><div><p class="eyebrow"><span class="eyebrow-line" aria-hidden="true"></span> A practical programming library</p><h1>Build your understanding.<br><span>One lesson at a time.</span></h1><p class="lead">A clear path from your first line of code to a working project. Choose a topic, follow the numbered lessons, and learn by making something.</p><div class="hero-actions"><a class="button primary" href="#courses">Explore the tutorials</a><a class="text-link" href="#learning-path">Find a learning path</a></div><div class="library-stats"><div><strong>{len(courses):02d}</strong><span>learning tracks</span></div><div><strong>{total}</strong><span>guided lessons</span></div><div><strong>{projects:02d}</strong><span>practice projects</span></div></div></div><aside class="hero-note"><div class="note-bar"><span class="note-tab">the learning loop</span><span aria-hidden="true">&lt;/&gt;</span></div><ol><li><span>01</span><div><strong>Understand the idea</strong><p>A focused concept, explained in plain language.</p></div></li><li><span>02</span><div><strong>Run the code</strong><p>See what happens and compare the result.</p></div></li><li><span>03</span><div><strong>Make it your own</strong><p>Change an example, then build the project.</p></div></li></ol><div class="note-footer"><code>curiosity + practice = progress</code></div></aside></section>
  <section id="courses" class="catalog" aria-labelledby="courses-title"><div class="section-heading"><div><p class="eyebrow">Your next chapter</p><h2 id="courses-title">Choose a tutorial</h2></div><p>Languages, frameworks, data, and everything between.</p></div><div class="catalog-controls js-only"><div class="search-field"><label for="course-search">Find a topic</label><input id="course-search" type="search" placeholder="Try modules, React, database…" autocomplete="off"></div><div class="category-field"><label for="category-filter">Focus area</label><select id="category-filter"><option value="all">All topics</option><option>Language</option><option>Runtime</option><option>Framework</option><option>UI library</option><option>Database</option><option>Styling</option></select></div><p id="catalog-count" role="status" aria-live="polite">{len(courses)} tutorials</p></div><div class="course-grid">{cards}</div><p class="catalog-empty" hidden>No tutorials match. Clear the search or choose another focus area.</p></section>
  <section class="paths" id="learning-path" aria-labelledby="paths-title"><div class="section-heading"><div><p class="eyebrow">A little direction</p><h2 id="paths-title">Connect the dots</h2></div><p>Follow a path, or pick up exactly where you need to.</p></div><div class="path-grid">{path_html}</div></section>
  <section class="how-to" aria-labelledby="how-title"><div><p class="eyebrow">Start here</p><h2 id="how-title">A few good habits</h2><p>Type the examples yourself. Predict the output before running them. When something breaks, read the message and change one thing at a time.</p></div><div><h3>Everything has a place</h3><p>Every topic has a numbered index, foundation, intermediate, and advanced modules, code walkthroughs, exercises with solutions, lesson labs, and a complete project. Read the folder’s <code>index.html</code>; project files live in <code>examples/</code>.</p><p>Tutorial pages work offline. Browser module projects need a local HTTP server; other projects list their own tools and dependencies. See the <a href="README.md">repository guide</a> for commands.</p></div></section>
  {footer(True)}
</main>
</body></html>'''
    (ROOT/'index.html').write_text('\n'.join(line if line.strip() else '' for line in document.splitlines()) + '\n')
    (ROOT/'style.css').write_text('@import url("assets/tutorial.css");\n:root { --accent: #315dba; }\n')


def main():
    courses = [json.loads((ROOT/folder/'course.json').read_text()) for folder in ORDER]
    for course in courses:
        build_course(course)
    build_home(courses)
    coverage = '# Curriculum index\n\nTen tracks, each with Foundation, Intermediate, and Advanced stages. Existing foundation projects remain in lesson 08.\n\n'
    for course in courses:
        coverage += f"## {course['title']}\n\n"
        for number, lesson in enumerate(course['modules'], 1):
            coverage += f"- [{number:02d}. {lesson['title']}]({course['folder']}/index.html#lesson-{number:02d}) — {lesson['level']}\n"
        coverage += '\n'
    (ROOT/'CURRICULUM.md').write_text(coverage)
    print(f'Built {len(courses)} courses, {sum(len(c["modules"]) for c in courses)} lessons, and all example source files.')


if __name__ == '__main__':
    main()
