function landscape(){
let seed=746
function rnd(){seed=seed*16807%2147483647;return seed/2147483647}
function forest(y,amp,f,h,color,start){
let trees='',ground=''
 for(let x=260;x<1140;x+=2+rnd()*5){
 let z=y+amp*Math.sin(x/f)+rnd()*5, height=h*(.28+rnd()*.84)
 ground+=x+','+z+' '
 trees+='<use href="#pine" transform="translate('+x+' '+(z+4)+') scale('+height/100+')" />'
}
return '<g fill="'+color+'"><polygon points="'+ground+'1140,320 '+start+',320"/>'+trees+'</g>'
}
return `<svg class="scene" aria-hidden="true" viewBox="0 0 1120 290" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="sky" x2="0" y2="1"><stop stop-color="#b8ded5"/><stop offset=".68" stop-color="#fff3cc"/></linearGradient>
<linearGradient id="fade"><stop offset=".27" stop-color="#e0f1e7"/><stop offset=".61" stop-color="#e0f1e7" stop-opacity="0"/></linearGradient>
<filter id="grain"><feTurbulence baseFrequency=".68" numOctaves="3" stitchTiles="stitch"/></filter>
<path id="pine" d="M0 -100L-7 -72 -4 -74 -11 -58 -6 -61 -15 -42 -9 -45 -18 -27 -11 -30 -22 -8 -3 -12 -2 0H2L3 -12 19 -8 11 -26 17 -23 8 -44 14 -41 6 -62 10 -60 4 -78 6 -76Z"/>
</defs>
<path fill="url(#sky)" d="M0 0h1120v290H0z"/>
<circle cx="842" cy="106" r="53" fill="#ffbb70"/>
<g fill="#fff9df" opacity=".8"><path d="M539 92l74 -6 16 -6 44 2 22 5 64 5zM731 119l31 -5 26 -1 18 3 56 3zM942 72l42 -7 34 -2 24 -7 65 2 36 14z"/></g>
<path fill="#a6c8b3" d="M332 180L499 131 542 141 620 107 698 155 754 120 789 142 842 111 898 141 1007 83 1130 117V300H332z"/>
<path fill="#78aa99" d="M395 208L547 137 584 150 640 124 677 127 740 79 769 105 784 110 827 151 869 167 954 114 988 127 1060 94 1135 135V300H395z"/>
<path fill="#f9f5d9" d="M640 124L677 127 740 79 769 105 784 110 816 141 775 118 755 114 746 100 727 116 734 96 694 130 672 133Z"/>
<path fill="#518d80" d="M740 79L769 105 784 110 827 151 869 167 835 197 783 157 764 133 777 140 750 103 750 116Z"/>
<path fill="#508b78" d="M305 208L541 157 609 174 678 149 734 164 814 200 859 169 906 158 974 118 1005 129 1093 83 1130 98V300H305z"/>
<path fill="#397564" d="M440 223L543 180 615 172 682 196 769 212 850 180 884 177 952 152 1050 155 1125 121V300H440z"/>
${forest(208,28,73,22,'#316957',360)}
${forest(234,32,97,38,'#205747',480)}
${forest(269,41,104,68,'#123f36',570)}
<g fill="#103b34"><use href="#pine" transform="translate(1086 285) scale(1.85)"/><use href="#pine" transform="translate(1035 297) scale(1.38)"/><use href="#pine" transform="translate(1109 267) scale(1.18)"/><use href="#pine" transform="translate(989 300) scale(.96)"/></g>
<g transform="translate(923 47) rotate(-16)"><path d="M-350 -1L-30 -5v2ZM-313 4L-30 1v2Z" fill="#fffde7"/><path d="M48 0Q41 -5 20 -5L12 -6 -17 -28 -25 -28 -12 -6 -31 -5 -43 -14 -48 -14 -43 -2 -47 0 -43 2 -48 14 -43 14 -31 5 -12 6 -25 28 -17 28 12 6 20 5Q41 5 48 0" fill="#16493e"/></g>
<path fill="url(#fade)" d="M0 0h1120v290H0z"/><rect width="100%" height="100%" filter="url(#grain)" opacity=".085"/></svg>`
}
const paths={
home:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
bank:'M4 4v16M8 4v16M12 5v15M15 4l5 16',
clock:'M12 2a10 10 0 1 0 .01 0M12 6v6l4 2',
history:'M3 11a9 9 0 1 1 2 7M3 5v6h6M12 7v5l4 2',
save:'M6 3h12v18l-6-4-6 4z',
help:'M12 2a10 10 0 1 0 .01 0M9 9a3 3 0 1 1 4 3q-1 .5-1 2M12 17h.01',
arrow:'M3 12h17m-7-7 7 7-7 7',right:'M9 6l6 6-6 6',close:'M6 6l12 12M6 18L18 6',
list:'M9 6h11M9 12h11M9 18h11M4 6h.2M4 12h.2M4 18h.2',
layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
GS:'M9 3h6M10 3v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8',
AR:'M6 2h12q2 0 2 2v16q0 2-2 2H6q-2 0-2-2V4q0-2 2-2M8 6h8v3H8zM8 13h.1M12 13h.1M16 13v4M8 17h.1M12 17h.1',
WK:'M2 19L8 5l6 14M4 15h8M21 12q-6-3-6 3t6 2M21 11v8',
PC:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
MK:'M3 21L21 3v18zM12 17l5-5v5zM4 3v6M1 6h6',
EI:'M14 2L4 14h7l-1 8 10-12h-7z',
AI:'M4 10l2-6h12l2 6 2 3v6H2v-6zM4 10h16M5 14h2M17 14h2M5 19v2M19 19v2',
SI:'M21 6l-5 5-3-3 5-5a6 6 0 0 0-8 7L3 17q-2 4 3 4l8-7a6 6 0 0 0 7-8Z',
MC:'M12 9a3 3 0 1 0 .01 0M10 2h4l1 3 3-1 3 4-2 3v2l2 3-3 4-3-1-1 3h-4l-1-3-3 1-3-4 2-3v-2L3 8l3-4 3 1z',
AO:'M12 2L2 7v10l10 5 10-5V7zM2 7l10 5 10-5M12 12v10M7 5l10 5'}
function icon(k){return '<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'}
