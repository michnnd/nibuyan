"""whisper-small transcription and pitch accuracy helpers"""
import warnings;warnings.filterwarnings('ignore')
import os;os.environ['HF_HUB_OFFLINE']='1'
import re,json,sys,difflib,numpy as np,librosa,torch,soundfile as sf
from opencc import OpenCC
from pypinyin import lazy_pinyin
cc=OpenCC('t2s');DG=str.maketrans('0123456789','零一二三四五六七八九')
def norm(s): return ''.join(re.findall('[\u4e00-\u9fff]',cc.convert(re.sub('(?i)line','赖',s).translate(DG))))
def lcs(a,b): return sum(m.size for m in difflib.SequenceMatcher(None,a,b,autojunk=False).get_matching_blocks())
_p=None
def asr(y,sr):
    global _p
    if _p is None:
        from transformers import WhisperProcessor,WhisperForConditionalGeneration as W
        _p=(WhisperProcessor.from_pretrained('openai/whisper-small'),W.from_pretrained('openai/whisper-small').eval())
    x=librosa.resample(y.astype('float32'),orig_sr=sr,target_sr=16000); pr,m=_p
    with torch.no_grad(): o=m.generate(pr(x,sampling_rate=16000,return_tensors='pt').input_features,language='zh',task='transcribe',max_new_tokens=200)
    return pr.batch_decode(o,skip_special_tokens=True)[0]
def score(ref,hyp):
    a,b=norm(ref),norm(hyp); return lcs(a,b),lcs(lazy_pinyin(a),lazy_pinyin(b)),len(a)
def pitch(y,sr,tm):
    """median cents error per note against the score"""
    f0,_,_=librosa.pyin(y,fmin=110,fmax=900,sr=sr,hop_length=480,frame_length=2048); mid=librosa.hz_to_midi(f0); t=0;E=[]
    for d,p in zip(map(float,tm['duration'].split()),map(int,tm['note_pitch'].split())):
        if p: 
            s=mid[int((t+d*.3)*sr/480):int((t+d*.9)*sr/480)+1]; s=s[~np.isnan(s)]; E.append(np.median(s)-p if len(s) else np.nan)
        t+=d
    return np.array(E)
if __name__=='__main__':
    ref=sys.argv[1]
    for f in sys.argv[2:]:
        y,sr=sf.read(f); h=asr(y,sr); e=pitch(y,sr,json.load(open(f[:-4]+'.json')))
        print(os.path.basename(f),score(ref,h),h,'| within 0.5 st:',int((abs(e)<.5).sum()),'/',len(e),np.round(e,1).tolist(),flush=True)
