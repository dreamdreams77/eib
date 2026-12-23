#!/bin/sh
# Every chapter, on desktop and phone, a few at a time. Usage: sh qa/all.sh "desktop phone" "0 1 2 3 4 5 6 7"
cd "$(dirname "$0")/.."; npx tsc --noEmit || exit 1; mkdir -p qa/shots; for m in $1; do for c in $2; do echo "$m $c"; done; done | xargs -P 4 -L 1 sh -c 'timeout 60 node qa/play.mjs $0 $1 $1 > qa/shots/play-$0-$1.txt 2>&1; echo "== $0 $1 $(grep -E "FAILED|FINISHED|ERROR" qa/shots/play-$0-$1.txt | cut -c1-220)"'
