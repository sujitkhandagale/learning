#!/usr/bin/env python3
"""Validate lesson coverage, generated sources, local links, and index anchors."""
import json
import re
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parent.parent


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path = path
        self.ids = set()
        self.links = []
        self.lessons = []
        self.toc = []
        self.external_assets = []
        self.errors = []
        self.feed(path.read_text())

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if 'id' in attrs:
            identifier = attrs['id']
            if identifier in self.ids:
                self.errors.append(f'duplicate id: {identifier}')
            self.ids.add(identifier)
        if 'data-lesson' in attrs:
            self.lessons.append(int(attrs['data-lesson']))
        if 'data-toc' in attrs:
            self.toc.append(int(attrs['data-toc']))
        for attribute in ('href', 'src'):
            if attribute in attrs:
                value = attrs[attribute]
                self.links.append(value)
                if tag in ('link', 'script', 'img') and urlsplit(value).scheme in ('http', 'https'):
                    self.external_assets.append(value)


def main():
    errors = []
    pages = {}
    courses = sorted(ROOT.glob('*/course.json'))
    assert len(courses) == 10, 'Expected a tutorial for each of the ten topics'
    total = 0
    for path in [ROOT/'index.html', *(p.parent/'index.html' for p in courses), ROOT/'javaScript/examples/index.html', ROOT/'scss/examples/index.html']:
        pages[path.resolve()] = Page(path)
    for path, page in pages.items():
        errors.extend(f'{path.relative_to(ROOT)}: {message}' for message in page.errors)
        for value in page.external_assets:
            errors.append(f'{path.relative_to(ROOT)}: offline page depends on external asset {value}')
        for link in page.links:
            url = urlsplit(link)
            if url.scheme or url.netloc:
                continue
            if url.path.startswith('/'):
                errors.append(f'{path.relative_to(ROOT)}: nonportable absolute local link {link}')
                continue
            target = (path.parent/unquote(url.path)).resolve() if url.path else path
            if target.is_dir():
                target = target/'index.html'
            if not target.exists():
                errors.append(f'{path.relative_to(ROOT)}: missing link target {link}')
            elif url.fragment and target.suffix == '.html':
                if target not in pages:
                    pages[target] = Page(target)
                if unquote(url.fragment) not in pages[target].ids:
                    errors.append(f'{path.relative_to(ROOT)}: missing anchor {link}')
    for path in courses:
        course = json.loads(path.read_text())
        folder = path.parent
        modules = course['modules']
        total += len(modules)
        assert len(modules) >= 24, f'{folder.name}: expected a foundation-to-advanced curriculum'
        expected = list(range(1, len(modules) + 1))
        levels = Counter(module.get('level') for module in modules)
        assert all(levels[level] >= 8 for level in ('Foundation', 'Intermediate', 'Advanced')), f'{folder.name}: incomplete curriculum stages'
        page = pages[(folder/'index.html').resolve()]
        assert page.lessons == expected, f'{folder.name}: missing or unordered lesson sections'
        assert page.toc == expected, f'{folder.name}: index does not match lessons'
        assert all(f'stage-{level.lower()}' in page.ids for level in levels), f'{folder.name}: missing stage jumps'
        assert course['modules'][course['project_lesson'] - 1]['project'], f'{folder.name}: project guide points at the wrong lesson'
        assert (folder/'style.css').exists(), f'{folder.name}: missing local stylesheet'
        assert (folder/'examples/README.md').exists(), f'{folder.name}: missing project run guide'
        assert course['sources'], f'{folder.name}: missing official references'
        assert course['prerequisites'] and course['environment'] and course['structure']
        for number, module in enumerate(modules, 1):
            for field in ('title','goal','explanation','blocks','walkthrough','run','output','exercise','pitfall','solution'):
                assert module[field], f'{folder.name} lesson {number}: empty {field}'
            assert len(module['walkthrough']) >= 3, f'{folder.name} lesson {number}: incomplete walkthrough'
            for block in module['blocks']:
                assert block['code'].strip(), f'{folder.name} lesson {number}: empty code'
                if block.get('file'):
                    source = folder/'examples'/block['file']
                    assert source.read_text() == block['code'], f'{source}: generated source differs from lesson'
                if block.get('path'):
                    source = folder/'labs'/f'lesson-{number:02d}'/block['path']
                    assert source.read_text() == block['code'], f'{source}: generated lab differs from lesson'
                    assert (source.parents[len(Path(block['path']).parts) - 1]/'README.md').exists(), f'{source}: lab run guide missing'
                if block.get('integration') == 'spring-advanced':
                    source = folder/'advanced'/block['path']
                    assert source.read_text() == block['code'], f'{source}: advanced companion differs from lesson'
    for css in [ROOT/'style.css', *(p.parent/'style.css' for p in courses)]:
        for reference in re.findall(r'@import url\("([^\"]+)"\)', css.read_text()):
            assert (css.parent/reference).exists(), f'{css}: missing CSS import'
    assert total >= 240
    if errors:
        raise SystemExit('\n'.join(errors))
    print(f'PASS: {len(courses)} tutorials, {total} lessons, all lesson indexes, source files, local links and anchors, and offline assets.')


if __name__ == '__main__':
    main()
