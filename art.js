const Art=(()=>{
const canvas=document.querySelector('#scene'), ctx=canvas.getContext('2d'), backing=document.createElement('canvas'), b=backing.getContext('2d');
let mode='street',scale=1,offsetX=0,offsetY=0,W=1200,H=760,last=0;
const rnd=(n)=>{let a=Math.sin(n*127.1+311.7)*43758.5453123;return a-Math.floor(a)};
const snow=Array.from({length:125},(_,i)=>({x:rnd(i+14)*1200,y:rnd(i+781)*760,r:.7+rnd(i+902)*2.8,v:20+rnd(i+42)*45,phase:rnd(i+2)*Math.PI*2}));

function rect(x,y,w,h,c){
    b.fillStyle=c;
    b.fillRect(x,y,w,h)
}

function ellipse(x,y,rx,ry,c){
    b.fillStyle=c;
    b.beginPath();
    b.ellipse(x,y,rx,ry,0,0,Math.PI*2);
    b.fill()
}

function poly(points,c){
    b.fillStyle=c;
    b.beginPath();
    points.forEach(([x,y],i)=>i?b.lineTo(x,y):b.moveTo(x,y));
    b.closePath();
    b.fill()
}

function line(points,c,width=2){
    b.strokeStyle=c;
    b.lineWidth=width;
    b.lineJoin='round';
    b.lineCap='round';
    b.beginPath();
    points.forEach(([x,y],i)=>i?b.lineTo(x,y):b.moveTo(x,y));
    b.stroke()
}

function path(d,c,stroke=null,sw=2){
    const p=new Path2D(d);
    if(c){b.fillStyle=c;b.fill(p)}
    if(stroke){b.strokeStyle=stroke;b.lineWidth=sw;b.stroke(p)}
}

function gradient(x,y,x2,y2,stops){
    let g=b.createLinearGradient(x,y,x2,y2);
    stops.forEach(([p,c])=>g.addColorStop(p,c));
    return g
}

function glow(x,y,r,color){
    const g=b.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color);
    g.addColorStop(1,'#00000000');
    b.fillStyle=g;
    b.fillRect(x-r,y-r,r*2,r*2)
}

function tree(x,y,s,col){
    b.save();
    b.translate(x,y);
    b.scale(s,s);
    line([[0,0],[0,-155]],col,11);
    for(let i=0;i<4;i++){
        const yy=-65-i*25,ww=55-i*10;
        poly([[-ww,yy],[0,yy-90],[ww,yy]],col)
    }
    b.restore()
}

function windowPane(x,y,w,h,on=true){
    rect(x-4,y-4,w+8,h+8,'#29303a');
    rect(x,y,w,h,on?'#e2b980':'#263a4d');
    if(on)glow(x+w/2,y+h/2,w*1.4,'#e7ac6040');
    line([[x+w/2,y],[x+w/2,y+h]],'#524e53',3);
    line([[x,y+h*.49],[x+w,y+h*.49]],'#524e53',3)
}

function house(x,y,s,kind,night){
    b.save();
    b.translate(x,y);
    b.scale(s,s);
    const walls=['#566578','#425265','#4e576b','#5c6374'][kind%4];
    rect(0,0,190,130,walls);
    poly([[-13,8],[95,-69],[203,8]],'#263546');
    poly([[-14,3],[95,-78],[204,3],[194,12],[95,-57],[-4,12]],'#c2cfdf');
    rect(23,-53,16,38,'#333e4c');
    rect(20,-58,22,8,'#b5c7d7');
    rect(77,67,36,64,'#313c4d');
    windowPane(22,30,37,39,!night||kind%3===0);
    windowPane(130,30,37,39,!night||kind%4===0);
    windowPane(82,-23,26,27,!night);
    line([[1,124],[188,124]],'#bcc9d7',7);
    b.restore()
}

function lamp(x,y,s,on=true){
    b.save();
    b.translate(x,y);
    b.scale(s,s);
    line([[0,0],[0,-184],[22,-184]],'#283344',7);
    rect(12,-194,24,12,'#202a36');
    poly([[12,-182],[36,-182],[31,-163],[17,-163]],on?'#efca94':'#3f4857');
    if(on){
        glow(24,-173,125,'#ffd39258');
        glow(24,-173,39,'#fff0bd8d')
    }
    b.restore()
}

// DANI'S CHARACTER DESIGN

function dani(x,y,s,indoor=false,late=false){
    b.save();
    b.translate(x,y);
    b.scale(s,s);

    // Dark, textured natural curls
    ellipse(0,-156,75,89,'#201d2b');
    for(let i=0;i<38;i++){
        const a=i/38*Math.PI*2,rr=1+rnd(i+120)*.11;
        const xx=Math.cos(a)*65*rr,yy=-157+Math.sin(a)*76*rr;
        ellipse(xx,yy,16+rnd(i+300)*12,16+rnd(i+313)*11,i%5===0?'#3b2c37':'#211c28')
    }

    // Waist-length curls behind her shoulders
    path('M -61 -204 Q -94 -182 -91 -126 Q -114 -66 -103 -15 Q -117 46 -101 81 Q -81 98 -56 71 L -38 -123 L -39 -201 Z','#241e2a');
    path('M 61 -204 Q 94 -182 91 -126 Q 114 -66 103 -15 Q 117 46 101 81 Q 81 98 56 71 L 38 -123 L 39 -201 Z','#241e2a');

    for(const side of [-1,1]){
        for(let i=0;i<13;i++){
            const yy=-152+i*18, xx=side*(76+Math.sin(i*.7)*8+Math.min(i,6)*2);
            ellipse(xx,yy,17+rnd(i+side*48)*7,19+rnd(i+side*77)*5,i%3===0?'#342936':'#211c28');
        }
    }

    // Body and shoulders
    path('M -40 -77 Q -81 -69 -103 -36 Q -123 21 -127 111 L 130 111 Q 124 16 100 -35 Q 82 -65 40 -77 Z',indoor?'#733c49':'#30394c');
    path('M -91 -32 Q -101 5 -111 83 M 90 -32 Q 101 11 110 85',null,indoor?'#532b3b':'#242b3b',3);

    if(!indoor){
        path('M -41 -70 L -70 -30 L -36 -3 L -54 27 L 0 105 L 30 24 L 51 -9 L 71 -35 L 42 -76 Z','#3b4759');
        line([[0,-4],[0,101]],'#202b3c',3);
        ellipse(8,38,3,3,'#b19a89');
        ellipse(8,67,3,3,'#b19a89')
    }

    // Neck and face
    path('M -24 -105 L -27 -56 Q 0 -34 27 -56 L 23 -105 Z','#95654e');
    path('M -47 -181 Q -53 -129 -28 -105 Q -2 -79 25 -101 Q 50 -123 49 -176 Q 38 -217 0 -217 Q -37 -216 -47 -181Z','#b67f62');
    ellipse(-48,-151,7,13,'#a66d56');
    ellipse(49,-151,7,13,'#a66d56');

    // Facial features
    path('M 32 -201 Q 54 -175 46 -149 Q 41 -115 22 -105 Q 22 -122 31 -131 Q 44 -164 32 -201Z','#9b6958');
    ellipse(-23,-144,4,5,'#31212a');
    ellipse(22,-144,4,5,'#31212a');
    ellipse(-24,-146,1.2,1.2,'#f1d9c9');
    ellipse(21,-146,1.2,1.2,'#f1d9c9');
    path('M -36 -155 Q -23 -163 -12 -155 M 12 -155 Q 24 -163 36 -155',null,'#392b31',2.8);
    path('M -1 -141 L -5 -128 Q 1 -125 6 -129',null,'#855345',1.8);
    path(late?'M -14 -115 Q 0 -113 14 -116':'M -14 -116 Q 0 -107 14 -116',null,'#75474a',2.4);
    ellipse(-30,-133,10,5,'#bc7c71');
    ellipse(30,-133,10,5,'#bc7c71');

    // Curls framing forehead and cheeks
    for(let i=0;i<13;i++){
        const a=Math.PI+i/12*Math.PI;
        const xx=Math.cos(a)*50,yy=-181+Math.sin(a)*38;
        ellipse(xx,yy,17+rnd(i+51)*7,17+rnd(i+23)*7,i%3===0?'#382a36':'#292130')
    }

    for(let i=0;i<6;i++){
        ellipse(-50-rnd(i+39)*10,-177+i*13,14,18,i%2?'#2b2331':'#342936');
        ellipse(51+rnd(i+52)*12,-176+i*13,14,18,i%2?'#322632':'#241e2a')
    }

    // Hair highlights
    for(let i=0;i<16;i++){
        let a=i/16*6.28,xx=Math.cos(a)*66,yy=-158+Math.sin(a)*73;
        b.strokeStyle='#68505c66';
        b.lineWidth=1.6;
        b.beginPath();
        b.arc(xx,yy,9,0.5,4.3);
        b.stroke()
    }

    // Earrings
    ellipse(-45,-119,3.7,5,'#d5b68a');
    ellipse(44,-119,3.7,5,'#d5b68a');

    // Winter scarf or indoor sweater
    if(!indoor){
        path('M -43 -79 Q -2 -59 44 -82 L 49 -48 Q 4 -30 -49 -47Z','#80505b');
        path('M 13 -43 Q 28 -34 43 -43 L 62 76 L 24 85 Z','#6f414e');
        line([[-39,-64],[0,-53],[37,-63]],'#a66d77',2)
    }else{
        path('M -39 -77 Q 0 -40 39 -77',null,'#945967',5)
    }

    // Long ringlets extending to her waist
    for(const side of [-1,1]){
        const base=side===-1?0:80;

        path(side===-1?
            'M -49 -121 Q -84 -113 -77 -70 Q -92 -33 -72 -3 Q -88 31 -66 78 Q -49 86 -49 61 Q -58 41 -44 10 Q -59 -19 -48 -48 Q -55 -80 -38 -102 Z':
            'M 49 -121 Q 84 -113 77 -70 Q 92 -33 72 -3 Q 88 31 66 78 Q 49 86 49 61 Q 58 41 44 10 Q 59 -19 48 -48 Q 55 -80 38 -102 Z',
            '#28202c'
        );

        for(let i=0;i<12;i++){
            const yy=-104+i*16;
            const xx=side*(57+Math.sin(i*.85+base)*7+(i<7?i*2.2:14-(i-7)*2.5));
            const rx=14+rnd(i+base+141)*5-(i>9?3:0);
            const ry=16+rnd(i+base+51)*5-(i>9?2:0);
            ellipse(xx,yy,rx,ry,i%3===0?'#3b2c38':i%3===1?'#2c2330':'#302632');
            b.strokeStyle='#73535f70';
            b.lineWidth=1.4;
            b.beginPath();
            b.ellipse(xx-side*2,yy-1,rx*.53,ry*.64,side*.25,.25,4.7);
            b.stroke();
        }
    }

    b.restore()
}

// SNOWY STREET

function street(night=false,portrait=true){
    rect(0,0,W,H,gradient(0,0,0,H,[
        [0,night?'#101422':'#1b2d47'],
        [.56,night?'#333e51':'#6e829a'],
        [1,'#7c8c9f']
    ]));

    for(let i=0;i<26;i++){
        tree(i*54-25,409,.63+rnd(i)*.45,'#33475d');
    }

    b.save();
    b.filter='blur(2px)';
    for(let i=0;i<7;i++){
        house(i*190-38,278+(i%3)*25,.81+rnd(i+10)*.23,i,night);
    }
    b.restore();

    rect(0,399,W,361,gradient(0,390,0,760,[[0,'#9aaabd'],[1,'#8497ac']]));
    poly([[533,400],[650,400],[1120,760],[80,760]],'#586c80');
    poly([[565,400],[638,400],[930,760],[280,760]],'#64768a');

    for(let i=0;i<12;i++){
        let p=i/11,y=410+p*p*310;
        line([[600-(22+p*208),y],[600-(13+p*183),y+3]],'#bdc9d5aa',3+p*3)
    }

    poly([[0,434],[125,420],[209,437],[290,430],[382,454],[420,490],[0,547]],'#b9c7d7');
    poly([[1200,424],[1084,413],[974,442],[889,432],[815,461],[774,493],[1200,569]],'#aebed1');

    for(let i=0;i<4;i++){
        let x=85+i*300;
        lamp(x,485+(i%2)*10,.76+(i%2)*.2,!night||i%3===0)
    }

    for(let i=0;i<55;i++){
        ellipse(rnd(i+59)*1200,424+rnd(i+230)*330,2+rnd(i+20)*6,1.5,'#e1e7ed44');
    }

    if(portrait)dani(820,492,1.2,false,false);
}

// DANI'S FRONT PORCH

function porch(night){
    rect(0,0,W,H,gradient(0,0,0,H,[[0,'#18243b'],[1,'#718093']]));
    tree(90,505,2,'#2b3949');
    tree(1110,510,1.75,'#304156');
    rect(218,122,767,480,'#52596b');

    for(let i=0;i<14;i++){
        line([[218,135+i*31],[985,135+i*31]],'#424c60',2);
    }

    poly([[176,143],[600,-26],[1020,143]],'#2a3546');
    poly([[163,134],[600,-44],[1035,134],[1012,149],[600,-19],[186,150]],'#bfcddf');

    rect(495,203,212,340,'#262e3c');
    rect(507,216,187,318,'#39404a');
    rect(527,239,147,121,night?'#785c4c':'#c5a176');

    line([[600,239],[600,360]],'#3e3d44',6);
    line([[527,299],[674,299]],'#3e3d44',6);
    ellipse(664,397,6,6,'#d5ba8b');

    windowPane(290,253,137,143,!night);
    windowPane(774,253,137,143,!night);

    rect(201,530,802,33,'#393d4d');
    rect(201,530,802,8,'#c3d0da');
    rect(460,565,290,24,'#747f8d');
    rect(432,589,340,35,'#687689');
    rect(0,624,W,136,'#a9bacd');

    poly([[460,624],[741,624],[910,760],[290,760]],'#788c9d');

    if(!night){
        glow(600,260,290,'#e9b56d4d');
        glow(600,174,145,'#f1c18a60');
        rect(580,168,40,13,'#e8c59e')
    }

    dani(815,510,1.15,false,night)
}

// INDOOR BACKGROUNDS

function room(living){
    let wall=living?'#514753':'#465066';

    rect(0,0,W,H,gradient(0,0,0,H,[
        [0,wall],
        [.77,living?'#292937':'#292f40'],
        [1,'#1a202c']
    ]));

    rect(0,530,W,230,living?'#3c3037':'#323844');

    for(let i=0;i<9;i++){
        line([[i*175-150,760],[i*130+15,530]],'#21232d55',2);
    }

    rect(99,100,369,321,'#222c3a');
    rect(113,115,340,290,gradient(0,115,0,410,[[0,'#111d36'],[1,'#65788d']]));

    for(let i=0;i<4;i++){
        house(115+i*92,260+(i%2)*22,.44,i,true);
    }

    rect(113,115,340,290,'#23355533');

    for(let i=0;i<52;i++){
        ellipse(118+rnd(i+2)*330,122+rnd(i+54)*272,1+rnd(i+11),1.5,'#dce5efa0');
    }

    line([[283,115],[283,405]],'#30394c',9);
    line([[113,260],[453,260]],'#30394c',8);
    rect(88,410,390,13,'#777b88');

    path('M 70 78 L 157 78 Q 131 220 156 410 L 82 430 Z',living?'#5f4755':'#39445d');
    path('M 467 78 L 400 78 Q 431 223 405 412 L 479 430 Z',living?'#5f4755':'#39445d');
    line([[79,85],[478,85]],'#212637',6);

    if(!living){

        // YOUR BEDROOM

        rect(63,473,451,37,'#252d40');
        rect(70,511,16,145,'#1d2635');
        rect(488,511,16,145,'#1d2635');
        rect(94,455,124,15,'#8b7e85');
        rect(105,443,109,12,'#6c6d7f');
        rect(224,451,73,19,'#283748');
        rect(260,428,44,41,'#d1ccbb');
        line([[282,427],[282,469]],'#9b988f',2);

        rect(330,451,68,15,'#111726');
        rect(335,453,58,8,'#8194a9');
        glow(364,455,75,'#8dc9f13f');

        rect(691,359,350,217,'#272b3d');
        path('M 648 463 Q 645 427 692 426 L 1000 426 Q 1034 434 1034 466 L 1034 599 L 645 599Z','#4d5e78');
        path('M 654 475 Q 829 451 1030 486 L 1030 590 L 654 590Z','#6b7e98');
        line([[662,500],[1016,510]],'#879db2',3);
        path('M 696 456 Q 755 397 831 451 L 825 483 L 686 481Z','#a0a9b5');

        rect(1009,547,125,25,'#35313b');
        rect(1031,571,11,92,'#272430');
        rect(1107,571,11,92,'#272430');

        line([[1074,545],[1074,428]],'#b0a18b',5);
        poly([[1042,396],[1106,396],[1125,455],[1023,455]],'#c09d76');
        glow(1074,440,235,'#f7cf8d61');

        rect(780,123,146,98,'#272b3b');
        rect(788,131,130,82,'#7f8c9e');
        poly([[788,213],[825,155],[859,188],[882,149],[918,213]],'#515f73');

    }else{

        // DANI'S LIVING ROOM

        rect(539,112,116,104,'#28232e');
        rect(548,121,98,86,'#8b8180');
        ellipse(597,164,29,31,'#bcc2be');

        rect(800,125,90,91,'#2d2834');
        rect(807,132,76,76,'#625a62');
        ellipse(845,169,20,23,'#a49589');

        ellipse(938,179,32,32,'#302b39');
        ellipse(938,179,25,25,'#a0978d');
        line([[938,179],[938,164]],'#423a3c',2);
        line([[938,179],[948,188]],'#423a3c',2);

        path('M 431 394 Q 431 359 478 359 L 947 359 Q 989 359 989 400 L 989 607 L 425 607 Z','#554455');
        path('M 406 473 Q 406 445 442 445 L 971 445 Q 1010 446 1010 484 L 1010 597 L 406 597Z','#695363');

        line([[696,368],[696,479]],'#403542',3);
        line([[692,493],[692,584]],'#473948',3);

        path('M 419 467 Q 453 443 475 470 L 475 583 L 403 583Z','#795e6d');
        path('M 959 465 Q 996 443 1020 472 L 1020 583 L 952 583Z','#795e6d');

        rect(62,502,174,24,'#2f2c35');
        rect(79,526,13,101,'#29252e');
        rect(207,526,13,101,'#29252e');

        line([[150,500],[150,350]],'#a98f75',6);
        poly([[104,318],[196,318],[216,390],[85,390]],'#d3b18b');
        glow(149,380,310,'#f3c58e55');

        ellipse(693,666,247,59,'#28232d');
        ellipse(693,634,243,51,'#55423e');
        ellipse(693,629,237,45,'#69524a');

        ellipse(598,618,28,10,'#b4b0ae');
        ellipse(598,610,19,13,'#c7bab0');
        ellipse(598,601,18,5,'#654f4b');

        dani(744,491,1.19,true,true);
    }
}

// SCENE RENDERING

function render(){
    backing.width=W;
    backing.height=H;

    if(mode==='street'||mode==='nightstreet'){
        street(mode==='nightstreet',mode==='street');
    }else if(mode==='porch'||mode==='nightporch'){
        porch(mode==='nightporch');
    }else{
        room(mode==='living');
    }
}

function change(next){
    mode=next;
    render()
}

function resize(){
    const d=Math.min(devicePixelRatio||1,2);
    const w=canvas.clientWidth,h=canvas.clientHeight;

    canvas.width=Math.round(w*d);
    canvas.height=Math.round(h*d);

    scale=Math.max(canvas.width/W,canvas.height/H);
    offsetX=(canvas.width-W*scale)*.5;
    offsetY=(canvas.height-H*scale)*.5;

    if(w<h&&mode!=='bedroom'){
        offsetX=(canvas.width-W*scale)*.72;
    }
}

function loop(ts){
    const dt=Math.min(.045,(ts-last)/1000||0);
    last=ts;
    resizeIf();

    ctx.setTransform(1,0,0,1,0,0);
    ctx.clearRect(0,0,canvas.width,canvas.height);

    const mobile=canvas.clientWidth<canvas.clientHeight;
    const x=mobile&&mode!=='bedroom'?
        (canvas.width-W*scale)*.72:
        (canvas.width-W*scale)*.5;

    ctx.setTransform(scale,0,0,scale,x,offsetY);
    ctx.drawImage(backing,0,0);

    // Animated snowfall
    if(['street','nightstreet','porch','nightporch'].includes(mode)){
        for(const f of snow){
            f.y+=f.v*dt;
            f.x+=Math.sin(ts*.0008+f.phase)*14*dt;

            if(f.y>H+8){
                f.y=-8;
                f.x=(f.x+113)%W
            }

            if(f.x<0)f.x+=W;
            if(f.x>W)f.x-=W;

            ctx.fillStyle=f.r>2.7?'#f4f8ffb8':'#dde9f3aa';
            ctx.beginPath();
            ctx.arc(f.x,f.y,f.r,0,6.29);
            ctx.fill()
        }
    }

    requestAnimationFrame(loop)
}

function resizeIf(){
    const d=Math.min(devicePixelRatio||1,2);

    if(canvas.width!==Math.round(canvas.clientWidth*d)||
       canvas.height!==Math.round(canvas.clientHeight*d)){
        resize()
    }
}

render();
resize();
requestAnimationFrame(loop);

return {change};

})();
