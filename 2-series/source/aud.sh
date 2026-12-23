#!/bin/bash
n=$1; ffmpeg -loglevel error -y -i out/ep$n.mp4 -i ep/mix$n.wav -map 0:v -map 1:a -af "loudnorm=I=-15:TP=-2:LRA=11,aresample=48000,alimiter=limit=0.74:level=false" -c:v copy -c:a aac -b:a 224k -shortest -movflags +faststart out/tmp$n.mp4 && mv out/tmp$n.mp4 out/ep$n.mp4
