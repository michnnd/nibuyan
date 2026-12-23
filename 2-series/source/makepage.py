import json,os,urllib.parse as u
P='../taiwan-antiscam/'; S=json.load(open('series.json')); D='2-series/'; os.makedirs(P+D,exist_ok=True); q=u.quote
fn=lambda e:f"短劇組_詐騙劇本 第{e['n']:02d}集 {e['title']}_M93b.mp4"
IDEA=["詐騙集團有劇本，這是一句大家都聽過的話。這部短劇就讓觀眾走進那座劇場：十集、十本劇本、十張面具，後面卻只有一個人在唸稿。","每一集都是同一個遊戲。戲演到一半，被害人快要答應了，林阿嬤打板大喊「卡！」。她只問一個常識問題，布景就倒了。觀眾記住的不是一長串提醒，而是一個喊停的動作。","十集連起來是另一個故事：躲在面具後面的年輕人是誰？他應徵的是「劇場助理」，報到那天存摺就被老闆收走。第八集，他自己也打電話給媽媽，說一切都很好。第十集，他放下劇本，打了165。我們想說的是：誰都可能被寫進劇本，也誰都可以不演。"]
INTRO="每集約一分多鐘，一集破解一種手法。人物有退休的國雄伯、上班族志豪與佩珊、學生阿哲與小晴、豆花攤的阿蘭姨、媽媽美惠和阿水伯。被騙的人不笨，只是剛好遇到寫給他的劇本；戲裡沒有人責怪他們，最後說「不」的也是他們自己。每集結尾由林阿嬤舉牌，留下一句可以直接記住的話。"
PROC=["故事與臺詞：由 Claude（Anthropic）依參賽者的指示編寫，內容參考警政宣導常見的詐騙手法。人物與情節均為虛構。","畫面：沒有使用圖像或影片生成服務。九位人物、十張面具、六組布景全部由 Claude 撰寫的 JavaScript 程式逐格繪製，每秒 30 格，再以 FFmpeg 合成。","配音：開源語音模型 Kokoro-82M v1.1-zh（Apache 2.0），嘴型依照每一格的音量開合。","音樂與音效：由 Claude 撰寫的 Python 程式合成，每集調性與速度不同，沒有使用取樣素材。","檢查：以語音辨識核對全部臺詞，再逐場檢查畫面與字幕。","字型：霞鶩文楷 TC、Noto Sans TC（SIL Open Font License）。"]
dur=lambda n:json.load(open(f'ep/tl{n}.json'))['end']
def mmss(s): s=int(round(s)); return f'{s//60} 分 {s%60:02d} 秒'
tot=sum(dur(e['n']) for e in S)
md=f"# 短劇組：《詐騙劇本》\n\n- 參賽組別：AI短劇組\n- 參賽者暱稱：M93b\n- 集數：10 集，每集超過 60 秒，全長 {mmss(tot)}\n- 規格：1920 × 1080，MP4，國語配音，中英字幕\n\n## 創作理念（公開）\n\n"+'\n\n'.join(IDEA)+f"\n\n## 作品介紹（公開）\n\n{INTRO}\n\n"+'\n'.join(f"{e['n']}. 《{e['title']}》（{mmss(dur(e['n']))}）：{e['rule']}" for e in S)+"\n\n## 製作過程（不公開）\n\n"+'\n'.join(f'{i}. {x}' for i,x in enumerate(PROC,1))+"\n\n附上三張工作截圖：process-1（分鏡）、process-2（人物與面具）、process-3（布景）。\n"
open(P+D+'作品資料.md','w').write(md)
css=open(P+'index.html').read().split('<style>')[1].split('</style>')[0].split('/*s*/')[0]
eps=''.join(f'<article><video controls preload="none" poster="{D}ep{e["n"]:02d}.jpg" src="{q(D+fn(e))}"></video><h3>第{e["n"]}集　{e["title"]}</h3><p>{e["rule"]}<br><a download href="{q(D+fn(e))}">下載 MP4</a>　{mmss(dur(e["n"]))}</p></article>' for e in S)
page=f'''<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>詐騙劇本（全10集）｜參賽作品資料夾</title><meta name="description" content="2027就「AI」護台灣！反詐騙AI公益創作大賽，短劇組參賽作品"><style>{css}/*s*/article h3{{margin:10px 0 0;font-size:19px}}article p{{font-size:15px;line-height:1.6}}.eps{{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:22px 18px;margin-top:14px}}</style></head><body><main>
<h1>《詐騙劇本》全十集</h1><p class="sub">2027就「AI」護台灣！反詐騙AI公益創作大賽　AI短劇組　參賽者：M93b<br>10 集，每集超過 60 秒，全長 {mmss(tot)}，1920 × 1080，國語配音，中英字幕</p>
<p>請從第一集開始看：每集破解一種手法，十集合起來是面具後面那個年輕人的故事。</p><div class="eps">{eps}</div>
<h2>創作理念</h2>{''.join(f'<p>{x}</p>' for x in IDEA)}<h2>作品介紹</h2><p>{INTRO}</p><h2>製作過程</h2><ol>{''.join(f'<li>{x}</li>' for x in PROC)}</ol>
<h2>工作截圖</h2><div class="row"><a href="{D}process-1.jpg"><img alt="分鏡" src="{D}process-1.jpg"></a><a href="{D}process-2.jpg"><img alt="人物與面具" src="{D}process-2.jpg"></a><a href="{D}process-3.jpg"><img alt="布景" src="{D}process-3.jpg"></a></div>
<p style="margin-top:28px"><a href="./">短片組作品《你不演，就演不下去》</a>　<a href="https://github.com/michnnd/nibuyan">檔案與原始碼</a></p></main></body></html>'''
open(P+'series.html','w').write(page)
i=open(P+'index.html').read(); L='<p id="series-link"><a href="series.html">短劇組作品：《詐騙劇本》全十集</a></p>'
if 'series-link' not in i: i=i.replace('<h2>創作理念</h2>',L+'<h2>創作理念</h2>',1); open(P+'index.html','w').write(i)
json.dump({e['n']:fn(e) for e in S},open('names.json','w'),ensure_ascii=False); print('total',mmss(tot),'shortest',round(min(dur(e['n']) for e in S),1))
