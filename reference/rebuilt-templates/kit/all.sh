# bash kit/all.sh [id ...] : check.cjs and try.cjs for the given sites (or all), 4 at a time. Results: shots/check-<id>.txt, shots/try-<id>.txt, summary printed.
cd "$(dirname "$0")/.."; mkdir -p shots; L="${@:-$(ls sites)}"
echo $L | tr ' ' '\n' | xargs -P 4 -I{} sh -c 'node kit/check.cjs {} > shots/check-{}.txt 2>&1'
echo $L | tr ' ' '\n' | xargs -P 4 -I{} sh -c 'node kit/try.cjs {} > shots/try-{}.txt 2>&1'
for i in $L; do echo "$(tail -1 shots/check-$i.txt | cut -d. -f1) | try-it page: $(grep -c PASS shots/try-$i.txt) pass, $(grep -cE 'FAIL|ERR' shots/try-$i.txt) fail"; done
