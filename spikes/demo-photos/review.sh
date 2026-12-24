#!/bin/zsh
# review.sh out.png folder template...
out=$1; dir=$2; shift 2; f=(); for t in $@; do for s in -1 -2 -3 -4 "" -wide; do [ -f "$dir/$t$s.png" ] && f+=("$dir/$t$s.png"); done; done
node sheet.mjs $out 6 250 $f
