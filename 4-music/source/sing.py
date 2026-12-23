"""SoulX-Singer score-controlled singing. Usage: sing.py prompt.json(meta incl wav) out.npz seed [secs=...] [harm] [steps]"""
import sys,json,time,os; R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0,R+'/src/SoulX-Singer'); sys.path.insert(0,R+'/scripts')
import torch,numpy as np,soundfile as sf
from pypinyin import lazy_pinyin,Style
from soulxsinger.utils.file_utils import load_config
from soulxsinger.models.soulxsinger import SoulXSinger
from soulxsinger.utils.data_processor import DataProcessor
import soulxsinger.utils.data_processor as dp
def lw(p,sr):
    y,s=sf.read(p,dtype='float32'); assert s==sr; return torch.tensor(y)[None]
dp.load_wav=lw
from songdata import build,T
OV={'的':'de5','得':'de5','了':'le5','卡':'ka3','個':'ge4'}
def pin(text):
    s=text.replace(' ',''); py=lazy_pinyin(s,style=Style.TONE3,neutral_tone_with_five=True,v_to_u=False)
    if '話很長' in s: py[s.index('話很長')+2]='chang2'
    if '隊長' in s: py[s.index('隊長')+1]='zhang3'
    return ['zh_'+OV.get(c,p.replace('lv','lu:').replace('nv','nu:')) for c,p in zip(s,py)]
def load():
    cfg=load_config(R+'/src/SoulX-Singer/soulxsinger/config/soulxsinger.yaml')
    m=SoulXSinger(cfg); ck=torch.load(R+'/models/SoulX-Singer/model.pt',weights_only=True,map_location='cpu',mmap=True)
    m.load_state_dict(ck['state_dict'],strict=True,assign=True); del ck; m.eval()
    m.cfm_decoder.half(); [x.register_forward_pre_hook(lambda mod,a: (a[0].half(),)+a[1:]) for x in m.cfm_decoder.modules() if isinstance(x,torch.nn.Linear)]; m.to('mps'); rd=m.cfm_decoder.reverse_diffusion
    m.cfm_decoder.reverse_diffusion=lambda a,b,c,**k: rd(a.half(),b.half(),c.half(),**k).float()   # half-precision transformer: about half the memory
    return cfg,m,DataProcessor(cfg.audio.hop_size,cfg.audio.sample_rate,R+'/src/SoulX-Singer/soulxsinger/utils/phoneme/phone_set.json','mps')
def meta(notes,lines,li,shift=0,pre=.3):
    """li: consecutive line indexes -> metadata, start time"""
    ns=[n for n in notes if n['line'] in li]; ph=[p for i in li for p in pin(lines[i]['text'])]; t0=T(ns[0]['b'])-pre
    D=[pre];Q=['<SP>'];M=[0];Y=[1];t=T(ns[0]['b']);k=-1
    for n in ns:
        a=T(n['b'])
        if a-t>1e-3: D.append(a-t);Q.append('<SP>');M.append(0);Y.append(1)
        if not n['cont']: k+=1
        same=n['cont'] and n['p']+shift==M[-1]
        if same: D[-1]+=T(n['b']+n['d'])-a
        else: D.append(T(n['b']+n['d'])-a);Q.append(ph[k]);M.append(n['p']+shift);Y.append(3 if n['cont'] else 2)
        t=T(n['b']+n['d'])
    assert k==len(ph)-1; D.append(.4);Q.append('<SP>');M.append(0);Y.append(1)
    return dict(duration=' '.join(f'{d:.4f}' for d in D),phoneme=' '.join(Q),note_pitch=' '.join(map(str,M)),note_type=' '.join(map(str,Y))),t0,sum(D)
def infer(m,D,pm,wav,tm,seed,steps=32,cfg=3.,ps=0):
    torch.manual_seed(seed)
    with torch.no_grad(): a=m.infer(dict(prompt=D.process(dict(pm),wav),target=D.process(dict(tm))),auto_shift=False,pitch_shift=ps,n_steps=steps,cfg=cfg,control='score')
    a=a.squeeze().float().cpu().numpy(); torch.mps.empty_cache(); return a
