# listens to every recorded line and shows where the speech recogniser hears something else
import warnings,sys,json,re;warnings.filterwarnings('ignore')
import soundfile as sf,numpy as np
from transformers import pipeline
p=pipeline('automatic-speech-recognition','openai/whisper-small'); from difflib import SequenceMatcher
c=lambda s:re.sub(r'[^\u4e00-\u9fff0-9]','',s)
for n in sys.argv[1:]:
    for i,t in json.load(open(f'ep/v{n}/lines.json')):
        a,_=sf.read(f'ep/v{n}/{i}.wav'); b=np.interp(np.arange(0,len(a),1.5),np.arange(len(a)),a).astype('float32')
        h=p({'raw':b,'sampling_rate':16000},generate_kwargs={'language':'zh','task':'transcribe'})['text']; r=SequenceMatcher(None,c(t),c(h)).ratio()
        if r<.72: print(n,i,round(r,2),t,'=>',h,flush=True)
    print('ep',n,'checked',flush=True)
