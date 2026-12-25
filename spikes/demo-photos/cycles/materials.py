# The material study, and the Cycles shader built from it.
#
# Every material of every model gets its own procedural maps: roughness, bump on top of its drawn normal map, colour drift and cavity shade,
# all from noise placed by its own seed, so no two parts wear the same way. What changes per material is HOW it meets light:
#
#   thin   light passes through and comes out diffuse on the other side (cloth you can hold to a window, leaves, petals, paper bits)
#   sss    light enters, travels and comes back out nearby (wax, soap, cream, fruit, bread, rice, porcelain, soft plastic)
#   solid  neither: thick or opaque things (denim, canvas, hoodies, velvet, brocade, leather, metal, stone, wood, printed film)
#
# Numbers, all for a picture where 1 unit is 280 pixels (render.py rescales them for other cameras):
#   rv   how far the roughness map swings around the drawn roughness     cv  colour drift      ao  shade in folds and joints
#   bump (pattern, detail per unit, height)   wave  height of slow unevenness: nothing is perfectly flat     rim  lighter edge at glancing angles
#   sss  (weight, distance, tint of what travels furthest)     thin  share of light that passes through     sheen  least sheen (fibre glow)
import bpy,os,re,zlib
F=dict
WARM=(1,.45,.28);MILK=(1,.8,.65);RED=(1,.18,.08);GREEN=(.35,1,.18);SKIN=(1,.55,.4);EVEN=(1,1,1)
RECIPES={
 # --- cloth you can see light through
 'voile':   F(thin=.52,rv=.08,cv=.03,ao=.18,bump=('thread',85,.0016),wave=.004,rim=.22,sheen=.35),
 'silk':    F(thin=.24,rv=.12,cv=.03,ao=.25,bump=('thread',80,.0010),wave=.004,rim=.30,sheen=.5),
 'satin':   F(thin=.16,rv=.12,cv=.03,ao=.28,bump=('thread',90,.0008),wave=.004,rim=.32,sheen=.4),
 'crepe':   F(thin=.24,rv=.10,cv=.05,ao=.35,bump=('grain',70,.0030),wave=.005,rim=.22,sheen=.4),
 'shirting':F(thin=.24,rv=.09,cv=.04,ao=.32,bump=('thread',80,.0018),wave=.005,rim=.16,sheen=.2),
 'pashmina':F(thin=.20,rv=.09,cv=.06,ao=.35,bump=('fuzz',60,.0036),wave=.006,rim=.26,sheen=.5),
 'tunic':   F(thin=.12,rv=.09,cv=.05,ao=.35,bump=('thread',75,.0022),wave=.006,rim=.18,sheen=.3),
 # --- cloth that is nearly or fully solid
 'jersey':  F(thin=.08,rv=.08,cv=.05,ao=.38,bump=('fuzz',70,.0026),wave=.007,rim=.18,sheen=.35),
 'stretch': F(rv=.07,cv=.03,ao=.35,bump=('grain',90,.0008),wave=.004,rim=.20,sheen=.25),   # smooth sport cloth
 'knit':    F(rv=.07,cv=.07,ao=.50,bump=('fuzz',48,.0050),wave=.008,rim=.24,sheen=.55),
 'fleece':  F(rv=.06,cv=.07,ao=.45,bump=('fuzz',42,.0060),wave=.008,rim=.22,sheen=.5),
 'towel':   F(thin=.10,rv=.07,cv=.05,ao=.42,bump=('fuzz',50,.0050),wave=.006,rim=.18,sheen=.4),
 'canvas':  F(rv=.09,cv=.06,ao=.40,bump=('thread',55,.0040),wave=.007,rim=.10,sheen=.15),
 'velvet':  F(rv=.05,cv=.06,ao=.45,bump=('fuzz',60,.0030),wave=.004,rim=.40,sheen=1),
 'brocade': F(rv=.12,cv=.05,ao=.38,bump=('thread',70,.0016),wave=.005,rim=.14),
 'mesh':    F(rv=.08,cv=.04,ao=.3,bump=('thread',60,.0030),wave=.003,rim=.14,sheen=.2),
 'thread':  F(rv=.08,cv=.06,ao=.35,bump=('fuzz',85,.0018),wave=0,rim=.20,sheen=.35),
 'webbing': F(rv=.09,cv=.05,ao=.40,bump=('thread',75,.0028),wave=.002,rim=.14,sheen=.2),
 'woven tag':F(rv=.08,cv=.03,ao=.2,bump=('thread',85,.0014),wave=.003,rim=.10,sheen=.15),
 'cloth print':F(rv=.10,cv=.04,bump=('thread',70,.0020),wave=.003,rim=.05),
 'leather': F(rv=.14,cv=.08,ao=.45,bump=('hide',30,.0014),wave=.006,rim=.10),
 'suede':   F(rv=.05,cv=.09,ao=.45,bump=('fuzz',60,.0036),wave=.006,rim=.26,sheen=.6),
 # --- things light sinks into
 'wax':     F(sss=(.75,.10,MILK),rv=.12,cv=.03,ao=.12,bump=('orange',9,.0030),wave=.006,rim=.05),
 'soap':    F(sss=(.60,.11,SKIN),rv=.13,cv=.03,ao=.12,bump=('orange',8,.0036),wave=.007,rim=.06),
 'cream':   F(sss=(.70,.09,MILK),rv=.10,cv=.02,ao=.10,bump=('orange',7,.0020),wave=.004,rim=.05),
 'lipstick':F(sss=(.35,.05,SKIN),rv=.12,cv=.03,ao=.15,bump=('orange',14,.0014),wave=.003,rim=.08),
 'gummy':   F(sss=(.85,.16,EVEN),rv=.12,cv=.04,ao=.06,bump=('orange',9,.0040),wave=.008,rim=.10),
 'gelatine':F(clear=.42,sss=(.9,.22,EVEN),rv=.09,cv=.03,bump=('orange',9,.0030),wave=.008,rim=.06),   # gummy bears: you half see through them
 'candy':   F(sss=(.50,.07,EVEN),rv=.12,cv=.04,ao=.10,bump=('orange',14,.0020),wave=.004,rim=.06),
 'petal':   F(thin=.34,sss=(.25,.03,SKIN),rv=.12,cv=.08,ao=.25,bump=('fuzz',45,.0022),wave=.005,rim=.20,sheen=.25),
 'leaf':    F(thin=.30,rv=.16,cv=.12,ao=.25,bump=('hide',22,.0024),wave=.005,rim=.08),
 'stem':    F(sss=(.20,.03,GREEN),rv=.12,cv=.12,ao=.2,bump=('grain',35,.0022),wave=.003,rim=.08),
 'dry grass':F(thin=.30,rv=.06,cv=.10,ao=.2,bump=('fuzz',60,.002),wave=0,rim=.20),
 'chilli':  F(sss=(.35,.05,RED),rv=.12,cv=.07,ao=.18,bump=('orange',16,.0024),wave=.005,rim=.04),
 'fruit':   F(sss=(.40,.07,RED),rv=.12,cv=.08,ao=.18,bump=('orange',20,.0024),wave=.005,rim=.05),
 'onion':   F(sss=(.42,.07,SKIN),rv=.14,cv=.08,ao=.18,bump=('hide',18,.0020),wave=.004,rim=.06),
 'rice':    F(sss=(.60,.05,MILK),rv=.12,cv=.05,ao=.15,bump=('grain',45,.0010),wave=0,rim=.04),
 'bread':   F(sss=(.35,.06,WARM),rv=.12,cv=.07,ao=.30,bump=('pits',26,.0040),wave=.006,rim=.06),
 'cake':    F(sss=(.38,.06,EVEN),rv=.06,cv=.07,ao=.45,bump=('pits',34,.0075),wave=.005,rim=.04),
 'cracker': F(sss=(.28,.05,WARM),rv=.12,cv=.09,ao=.35,bump=('pits',30,.0050),wave=.004,rim=.04),
 'nut':     F(sss=(.18,.04,WARM),rv=.12,cv=.10,ao=.32,bump=('pits',24,.0040),wave=.004,rim=.04),
 'brownie': F(sss=(.06,.03,WARM),rv=.14,cv=.09,ao=.50,bump=('pits',28,.0070),wave=.006,rim=.02),
 'porcelain':F(sss=(.14,.04,MILK),rv=.08,cv=.03,ao=.18,bump=('orange',11,.0018),wave=.004,rim=.04),
 'pearl':   F(sss=(.35,.04,SKIN),rv=.06,cv=.03,ao=.1,bump=('orange',20,.0006),wave=0,rim=.30),
 'silicone':F(sss=(.14,.04,EVEN),rv=.09,cv=.02,ao=.2,bump=('grain',85,.0009),wave=.002,rim=.10),
 'soft plastic':F(sss=(.16,.05,EVEN),rv=.10,cv=.02,ao=.18,bump=('orange',18,.0010),wave=.003,rim=.05),
 'foam':    F(rv=.03,cv=.06,ao=.45,bump=('pits',60,.0050),wave=.003,rim=.12,sheen=.2),
 # --- solid
 'plastic': F(rv=.09,cv=.02,ao=.20,bump=('orange',24,.0008),wave=.002,rim=.04),
 'matte plastic':F(rv=.08,cv=.02,ao=.22,bump=('grain',80,.0012),wave=.002,rim=.06),
 'rubber':  F(rv=.08,cv=.03,ao=.25,bump=('grain',75,.0018),wave=.002,rim=.10),
 'metal':   F(rv=.11,cv=.03,ao=.22,bump=('scratch',70,.0006),wave=.0015),
 'new steel': F(rv=.02,cv=.008,ao=.18,bump=('scratch',70,.0003),wave=.0008),   # new steel: even, with fine lines
 'brushed': F(rv=.13,cv=.03,ao=.22,bump=('scratch',85,.0012),wave=.0015),
 'powder coat':F(rv=.09,cv=.02,ao=.20,bump=('grain',80,.0020),wave=.002,rim=.05),
 'enamel':  F(rv=.08,cv=.03,ao=.18,bump=('orange',14,.0016),wave=.003,rim=.04),
 'glass':   F(rv=.035,wave=.0016),
 'liquid':  F(rv=0),
 'jelly':   F(rv=.06,wave=.004,haze=.10,deep=1.6),
 'screen':  F(rv=.05),
 'film':    F(rv=.13,cv=.02,ao=.30,bump=('hide',7,.0050),wave=.009,rim=.06),
 'paper':   F(rv=.07,cv=.03,ao=.20,bump=('fibre',55,.0018),wave=.002,rim=.04),
 'card':    F(rv=.08,cv=.03,ao=.25,bump=('fibre',45,.0022),wave=.004,rim=.04),
 'paper bits':F(thin=.20,rv=.08,cv=.03,ao=.1,bump=('fibre',50,.0014),wave=.002,rim=.06),
 'label':   F(rv=.09,cv=.02,bump=('fibre',60,.0010),wave=.0015,rim=.03),
 'ink':     F(rv=.08,cv=.02),
 'wood':    F(rv=.13,cv=.07,ao=.38,bump=('fibre',30,.0030),wave=.004,rim=.03),
 'terracotta':F(rv=.06,cv=.10,ao=.35,bump=('pits',45,.0040),wave=.006,rim=.05),
 'stone':   F(rv=.07,cv=.05,ao=.28,bump=('pits',50,.0028),wave=.005,rim=.03),
 'marble':  F(sss=(.12,.05,MILK),rv=.05,cv=.02,ao=.10,bump=('orange',10,.0008),wave=.003,rim=.03),   # polished stone: marble, terrazzo
 'concrete':F(rv=.10,cv=.08,ao=.35,bump=('pits',30,.0060),wave=.008,rim=.02),
 'plaster': F(rv=.06,cv=.035,ao=.10,bump=('grain',22,.0040),wave=.012),
 'backdrop':F(rv=.05,cv=.018,bump=('grain',45,.0016),wave=.006),
 'tile':    F(rv=.09,cv=.05,ao=.35,bump=('orange',9,.0030),wave=.006,rim=.02),
 'earth':   F(rv=.05,cv=.16,ao=.55,bump=('pits',30,.0120),wave=.010),
 'powder':  F(rv=.04,cv=.12,ao=.45,bump=('pits',60,.0060),wave=.004),
 'light':   F(rv=0),
}
GOBO=re.compile(r'^palm|Gobo|^slat|^dapple')
# Who gets what. First line that fits wins. The text is the chain of functions that made the material, inner first ("satin<satinDress");
# the optional second part looks at the drawn values: metal, coat, 2 sides, see-through ...
metal=lambda m:m.get('metalness',0)>.45
clear=lambda m:m.get('transmission',0)>.3
glow=lambda m:m.get('emissiveIntensity',0)>0 and max(m.get('emissive',[0]))>0
ink=lambda m:m.get('transparent') and ('alphaMap' in m or 'map' in m)
coat=lambda m:m.get('clearcoat',0)>.05
soft=lambda m:m.get('sheen',0)>0
two=lambda m:m.get('double')
drawn=lambda m:'map' in m
vc=lambda m:m.get('vertexColors')
rough=lambda a:lambda m:m.get('roughness',0)>=a
RULES=[
 # sweets: the old renderer faked their glow with a little emission; here light really goes through them
 (r'^gum\b',None,'gelatine'),(r'^sugar\b',None,'gummy'),(r'^lump\b',None,'gummy'),
 (r'.',glow,'light'),
 (r'^(gloss|satin|matte)\b',lambda m:vc(m) and not metal(m),'candy'),
 # the rebuilt sites' own models
 (r'^base<(jersey|cot)',None,'jersey'),(r'^base<denim|^denim',None,'canvas'),(r'^base<tech',None,'stretch'),(r'^look<',lambda m:coat(m) and 'normalMap' in m,'leather'),
 (r'^(linen|beanbag|pouf|hammock)\b',lambda m:not metal(m) and not clear(m),'canvas'),
 (r'^velvet<',None,'velvet'),(r'^ribs\b',None,'knit'),(r'^rug\b',lambda m:'normalMap' in m,'fleece'),
 (r'^(rope|spool|once<thread|yarnBall)\b',lambda m:not metal(m),'thread'),
 (r'^satin<(mixed|tiles|banners)',None,'satin'),
 (r'^oneLeather',None,'leather'),(r'^(hobo|flap|zipBag|sandal|bucket)\b',lambda m:rough(.55)(m) and not ink(m),'suede'),
 (r'^(clay|thrown|ceramic|coat<bronzeGlaze)\b',lambda m:not rough(.6)(m) and not metal(m),'porcelain'),(r'^clay\b',None,'terracotta'),
 (r'^coat\b',lambda m:'normalMap' in m,'powder coat'),
 (r'^(orange|peel)\b',None,'fruit'),(r'^(cucumber|vc<cucumber|aloeSlice)',lambda m:not clear(m),'candy'),
 (r'^(vc|fl)<doughnut',lambda m:not rough(.5)(m),'candy'),(r'^vc<doughnut|^vc<(bananaBread|loaf|toast)',None,'bread'),(r'^doughnutBox',None,'card'),(r'^doughnut\b',None,'candy'),
 (r'^vc<cakeSlice',rough(.6),'cake'),(r'^vc<cakeSlice',None,'cream'),(r'^cake$',lambda m:coat(m) and two(m),'cream'),(r'^vc<ovalPlate|^(clayBowl|dish)\b',None,'porcelain'),
 (r'^(bananaCoin|mangoCubes|lime)\b',None,'candy'),(r'^(vc<)?friedRice|^noodleSoup',lambda m:vc(m) and rough(.1)(m),'rice'),(r'^satay',None,'brownie'),
 (r'^(marble|terrazzo)\b',None,'marble'),(r'^tilePanel',lambda m:'normalMap' in m,'concrete'),(r'^blooms',None,'petal'),(r'^pompom',None,'fleece'),(r'^sponge',None,'foam'),(r'^wickCoil',None,'thread'),
 (r'^(gel|scrub)\b',lambda m:not clear(m),'cream'),(r'^aloe\b|^leafy|^tree|^fir\b',None,'leaf'),(r'^oats',None,'cracker'),
 (r'^shell\b|^riceBowl',lambda m:not clear(m),'porcelain'),(r'^wrapLabel',None,'label'),(r'^standPouch',None,'film'),
 (r'^(opened|closed|gift|card)\b(?!.*Bag)',lambda m:not metal(m) and not ink(m),'card'),
 (r'^(keyboard|plastic|record|tube)\b',lambda m:not metal(m) and not clear(m) and not ink(m),'plastic'),
 (r'jelly|dome|gummy|drops|gel\b',clear,'jelly'),
 (r'sambal|liquid|^toner|^serum|^tint|gloss|salt',lambda m:clear(m) and m.get('roughness',1)<.012 and m.get('ior',1.5)<1.45,'liquid'),
 (r'.',clear,'glass'),
 (r'^bandMat|brocade',lambda m:'normalMap' in m,'brocade'),
 # parts that belong to something else than the product they sit on
 (r'^curvedLabel',None,'label'),
 (r'^(hanger|woodMat|stick\b(?!<(balm|blush))|sticks\b)',lambda m:not metal(m),'wood'),
 (r'^lidM',None,'enamel'),
 (r'^(riceBag|soapPouch|roti)\b',lambda m:two(m),'film'),
 (r'^soapPouch',None,'plastic'),
 (r'^dirt',None,'earth'),
 (r'^vase',None,'porcelain'),
 (r'^stickCap',None,'plastic'),
 (r'^stickerSheet|^brownies',lambda m:not m.get('vertexColors'),'card'),
 (r'^pashminaDraped',lambda m:'normalMap' in m and not two(m),'stone'),
 (r'^(serum|gloss|tint|toner)\b',lambda m:m.get('roughness')==.5,'rubber'),
 (r'^steel\b',metal,'new steel'),
 (r'.',metal,'metal'),
 # printed and woven words
 (r'labelMat|woven|flag|patch\b',None,'woven tag'),
 (r'inkMat<toteFlat|inkMat<(satin|pouch|wrap|hang|fold)|printMat|embro|puffPrint',None,'cloth print'),
 (r'^clothMat<hijabs?(OnRail|Folded)',two,'voile'),
 (r'^cap<',lambda m:m.get('transparent'),'mesh'),
 (r'.',ink,'ink'),
 # clothes: thin first
 (r'hijabs?(OnRail|Folded)|voal|voile',two,'voile'),
 (r'silkMat|satinDraped',None,'silk'),
 (r'crepe',two,'crepe'),
 (r'satin|partyClutch|bow\b|ribbon|sash',lambda m:two(m) or soft(m),'satin'),
 (r'velvet|curtain',two,'velvet'),
 (r'pashmina|fringe',None,'pashmina'),
 (r'blouse|foldedShirt|patternMat|wrapSkirt|skirt',two,'shirting'),
 (r'tunic|abaya|clothMat',two,'tunic'),
 (r'towel|terry|drape<towel',two,'towel'),
 (r'knit|heather|sock|rib\b',two,'knit'),
 (r'hoodie|fleece',two,'fleece'),
 (r'(cap|trucker).*|net\b|meshN',lambda m:two(m) and m.get('transparent'),'mesh'),
 (r'tote|pouch|\bcap\b|cap<|canvasMat|awning|umbrella|payung',lambda m:two(m) or soft(m) or 'normalMap' in m,'canvas'),
 (r'fabric|teeMat|Tee\b',two,'jersey'),
 (r'cord|strap|cable<|usbCable|braid|webb',lambda m:'normalMap' in m or soft(m),'webbing'),
 (r'leather|hide|saddle|wallet|clutch',None,'leather'),
 (r'suede',None,'suede'),
 (r'hangTag',None,'card'),
 (r'(Tee|knit|tunic|blouse|abaya|pashmina|tote|pouch|sock|skirt|Skirt|dress|Dress|Shirt|scarf|Scarf|hoodie|Hoodie|cap)\w*',lambda m:not two(m) and not coat(m) and m.get('roughness',0)>.6,'thread'),
 # beauty
 (r'candle|wax|lilin',lambda m:not two(m) and m.get('roughness',0)>.3,'wax'),
 (r'soap|sabun',None,'soap'),
 (r'jar$|jar<|cream|smear|swatch',lambda m:coat(m) and two(m),'cream'),
 (r'lip|balm|bullet|blush|stick\b',lambda m:.12<m.get('roughness',0)<.5 and not drawn(m) and coat(m),'lipstick'),
 (r'petal|rose|lavender|(?<!Grip<)ballFlower|flowers|bunga|blossom',lambda m:not coat(m),'petal'),
 (r'leaf|fern|frond|moneyPlant|foliage|lemongrass|sereh|aloe',None,'leaf'),
 (r'[sS]prig|stem',None,'stem'),
 (r'dryGrass|grass',None,'dry grass'),
 # food
 (r'chilliPowder|bubuk|powder',lambda m:not coat(m),'powder'),
 (r'chilli|sambalM|cabai',None,'chilli'),
 (r'\bberry|\bpeach\b|citrus|tomato',None,'fruit'),
 (r'shallot|shM|onion',None,'onion'),
 (r'rice|beras',None,'rice'),
 (r'brownies?',lambda m:m.get('vertexColors'),'brownie'),
 (r'bread|roti|bun\b',lambda m:m.get('vertexColors'),'bread'),
 (r'sector|bolu|cake\b|crumb',lambda m:m.get('vertexColors') or 'normalMap' in m,'cake'),
 (r'nastar|nbOut|cookie',None,'bread'),
 (r'cracker|chips|keripik|puffed',lambda m:m.get('vertexColors') or m.get('roughness',0)>.45,'cracker'),
 (r'[nN]ut\b|nut|kacang|\bbeans?M?\b',None,'nut'),
 (r'kopi|keripik|pillow|pouchBag|refill|standUp|gusset|sachet',None,'film'),
 # home
 (r'terra|clayMap|^pot\b|^pot<|saucer|floorTile|clayMat',None,'terracotta'),
 (r'soil|earth|tanah',None,'earth'),
 (r'mug|plate|bowl|china|stack|vase|glaze|enamelM|sticksOnRest|cup\b',lambda m:not (m.get('roughness',0)>.85 and not drawn(m)),'porcelain'),
 (r'can\b|wateringCan|siram|enamel|pin\b|pin<',None,'enamel'),
 (r'mug|plate|bowl|stack',None,'terracotta'),
 (r'wood|oak|plank|peg|crate|hanger|board|stick|pencil|timber|tableWood|counter',None,'wood'),
 (r'tileWall|tiles?\b',None,'tile'),
 (r'conc|cement',None,'concrete'),
 (r'poster|frame<|art\b',drawn,'paper'),
 # gadgets
 (r'phoneCase|silicone|popGrip|flowerGrip',lambda m:not drawn(m) or soft(m),'silicone'),
 (r'phone<|screen|lens',coat,'screen'),
 (r'headset|earbud|cushion|pad\b|tip\b',lambda m:m.get('roughness',0)>.55,'foam'),
 (r'speaker|grille',lambda m:soft(m),'mesh'),
 (r'charm|bead|cloud|puff|balloon|ball\b|star\b',None,'soft plastic'),
 (r'deskMat|rubber|sole',None,'rubber'),
 (r'bottle|flask|tumbler',lambda m:'normalMap' in m,'powder coat'),
 # paper and boxes
 (r'confetti',None,'paper bits'),
 (r'curvedLabel|label|sticker',None,'label'),
 (r'carton|box|card|giftBox|notebook|book|cover|envelope|tray|sheet',None,'card'),
 (r'paper|pages',None,'paper'),
 # surroundings
 (r'^stage|seamless|backdrop|^bg\b|wall\b',None,'backdrop'),
 (r'plaster|arch|^room|panelWall|ground|floor',None,'plaster'),
 (r'plinth|slab|block|wedge|stoneN|disc|podium|pebble|stone|shelf',None,'stone'),
 # whatever is left goes by its drawn values
 (r'.',lambda m:soft(m) and two(m),'canvas'),
 (r'.',lambda m:'normalMap' in m and m.get('roughness',0)>.8,'stone'),
 (r'.',coat,'plastic'),
 (r'.',lambda m:m.get('roughness',0)>.55,'matte plastic'),
 (r'.',None,'plastic'),
]
RULES=[(re.compile(a),b,c) for a,b,c in RULES]
def pick(m):
    for a,b,c in RULES:
        if a.search(m['from']) and (b is None or b(m)):return c

class Tree:
    def __init__(s,mt):mt.use_nodes=True;s.t=mt.node_tree;s.t.nodes.clear()
    def __call__(s,kind,**k):
        n=s.t.nodes.new('ShaderNode'+kind)
        for a,b in k.items():setattr(n,a,b)
        return n
    def put(s,sock,v):
        if isinstance(v,bpy.types.NodeSocket):s.t.links.new(v,sock)
        elif v is not None:sock.default_value=v
    def math(s,op,a,b=None,c=None,clamp=False):
        n=s('Math',operation=op,use_clamp=clamp)
        for i,v in enumerate((a,b,c)):s.put(n.inputs[i],v)
        return n.outputs[0]
    def mix(s,f,a,b,mode='MIX'):
        n=s('Mix',data_type='RGBA',blend_type=mode);s.put(n.inputs[0],f);s.put(n.inputs[6],a);s.put(n.inputs[7],b);return n.outputs[2]
    def noise(s,v,scale,detail=3,rough=.55,dist=0):
        n=s('TexNoise');s.put(n.inputs['Vector'],v);n.inputs['Scale'].default_value=scale;n.inputs['Detail'].default_value=detail;n.inputs['Roughness'].default_value=rough;n.inputs['Distortion'].default_value=dist;return n.outputs[0]
    def stretch(s,v,xyz):
        n=s('VectorMath',operation='MULTIPLY');s.put(n.inputs[0],v);n.inputs[1].default_value=xyz;return n.outputs[0]

def rgb(c):return(*c,1)
def make(i,m,size,src,scene,u=1.0):
    kind=pick(m);r=RECIPES[kind];mt=bpy.data.materials.new(f'{kind} | {m["from"]}');N=Tree(mt);seed=zlib.crc32(f'{scene}{i}{m["from"]}'.encode())
    # own piece of noise space for this material, and a little of its own for each object that wears it
    pos=N('NewGeometry').outputs['Position'];ob=N('ObjectInfo').outputs['Random'];at=N('VectorMath',operation='ADD');N.put(at.inputs[0],pos);at.inputs[1].default_value=((seed%997)*.37,(seed//997%991)*.41,(seed//988027%983)*.43)
    own=N('VectorMath',operation='SCALE');own.inputs[0].default_value=(31.7,17.3,23.9);N.put(own.inputs['Scale'],ob);p=N('VectorMath',operation='ADD');N.put(p.inputs[0],at.outputs[0]);N.put(p.inputs[1],own.outputs[0]);P=p.outputs[0]
    pics={}
    def pic(k):
        t=m[k];key=(t['pic'],t['repeat'],tuple(t['m']),k)
        if key in pics:return pics[key]
        im=bpy.data.images.load(os.path.join(src,f'pic-{t["pic"]}.png'),check_existing=True)
        if not t['srgb']:
            im=im if im.colorspace_settings.name=='Non-Color' else im.copy() if im.users else im;im.colorspace_settings.name='Non-Color'
        n=N('TexImage',image=im,extension='REPEAT' if t['repeat'] else 'EXTEND',interpolation='Linear');uv=N('UVMap',uv_map='uv').outputs[0];a,b,c,d,e,f=t['m']
        if max(abs(a-1),abs(e-1),abs(b),abs(c),abs(d),abs(f))>1e-6:
            o=N('VectorMath',operation='ADD');N.put(o.inputs[0],uv);o.inputs[1].default_value=(0,0,1);q=[]
            for v in((a,b,c),(d,e,f)):
                x=N('VectorMath',operation='DOT_PRODUCT');N.put(x.inputs[0],o.outputs[0]);x.inputs[1].default_value=v;q.append(x.outputs['Value'])
            x=N('CombineXYZ');N.put(x.inputs[0],q[0]);N.put(x.inputs[1],q[1]);uv=x.outputs[0]
        N.put(n.inputs[0],uv);pics[key]=n;return n
    # ---- colour and cover, as drawn
    col=rgb(m.get('color',(1,1,1)));cover=m.get('opacity',1) if m.get('transparent') else 1.0
    if 'map' in m:
        n=pic('map');col=N.mix(1,col,n.outputs[0],'MULTIPLY') if min(m['color'])<.999 else n.outputs[0]
        if m.get('transparent') or m.get('alphaTest',0)>0:cover=N.math('MULTIPLY',cover,n.outputs[1])
    if m.get('vertexColors'):n=N('VertexColor',layer_name='col');col=N.mix(1,col,n.outputs[0],'MULTIPLY')
    if 'alphaMap' in m:n=N('SeparateColor');N.put(n.inputs[0],pic('alphaMap').outputs[0]);cover=N.math('MULTIPLY',cover,n.outputs[1])
    if m.get('alphaTest',0)>0:cover=N.math('GREATER_THAN',cover,m['alphaTest'])
    drawn_col=col
    # ---- noise: slow drift, fine grain
    broad=N.noise(P,min(9,max(.5,2.6/max(size,.05)))*max(u,.3),4,.6,.4);fine=N.noise(P,34*u,3,.6)
    drift=N.math('MULTIPLY_ADD',N.math('SUBTRACT',broad,.5),1.5,N.math('MULTIPLY',N.math('SUBTRACT',fine,.5),.7))   # about -.5 .. .5
    if r.get('cv'):
        g=N.math('MULTIPLY_ADD',drift,2*r['cv'],1);h=N('HueSaturation');h.inputs['Hue'].default_value=.5;N.put(h.inputs['Value'],g);N.put(h.inputs['Hue'],N.math('MULTIPLY_ADD',N.math('SUBTRACT',fine,.5),.12*r['cv'],.5));N.put(h.inputs['Color'],col);col=h.outputs[0]
    # ---- shade in folds, seams and joints (only from the part itself, on top of the real occlusion Cycles traces)
    cavity=None
    if r.get('ao'):
        a=N('AmbientOcclusion',only_local=True,samples=6);a.inputs['Distance'].default_value=.10/u;cavity=N.math('POWER',a.outputs['AO'],1.3);dark=N.mix(1,col,rgb((.42,.38,.40)),'MULTIPLY');col=N.mix(N.math('MULTIPLY',N.math('SUBTRACT',1,cavity),r['ao']),col,dark)
    # ---- roughness map
    ro=m.get('roughness',.6)
    if 'roughnessMap' in m:n=N('SeparateColor');N.put(n.inputs[0],pic('roughnessMap').outputs[0]);ro=N.math('MULTIPLY',ro,n.outputs[1])
    if r.get('rv'):
        smear=N.noise(N.stretch(P,(1,1.7,.55)),7*u,5,.65,1.2);v=N.math('ADD',N.math('MULTIPLY',drift,1.1),N.math('SUBTRACT',smear,.5));ro=N.math('MULTIPLY_ADD',v,2*r['rv'],ro)
        if cavity is not None:ro=N.math('MULTIPLY_ADD',N.math('SUBTRACT',1,cavity),.12,ro)
        ro=N.math('MINIMUM',N.math('MAXIMUM',ro,.02 if kind!='glass' else .0),1.0)
    # ---- normal: drawn map first, then slow unevenness, then the surface's own grain
    nor=None
    if 'normalMap' in m:n=N('NormalMap',uv_map='uv');n.inputs['Strength'].default_value=min(2,m.get('normalScale',1));N.put(n.inputs['Color'],pic('normalMap').outputs[0]);nor=n.outputs[0]
    def bump(h,height,strength=1):
        nonlocal nor;b=N('Bump');b.inputs['Strength'].default_value=strength;b.inputs['Distance'].default_value=height/u;N.put(b.inputs['Height'],h);N.put(b.inputs['Normal'],nor);nor=b.outputs[0]
    if r.get('wave'):bump(N.noise(P,min(4.5,max(1.2,3.2/max(size,.05)))*u,2,.45),r['wave']*min(1.6,max(.35,size)))
    if r.get('bump'):
        pat,sc,ht=r['bump'];sc*=u
        if pat=='thread':h=N.math('ADD',N.noise(N.stretch(P,(.22,.22,1)),sc,2,.5),N.noise(N.stretch(P,(1,1,.22)),sc,2,.5))
        elif pat=='fuzz':h=N.noise(P,sc,5,.75,.8)
        elif pat=='fibre':h=N.noise(N.stretch(P,(.3,1,.8)),sc,4,.65,.5)
        elif pat=='scratch':h=N.math('POWER',N.noise(N.stretch(P,(.06,.06,1)),sc,3,.6),2)
        elif pat=='orange':h=N.noise(P,sc,1,.4)
        elif pat in('pits','hide'):
            x=N('TexVoronoi',feature='SMOOTH_F1' if pat=='hide' else 'F1');N.put(x.inputs['Vector'],P);x.inputs['Scale'].default_value=sc;x.inputs['Randomness'].default_value=1;e=x.outputs['Distance'];h=N.math('ADD',N.math('MINIMUM',e,.45) if pat=='pits' else e,N.math('MULTIPLY',N.noise(P,sc*1.7,3,.6),.7))
        else:h=N.noise(P,sc,3,.7)
        bump(h,ht)
    # ---- Fresnel edge: fibres and dust catch light where the surface turns away
    if r.get('rim'):
        w=N('LayerWeight');w.inputs['Blend'].default_value=.5;N.put(w.inputs['Normal'],nor);e=N.math('MULTIPLY',N.math('POWER',w.outputs['Facing'],3.2),r['rim']);col=N.mix(e,col,N.mix(.45,col,rgb(m.get('sheenColor') or (1,1,1)) if kind=='velvet' else rgb((1,1,1))))
    # ---- the surface
    b=N('BsdfPrincipled',subsurface_method='BURLEY');I=b.inputs;N.put(I['Base Color'],col);N.put(I['Roughness'],ro);N.put(I['Metallic'],m.get('metalness',0));N.put(I['IOR'],m.get('ior',1.5));N.put(I['Normal'],nor);N.put(I['Alpha'],cover if not m.get('transmission') else 1.0)
    if 'metalnessMap' in m:n=N('SeparateColor');N.put(n.inputs[0],pic('metalnessMap').outputs[0]);N.put(I['Metallic'],N.math('MULTIPLY',m['metalness'],n.outputs[2]))
    I['Specular IOR Level'].default_value=.5*m.get('specularIntensity',1)
    if m.get('clearcoat',0)>0:
        I['Coat Weight'].default_value=m['clearcoat'];cr=max(m.get('clearcoatRoughness',0),.02);N.put(I['Coat Roughness'],N.math('MULTIPLY_ADD',drift,.09,cr+.03,clamp=True))
    sh=max(m.get('sheen',0)*.6,r.get('sheen',0))
    if sh and m.get('metalness',0)<.5:
        c=m.get('sheenColor') if m.get('sheen',0)>0 else None;c=c or (1,1,1);k=max(max(c),1e-3);lift=.06 if kind=='velvet' else .35;I['Sheen Weight'].default_value=sh*.5;I['Sheen Roughness'].default_value=max(.3,m.get('sheenRoughness',.5) if m.get('sheen',0)>0 else .5);I['Sheen Tint'].default_value=rgb([lift+(1-lift)*q/k for q in c])
    if r.get('clear'):I['Transmission Weight'].default_value=r['clear'];I['IOR'].default_value=1.4;N.put(I['Base Color'],N.mix(.3,col,N.mix(1,col,col,'MULTIPLY')))
    if r.get('sss'):
        w,dist,far=r['sss'];I['Subsurface Weight'].default_value=w;I['Subsurface Scale'].default_value=dist/u;I['Subsurface Radius'].default_value=far
    if glow(m) and kind not in('gummy','gelatine'):
        e=rgb(m['emissive']);e=pic('emissiveMap').outputs[0] if 'emissiveMap' in m else e;N.put(I['Emission Color'],e);I['Emission Strength'].default_value=m['emissiveIntensity']
    out=N('OutputMaterial');sur=b.outputs[0]
    if r.get('thin'):   # daylight through cloth, petals and leaves: the far side glows with a deeper, warmer version of the colour
        t=N('BsdfTranslucent');g=N('Gamma');N.put(g.inputs[0],col);g.inputs[1].default_value=.8;N.put(t.inputs['Color'],g.outputs[0]);N.put(t.inputs['Normal'],nor);x=N('MixShader');weave=N.math('MULTIPLY',N.math('MULTIPLY_ADD',drift,.5,1),r['thin']);N.put(x.inputs[0],N.math('MULTIPLY',weave,cover));N.put(x.inputs[1],sur);N.put(x.inputs[2],t.outputs[0]);sur=x.outputs[0]
    if r.get('clear'):   # lamps reach the inside, coloured on the way
        lp=N('LightPath');q=N('BsdfTransparent');N.put(q.inputs[0],N.mix(.35,col,rgb((1,1,1))));x=N('MixShader');N.put(x.inputs[0],N.math('MULTIPLY',N.math('MAXIMUM',lp.outputs['Is Shadow Ray'],lp.outputs['Is Diffuse Ray']),.6));N.put(x.inputs[1],sur);N.put(x.inputs[2],q.outputs[0]);sur=x.outputs[0]
    tr=m.get('transmission',0)
    if tr>0:
        I['Transmission Weight'].default_value=tr;D=m.get('attenuationDistance');c=m.get('attenuationColor',(1,1,1))
        import math as M
        if D and min(c)<.999:
            sg=[-M.log(max(q,.004))/D for q in c];k=max(sg)*1.001*r.get('deep',1);v=N('VolumeAbsorption');v.inputs['Color'].default_value=rgb([1-q*r.get('deep',1)/k for q in sg]);v.inputs['Density'].default_value=k;N.put(out.inputs['Volume'],v.outputs[0])
        if r.get('haze'):   # jelly is cloudy: part of the light scatters inside
            y=N('BsdfPrincipled',subsurface_method='BURLEY');N.put(y.inputs['Base Color'],rgb([max(q,.02)**.8 for q in c]));y.inputs['Subsurface Weight'].default_value=.9;y.inputs['Subsurface Scale'].default_value=.18/u;y.inputs['Subsurface Radius'].default_value=(1,1,1);N.put(y.inputs['Roughness'],ro);N.put(y.inputs['Normal'],nor);x=N('MixShader');x.inputs[0].default_value=r['haze'];N.put(x.inputs[1],sur);N.put(x.inputs[2],y.outputs[0]);sur=x.outputs[0]
        # let the lamps shine through glass, tinted by the volume, instead of leaving a black shadow
        lp=N('LightPath');q=N('BsdfTransparent');q.inputs[0].default_value=rgb([.985*z for z in m.get('color',(1,1,1))]);x=N('MixShader');N.put(x.inputs[0],N.math('MAXIMUM',lp.outputs['Is Shadow Ray'],lp.outputs['Is Diffuse Ray']));N.put(x.inputs[1],sur);N.put(x.inputs[2],q.outputs[0]);sur=x.outputs[0]
    N.put(out.inputs['Surface'],sur);return mt
