import os,sys,json; R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0,R+'/scripts')
from songdata import build,T,BPM
B,NN,L,S=build()
EN={"電話一響 燈就亮":"The phone rings, and the stage lights come up","他說我的健保卡 被人拿去開了帳":"He says someone took my health card and opened an account",
"聲音很急 話很長":"The voice is urgent, the speech is long","每一句 都像寫好的劇場":"Every line sounds like a play already written",
"他叫我別說 他叫我別掛":"He tells me not to tell, he tells me not to hang up","他叫我一個人 偷偷去把錢領完":"He tells me to go alone, in secret, and withdraw it all",
"這齣戲 我不演":"This play? I won't act in it","台詞寫得再逼真 我也不上你的臺前":"However real your lines may sound, I won't step onto your stage",
"掛掉電話 深呼吸 打一六五問一遍":"Hang up, breathe deep, call 165 and ask","他換了面具 換了腔":"He changes his mask, he changes his accent",
"一下是隊長 一下又是檢察官":"One moment a police captain, the next a prosecutor","布景很真 卻會晃":"The scenery looks real, and yet it wobbles",
"輕輕一推 牆後面 只有一個人在講":"One gentle push: behind the wall, just one man talking","真的公文 不會用賴傳":"A real official document never comes by LINE",
"真的檢察官 不會叫你去領錢":"A real prosecutor never tells you to withdraw money","真的愛你的人 不會叫你瞞":"Someone who really loves you never asks you to hide it",
"沒有我點頭 你的劇本 就停在這一頁":"Without my nod, your script stops on this page","把燈打開 把門打開 跟家人講一遍":"Turn on the lights, open the door, tell your family everything"}
Z={'Verse 1':'主歌一','Pre-Chorus':'導歌','Chorus':'副歌','Verse 2':'主歌二','Bridge':'橋段','Final Chorus':'尾副歌'}
o=['《這齣戲，我不演》','I Won’t Play This Part','']; last=None; key=None
for l in L:
    k=(l['section'],next(s['bar'] for s in S if s['bar']*4<=l['b0']<(s['bar']+s['bars'])*4))
    if k!=key: o+=(['']if key else[])+[f"[{Z[l['section']]} {l['section']}]"]; key=k
    o+=[l['text'],EN[l['text']]]
o+=['','註：「賴」即通訊軟體 LINE；165 為反詐騙諮詢專線。','Note: 賴 (lài) is how LINE, the chat app, is said in Taiwan. 165 is Taiwan’s anti-fraud hotline.']
open(R+'/lyrics.txt','w').write('\n'.join(o)+'\n')
dur=float(sys.argv[1]) if len(sys.argv)>1 else T(len(B)*4)+2.5
J=dict(title='這齣戲，我不演',title_en='I Won’t Play This Part',bpm=BPM,meter='4/4',beat_seconds=round(60/BPM,4),bar_seconds=round(240/BPM,4),first_beat=0.0,duration=round(dur,3),
 sections=[dict(name=s['name'],zh=s['zh'],start=round(T(s['bar']*4),3),end=round(T((s['bar']+s['bars'])*4) if s is not S[-1] else dur,3)) for s in S],
 lines=[dict(i=i+1,section=l['section'],start=round(T(l['b0']),3),end=round(T(l['b1']),3),zh=l['text'],en=EN[l['text']],
  chars=[[n['ch'],round(T(n['b']),3)] for n in NN if n['line']==i and n['ch']!='~']) for i,l in enumerate(L)])
json.dump(J,open(R+'/timing.json','w'),ensure_ascii=False,indent=1); print(len(L),'lines',J['duration'])
