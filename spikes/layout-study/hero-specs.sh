# prints the specs for the five heroes: normal, longest text, no photo, 1 product, no product
i=0; T=(warm-kitchen-food calm-home-living soft-glow-beauty clean-minimal-fashion modest-elegant); C=(food home beauty gadgets fashion)
for v in cover half frame shelf words; do t=${T[$i]}; c=${C[$i]}
 echo "$v-1normal-th=sec=hero&v=$v&lang=th&cat=$c&theme=$t"; echo "$v-2normal-id=sec=hero&v=$v&lang=id&cat=$c&theme=$t&scheme=scheme-3"
 echo "$v-3long-th=sec=hero&v=$v&lang=th&cat=$c&theme=$t&long=1"; echo "$v-4long-id=sec=hero&v=$v&lang=id&cat=$c&theme=$t&long=1"
 echo "$v-5nophoto-th=sec=hero&v=$v&lang=th&cat=$c&theme=$t&photo=none&n=1"; echo "$v-6one-id=sec=hero&v=$v&lang=id&cat=$c&theme=$t&n=1&scheme=scheme-4"; echo "$v-7noproduct-th=sec=hero&v=$v&lang=th&cat=$c&theme=$t&photo=none&n=0"; i=$((i+1)); done
