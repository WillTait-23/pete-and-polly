"""Builds the game into a folder: voices, lettering, icons, the offline list and a zip to download.
   python build/make.py out      needs: pip install kokoro-onnx soundfile scipy fonttools brotli cairosvg, plus node and ffmpeg"""
import sys,os,re,json,shutil,subprocess,hashlib,urllib.request,zipfile
A=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); O=os.path.abspath(sys.argv[1]); M=os.environ.get('MODELS',os.path.expanduser('~/plain-metal-models')); K='https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/'; G='https://raw.githubusercontent.com/google/fonts/main/ofl/'
def get(u,p):
    if not os.path.exists(p): os.makedirs(os.path.dirname(p),exist_ok=True); urllib.request.urlretrieve(u,p+'.part'); os.rename(p+'.part',p)
    return p
def lines():
    js="global.window=global;require(process.argv[1]);const D=DATA,o=[];for(const k in D.say)o.push([k,...D.say[k]]);D.build.forEach((b,i)=>o.push(['b-'+i,D.buildBy[i],b[1]]));D.heat.forEach((h,i)=>{o.push(['ha-'+i,'L',h.ask]);o.push(['hw-'+i,'P',h.win])});D.quiz.forEach((q,i)=>{o.push(['q-'+i,'L',q[0]]);o.push(['w-'+i,'P',q[4]])});console.log(JSON.stringify(o))"
    return json.loads(subprocess.run(['node','-e',js,os.path.join(A,'data.js')],capture_output=True,text=True,check=True).stdout)
CAST={'P':([('bm_lewis',.35),('bf_emma',.65)],1.30,1.06),'L':([('bf_isabella',.6),('bf_alice',.4)],1.15,1.03)}
def voices():
    import numpy as np; from scipy.signal import resample_poly; from kokoro_onnx import Kokoro; import soundfile as sf
    d=O+'/voice'; os.makedirs(d,exist_ok=True); k=None
    for id,who,t in lines():
        h=d+'/'+id+'.mp3'; stamp=h+'.txt'
        if os.path.exists(h) and os.path.exists(stamp) and open(stamp).read()==who+t: continue
        if k is None: k=Kokoro(get(K+'kokoro-v1.0.onnx',M+'/kokoro-v1.0.onnx'),get(K+'voices-v1.0.bin',M+'/voices-v1.0.bin')); sty={w:sum(x*k.get_voice_style(v) for v,x in b[0]) for w,b in CAST.items()}
        _,p,pace=CAST[who]; a,sr=k.create(k.tokenizer.phonemize(t,'en-gb'),voice=sty[who],speed=pace/p,is_phonemes=True)
        a=resample_poly(np.asarray(a,np.float32),100,int(round(p*100))); q=np.where(abs(a)>.012)[0]; a=a[max(0,q[0]-600):q[-1]+1800]; a=a/abs(a).max()*.8
        sf.write('/tmp/v.wav',a,sr); subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/v.wav','-af','loudnorm=I=-17:TP=-2','-ar','24000','-ac','1','-b:a','40k',h],check=True); open(stamp,'w').write(who+t); print(id,flush=True)
def fonts():
    os.makedirs(O+'/fonts',exist_ok=True)
    for n,u in(('grand','grandstander/Grandstander%5Bwght%5D.ttf'),('fred','fredoka/Fredoka%5Bwdth,wght%5D.ttf')):
        f=get(G+u,M+'/'+n+'.ttf'); get(G+u.split('/')[0]+'/OFL.txt',O+'/fonts/OFL-'+n+'.txt')
        subprocess.run([sys.executable,'-m','fontTools.subset',f,'--unicodes=U+0020-007E,U+00A0-00FF,U+2018-2026,U+2190,U+2212,U+2605,U+2606,U+00D7','--flavor=woff2','--layout-features=*','--output-file='+O+'/fonts/'+n+'.woff2'],check=True)
def icons():
    import cairosvg; t='/tmp/ppicons'; subprocess.run(['node',A+'/build/icons.js',t],check=True); os.makedirs(O+'/icons',exist_ok=True)
    for s,d,w,h in(('icon','icon-192',192,192),('icon','icon-512',512,512),('mask','icon-mask',512,512),('mask','icon-180',180,180),('share','share',1200,630)): cairosvg.svg2png(url=f'{t}/{s}.svg',write_to=f'{O}/icons/{d}.png',output_width=w,output_height=h)
def sheets():
    os.makedirs(O+'/print',exist_ok=True); h=O+'/sheets.html'; subprocess.run(['node',A+'/build/sheets.js',h],check=True)
    subprocess.run(['google-chrome','--headless','--no-sandbox','--disable-gpu','--allow-file-access-from-files','--no-pdf-header-footer','--virtual-time-budget=4000','--print-to-pdf='+O+'/print/sheets.pdf','file://'+h],check=True,stderr=subprocess.DEVNULL); os.remove(h)
def main():
    os.makedirs(O,exist_ok=True)
    for f in('index.html','style.css','data.js','pp.js','game.js','manifest.webmanifest','LICENSE'): 
        if os.path.exists(A+'/'+f): shutil.copy(A+'/'+f,O)
    voices(); fonts(); icons(); sheets()
    F=[]; H=hashlib.sha256()
    for r,_,fs in sorted(os.walk(O)):
        for f in sorted(fs):
            p=os.path.relpath(os.path.join(r,f),O).replace(os.sep,'/')
            if p.endswith('.txt') or p in('sw.js','tiny-lab.zip','icons/share.png','LICENSE'): continue
            F.append(p); H.update(open(O+'/'+p,'rb').read())
    s=open(A+'/sw.js').read(); s=s.replace('__VERSION__','tiny-lab-'+H.hexdigest()[:10]).replace('__FILES__',json.dumps(['./']+F)); open(O+'/sw.js','w').write(s)
    with zipfile.ZipFile(O+'/tiny-lab.zip','w',zipfile.ZIP_DEFLATED) as z:
        for p in F+['LICENSE','fonts/OFL-grand.txt','fonts/OFL-fred.txt']:
            if not os.path.exists(O+'/'+p): continue
            b=open(O+'/'+p,'rb').read()
            if p=='index.html': b=re.sub(rb'<meta http-equiv="Content-Security-Policy".*?>\n',b'',b)
            z.writestr('tiny-lab/'+p,b)
    for r,_,fs in os.walk(O+'/voice'):
        if os.environ.get('CI'): [os.remove(os.path.join(r,f)) for f in fs if f.endswith('.txt')]
    print(len(F),'files',sum(os.path.getsize(O+'/'+p) for p in F)//1024,'KB')
main()
