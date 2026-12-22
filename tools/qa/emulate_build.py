"""Python EMULATION of `grunt build` for tests: it reads the concat file list out of Gruntfile.js, joins the files, writes web/js/app.js and app.min.js
(the SAME text: no minification is emulated), copies the CSS and index.html. It is NOT Grunt and proves nothing about Grunt plugins or their options."""
import io, os, re, shutil
DESCRIPTION = 'Python emulation of grunt concat + copy (no uglify, no jshint)'
NOOP_OK = False


def build(root):
    g = io.open(os.path.join(root, 'Gruntfile.js'), encoding='utf-8').read()
    block = g[g.index('concat:'):g.index('uglify:')]
    files = re.findall(r"'(src/js/[\w.]+\.js)'", block)
    text = '\n'.join(io.open(os.path.join(root, f), encoding='utf-8').read() for f in files)
    out = os.path.join(root, 'web')
    for d in ('js', 'css'):
        os.makedirs(os.path.join(out, d), exist_ok=True)
    for name in ('app.js', 'app.min.js'):
        io.open(os.path.join(out, 'js', name), 'w', encoding='utf-8', newline='\n').write(text)
    shutil.copy(os.path.join(root, 'src', 'css', 'app.css'), os.path.join(out, 'css', 'app.css'))
    shutil.copy(os.path.join(root, 'src', 'index.html'), os.path.join(out, 'index.html'))
    return len(files) == 6


def clean(root):
    shutil.rmtree(os.path.join(root, 'web'), ignore_errors=True)
