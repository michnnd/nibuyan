#!/bin/bash
# load the singing model only with >=40% memory free; resume after a watchdog stop
cd "$(dirname "$0")/.."
for try in 1 2 3 4 5 6; do
  for i in $(seq 60); do f=$(memory_pressure | tail -1 | grep -o '[0-9]*%' | tr -d %); [ "$f" -ge 45 ] && break; sleep 5; done
  echo "try $try free $f% $(date +%T)"; [ "$f" -lt 40 ] && continue
  env/bin/python -u scripts/takes.py && break; sleep 5
done; echo ALLDONE
