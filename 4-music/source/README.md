# 《這齣戲，我不演》 I Won’t Play This Part

2:32, 108 BPM, 4/4. Verses in A minor, chorus in C major, final chorus up a tone in D major.

## What is original
Lyrics, melody, chords and arrangement were written for this song (with AI, Claude), in `scripts/songdata.py` and `scripts/band.py`. No existing song or recording was used, and no real singer was imitated.
The melody was written as notes first and the voice sings those notes, so `score.pdf` is the source score, not a transcription.

## How the voice was made
All voices are synthetic. The lead is Kokoro voice zf_027, the harmony zf_017, the low voice in the final chorus zm_056. Each spoke one sentence, SoulX-Singer turned that into a short sung reference, and then sang the song from the score. The singer recording bundled with SoulX-Singer was not used.

## Tools and licences
| Tool | Use | Licence |
|---|---|---|
| [SoulX-Singer](https://github.com/Soul-AILab/SoulX-Singer) code | singing | Apache-2.0 |
| [SoulX-Singer weights](https://huggingface.co/Soul-AILab/SoulX-Singer) | singing | Apache-2.0 (model card). Its notice also asks users not to impersonate people or deceive |
| [Kokoro-82M-v1.1-zh](https://huggingface.co/hexgrad/Kokoro-82M-v1.1-zh) | synthetic reference voices | Apache-2.0; its Chinese training voices were granted by LongMaoData |
| [GeneralUser GS 2.0.3](https://github.com/mrbumpy409/GeneralUser-GS) | every instrument: pizzicato, bass, brushes, guitar, accordion, clarinet, strings, glockenspiel, piano | GeneralUser GS License 2.0: free for private or commercial music. The author says he cannot be fully sure of the origin of every sample (`models/sf/LICENSE.txt`) |
| tinysoundfont | plays the samples | MIT |
| whisper-small | checking the words | Apache-2.0 |
| PyTorch, transformers, librosa, SciPy, pyloudnorm, pypinyin, OpenCC (Python) | processing | open source (BSD, Apache-2.0, ISC, MIT) |
| ffmpeg | MP3 export | LGPL/GPL, does not affect the output |
| LXGW WenKai TC, Noto Sans TC | score fonts | SIL OFL 1.1 |

Check the contest's own rules on AI disclosure before entering, and say the voice is AI.

## Files
`final.wav`, `final.mp3`, `score.pdf` (numbered notation, chords, lyrics), `lyrics.txt`, `timing.json` (seconds: sections, lines, and each character). Times come from the score; the voice follows it.
