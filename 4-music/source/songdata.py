"""The composition: melody, lyrics, chords. One source for voice, band, score and timing."""
BPM=108; SW=.6
def T(b):
    i=int(b//1); f=b-i; return (i+(f*2*SW if f<.5 else SW+(f-.5)*2*(1-SW)))*60/BPM
N=dict(c=0,d=2,e=4,f=5,g=7,a=9,b=11)
def P(s): return 12*(int(s[-1])+1)+N[s[0]]+(s.count('#')-s[1:-1].count('b'))
# (label shown, key-shift, chords per bar (list of (beat,chord)), lines [(text, melody)])
# melody tokens: 字:pitch:beats | r:beats | ~:pitch:beats (same syllable continues)
V1=[("電話一響 燈就亮","電:a3:.5 話:c4:.5 一:e4:.5 響:e4:1 r:1.5 燈:e4:1 就:d4:.5 亮:b3:1.5 r:1"),
("他說我的健保卡 被人拿去開了帳","他:e4:.5 說:e4:.5 我:c4:.5 的:d4:.5 健:e4:.5 保:d4:.5 卡:c4:.5 r:.5 被:d4:.5 人:d4:.5 拿:f4:.5 去:e4:.5 開:d4:.5 了:c4:.5 帳:a3:.5 r:.5"),
("聲音很急 話很長","聲:a4:.5 音:a4:.5 很:f4:.5 急:a4:1 r:1.5 話:g4:1 很:e4:.5 長:g4:1.5 r:1"),
("每一句 都像寫好的劇場","每:d4:.5 一:d4:.5 句:f4:1 都:e4:.5 像:d4:.5 寫:c4:.5 好:d4:.5 的:e4:.5 劇:g#4:.5 場:e4:2 r:1")]
VC=[["Am"],["E7/G#"],["Am/G"],["Dm/F"],["F"],["C/E"],["Dm6"],["E7"]]
PRE=[("他叫我別說 他叫我別掛","他:a3:.5 叫:c4:.5 我:c4:.5 別:c4:.5 說:f4:1 r:1 他:b3:.5 叫:d4:.5 我:d4:.5 別:d4:.5 掛:g4:1 r:1"),
("他叫我一個人 偷偷去把錢領完","他:e4:.5 叫:g4:.5 我:e4:.5 一:g4:.5 個:g4:.5 人:a4:1 r:.5 偷:a4:.5 偷:a4:.5 去:f4:.5 把:d4:.5 錢:f4:.5 領:e4:.5 完:d4:1")]
PC=[["F"],["G"],["Em7","Am"],["Dm7","G7"]]
CH=[("這齣戲 我不演","這:e4:.5 齣:g4:.5 戲:c5:2 r:1 我:b4:.5 不:c5:.5 演:g4:2 r:1"),
("台詞寫得再逼真 我也不上你的臺前","台:a4:.5 詞:a4:.5 寫:g4:.5 得:e4:.5 再:a4:.5 逼:a4:.5 真:c5:.5 我:a4:.5 也:f4:.5 不:a4:.5 上:a4:.5 你:g4:.5 的:f4:.5 臺:d4:.5 前:g4:1"),
("這齣戲 我不演","這:e4:.5 齣:g4:.5 戲:c5:2 r:1 我:b4:.5 不:c5:.5 演:d5:2 r:1"),
("掛掉電話 深呼吸 打一六五問一遍","掛:c5:.5 掉:c5:.5 電:a4:.5 話:a4:.5 深:a4:.5 呼:a4:.5 吸:c5:.5 r:.5 打:g4:.5 一:b4:.5 六:d5:1 五:b4:2 問:d5:.5 一:b4:.5 遍:c5:2 r:1")]
CC=[["C"],["G/B"],["Am"],["F","G"],["C"],["G/B"],["F"],["G7"],["C"]]
V2=[("他換了面具 換了腔","他:a3:.5 換:c4:.5 了:c4:.5 面:e4:.5 具:e4:1 r:1 換:e4:1 了:d4:.5 腔:b3:1.5 r:1"),
("一下是隊長 一下又是檢察官","一:e4:.5 下:e4:.5 是:c4:.5 隊:d4:.5 長:e4:1 r:1 一:d4:.5 下:d4:.5 又:f4:.5 是:e4:.5 檢:d4:.5 察:c4:.5 官:a3:1"),
("布景很真 卻會晃","布:a4:.5 景:f4:.5 很:f4:.5 真:a4:1 r:1.5 卻:g4:1 會:e4:.5 晃:g4:.5 ~:e4:.5 ~:g4:.5 r:1"),
("輕輕一推 牆後面 只有一個人在講","輕:d4:.5 輕:d4:.5 一:f4:.5 推:f4:.5 牆:f4:.5 後:e4:.5 面:d4:.5 r:.5 只:e4:.5 有:e4:.5 一:g#4:.5 個:e4:.5 人:d4:.5 在:b3:.5 講:e4:1 r:4")]
BR=[("真的公文 不會用賴傳","真:f4:.5 的:f4:.5 公:a4:.5 文:a4:1.5 r:1 不:g4:.5 會:g4:.5 用:g4:.5 賴:a4:.5 傳:b4:1 r:1"),
("真的檢察官 不會叫你去領錢","真:g4:.5 的:g4:.5 檢:g4:.5 察:b4:.5 官:b4:1 r:1 不:a4:.5 會:a4:.5 叫:c5:.5 你:a4:.5 去:a4:.5 領:g4:.5 錢:a4:1"),
("真的愛你的人 不會叫你瞞","真:a4:.5 的:a4:.5 愛:c5:1 你:a4:.5 的:g4:.5 人:a4:1 不:ab4:.5 會:ab4:.5 叫:c5:.5 你:ab4:.5 瞞:g4:2 ~:g4:2 r:2 r:4")]
BC=[["Dm7"],["G"],["Em7"],["Am"],["F"],["Fm"],["G7sus4"],["A7"]]
FC=[("這齣戲 我不演",CH[0][1]),
("沒有我點頭 你的劇本 就停在這一頁","沒:a4:.5 有:a4:.5 我:g4:.5 點:e4:.5 頭:a4:.5 你:g4:.5 的:a4:.5 劇:c5:.5 本:a4:.5 就:f4:.5 停:a4:.5 在:g4:.5 這:f4:.5 一:d4:.5 頁:g4:1"),
("這齣戲 我不演",CH[2][1]),
("把燈打開 把門打開 跟家人講一遍","把:a4:.5 燈:c5:.5 打:a4:.5 開:c5:.5 把:a4:.5 門:c5:.5 打:a4:.5 開:c5:.5 跟:g4:.5 家:b4:.5 人:d5:1 講:b4:1 一:d5:1 遍:c5:4 ~:c5:2 r:2")]
FCC=[["C"],["G/B"],["Am"],["F","G"],["C"],["G/B"],["F"],["G7"],["C"],["C"]]
# name, zh name, shift, chords, lines
SEC=[("Intro","前奏",0,[["Am"],["E7/G#"],["Am"],["E7"]],[]),
("Verse 1","主歌一",0,VC,V1),("Pre-Chorus","導歌",0,PC,PRE),("Chorus","副歌",0,CC,CH),
("Interlude","間奏",0,[["F","E7"],["Am"],["E7"]],[]),
("Verse 2","主歌二",0,VC+[["E7"]],V2),("Chorus","副歌",0,CC,CH),
("Bridge","橋段",0,BC,BR),("Final Chorus","尾副歌",2,FCC,FC),
("Outro","尾奏",2,[["Am"],["F","G"],["C"]],[])]
def build(tr=0):
    """returns bars[(section,shift,chords)], notes[dict(ch,p,b,d,cont,line)], lines[dict], sections"""
    bars=[];notes=[];lines=[];secs=[];bar=0
    for n,z,sh,cs,ls in SEC:
        secs.append(dict(name=n,zh=z,bar=bar,bars=len(cs),shift=sh)); bars+=[(n,sh,c) for c in cs]; b=bar*4.
        for tx,m in ls:
            i0=len(notes)
            for tk in m.split():
                x=tk.split(':')
                if x[0]=='r': b+=float(x[1]); continue
                notes.append(dict(ch=x[0],p=P(x[1])+sh+tr,w=P(x[1]),b=b,d=float(x[2]),cont=x[0]=='~',line=len(lines))); b+=float(x[2])
            tt=''.join(q['ch'] for q in notes[i0:] if q['ch']!='~'); assert tt==tx.replace(' ',''),(tt,tx)
            lines.append(dict(section=n,text=tx,b0=notes[i0]['b'],b1=notes[-1]['b']+notes[-1]['d'],end=b))
        if ls: assert abs(b-(bar+len(cs))*4)<1e-6,(n,b,(bar+len(cs))*4)
        bar+=len(cs)
    return bars,notes,lines,secs
if __name__=='__main__':
    B,NN,L,S=build(); print(len(B),'bars',round(T(len(B)*4),1),'s',len(NN),'notes', 'syll',sum(not n['cont'] for n in NN), min(n['p'] for n in NN),max(n['p'] for n in NN))
