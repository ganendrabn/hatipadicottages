import json,sys
en=json.load(open(''+__import__('os').path.dirname(__file__)+'/content/en.json'))
def cmp(a,b,p=''):
    bad=0
    if type(a)!=type(b): print('TYPE',p);return 1
    if isinstance(a,dict):
        for k in a:
            if k not in b: print('MISSING',p+'.'+k);bad+=1
            else: bad+=cmp(a[k],b[k],p+'.'+k)
    elif isinstance(a,list):
        if len(a)!=len(b): print('LEN',p,len(a),len(b));bad+=1
        for i,(x,y) in enumerate(zip(a,b)): bad+=cmp(x,y,f'{p}[{i}]')
    return bad
for l in sys.argv[1:]:
    d=json.load(open(f''+__import__('os').path.dirname(__file__)+'/content/{l}.json'));print(l,'problems:',cmp(en,d))
