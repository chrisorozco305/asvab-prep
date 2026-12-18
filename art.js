const brandMark=`<svg viewBox="0 0 50 44" aria-hidden="true"><g stroke-width="2.5"><path fill="#ffcd43" d="M3 10q10-2 22 6 9-6 22-5v26q-11-2-22 4-9-6-22-5z"/><path fill="#fcf8ec" d="M7 4q10 0 18 8 8-8 18-8v27q-9 0-18 7-9-7-18-7z"/><path d="M25 12v26M12 12l7 3m-7 4 7 3m11-7 7-3m-7 10 7-3"/></g></svg>
 ASVAB Prep`
const underline='<svg viewBox="0 0 80 10" preserveAspectRatio="none"><path d="M1 6Q44 1 79 5M10 8Q50 4 69 7"/></svg>'
const paths={
home:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
bank:'M4 4v16M8 4v16M12 5v15M15 4l5 16',
clock:'M12 2a10 10 0 1 0 .01 0M12 6v6l4 2',
history:'M3 11a9 9 0 1 1 2 7M3 5v6h6M12 7v5l4 2',
save:'M6 3h12v18l-6-4-6 4z',
help:'M12 2a10 10 0 1 0 .01 0M9 9a3 3 0 1 1 4 3q-1 .5-1 2M12 17h.01',
arrow:'M3 12h17m-7-7 7 7-7 7',right:'M9 6l6 6-6 6',close:'M6 6l12 12M6 18L18 6',
}
function icon(k){return '<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'}
