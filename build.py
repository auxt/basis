import os,glob,re
root=os.path.dirname(os.path.abspath(__file__))
shell=open(f'{root}/src/shell.html').read()
order=['qm','ec','cf','fsa','eq','fi','dv','alt','pc','eth']
content=''
for k in order:
    p=f'{root}/content/{k}.js'
    if os.path.exists(p): content+=open(p).read()+'\n'
    px=f'{root}/content/x-{k}.js'
    if os.path.exists(px): content+=open(px).read()+'\n'
def tag(s): return '<script>\n'+s.replace('</script','<\\/script')+'\n</script>'
out=shell.replace('<!--CONTENT-->',tag(content)).replace('<!--TOOLS-->',tag(open(f'{root}/src/tools.js').read())).replace('<!--ANIM-->',tag(open(f'{root}/src/anim.js').read())).replace('<!--APP-->',tag(open(f'{root}/src/app.js').read()))
os.makedirs(f'{root}/dist',exist_ok=True)
open(f'{root}/dist/index.html','w').write(out)
print('built',len(out)//1024,'KB')
