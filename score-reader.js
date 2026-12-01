/* Identify reference notes on the printed page. Coordinates always refer to this page. */
window.CompasScore = (() => {
  function findStaves(ink, width, height) {
    const rows = [];
    let band = null;
    for (let y = 0; y < height; y++) {
      let count = 0, left = width, right = 0;
      for (let x = 0; x < width; x++) {
        if (ink[y * width + x]) { count++; left = Math.min(left, x); right = x; }
      }
      if (count < width * .32) { band = null; continue; }
      if (!band) { band = { first:y, last:y, left, right, count }; rows.push(band); }
      band.last = y;
      if (count > band.count) Object.assign(band, { count, left, right });
    }
    const staves = [];
    for (let i = 0; i + 4 < rows.length; i++) {
      const lines = rows.slice(i, i + 5);
      const centers = lines.map(r => (r.first + r.last) / 2);
      const gap = (centers[4] - centers[0]) / 4;
      if (gap < 4 || gap > width / 32 || centers.some((v, k) => Math.abs(v - centers[0] - gap*k) > Math.max(1.3, gap*.18))) continue;
      const left = Math.max(...lines.map(r => r.left)), right = Math.min(...lines.map(r => r.right));
      if (right-left < width*.32) continue;
      staves.push({ top:centers[0], bottom:centers[4], gap, lines, left, right });
      i += 4;
    }
    return staves;
  }

  function pageNotes(data, width, height) {
    const ink = new Uint8Array(width * height);
    for (let i=0; i<ink.length; i++) ink[i] = data[4*i] < 140 && data[4*i+1] < 140 && data[4*i+2] < 140 ? 1 : 0;
    const staves = findStaves(ink, width, height);
    if (!staves.length) return [];
    function joined(a, b) {
      if (!b || b.top-a.bottom > 12*a.gap || Math.abs(a.gap-b.gap)>a.gap*.2) return false;
      const end = Math.min(a.right, b.right);
      // A shared vertical barline connects the two hands of a piano system.
      for (let x=Math.max(a.left,b.left); x<=end; x++) {
        let n=0, from=Math.ceil(a.bottom), to=Math.floor(b.top);
        for (let y=from; y<=to; y++) n+=ink[y*width+x];
        if (n>=.88*(to-from+1)) return true;
      }
      return false;
    }
    const groups = [];
    for (let i=0; i<staves.length; i++) {
      const upper=staves[i], lower=staves[i+1];
      groups.push(joined(upper,lower) ? [upper,staves[++i]] : [upper]);
    }
    // Remove thin horizontal rules while retaining the vertical ink of noteheads.
    const clean = ink.slice();
    for (const staff of staves) for (const line of staff.lines) {
      const above=(line.first-1)*width, below=(line.last+1)*width;
      for (let y=line.first; y<=line.last; y++) for (let x=staff.left; x<=staff.right; x++)
        clean[y*width+x] = ink[above+x] && ink[below+x] ? 1 : 0;
    }
    const stride=width+1, summed=new Uint32Array(stride*(height+1));
    for (let y=0; y<height; y++) {
      let n=0;
      for (let x=0; x<width; x++) {
        n+=clean[y*width+x];
        summed[(y+1)*stride+x+1]=summed[y*stride+x+1]+n;
      }
    }
    function density(x0,y0,x1,y1) {
      const l=Math.max(0,Math.floor(x0)), r=Math.min(width,Math.ceil(x1));
      const t=Math.max(0,Math.floor(y0)), b=Math.min(height,Math.ceil(y1));
      if (r<=l || b<=t) return 0;
      return (summed[b*stride+r]-summed[t*stride+r]-summed[b*stride+l]+summed[t*stride+l])/((r-l)*(b-t));
    }
    function heads(staff, bass) {
      const hits=[], g=staff.gap, semitones=[0,2,4,5,7,9,11];
      const minX=Math.round(staff.left+g*2.7), maxX=Math.round(staff.right-g*.55);
      // Hollow noteheads have an inclined ink ring around a light centre.
      const ring=Array.from({length:16},(_,i)=>{
        const angle=i*Math.PI/8, dx=.57*g*Math.cos(angle), dy=.32*g*Math.sin(angle);
        return [dx*.90+dy*.43,-dx*.43+dy*.90];
      });
      for (let step=-6; step<=15; step++) {
        const y=staff.bottom-step*g/2;
        for (let x=minX; x<maxX; x+=Math.max(1,Math.floor(g/5))) {
          const core=density(x-.45*g,y-.30*g,x+.45*g,y+.30*g);
          if (core < .12) continue;
          const upper=density(x-.35*g,y-.83*g,x+.35*g,y-.50*g);
          const lower=density(x-.35*g,y+.50*g,x+.35*g,y+.83*g);
          const left=density(x-1.0*g,y-.27*g,x-.65*g,y+.27*g);
          const right=density(x+.65*g,y-.27*g,x+1.0*g,y+.27*g);
          // Open and filled noteheads must extend to both sides of their centre.
          const flanks=Math.min(density(x-.54*g,y-.25*g,x-.27*g,y+.25*g),density(x+.27*g,y-.25*g,x+.54*g,y+.25*g));
          let score=flanks>=.32 ? core*.68+flanks*.32-(upper+lower)*.32-(left+right)*.20 : 0;
          if(score<.45){
            if(core>.74 || upper+lower+left+right>.85 || density(x-.20*g,y-.10*g,x+.20*g,y+.10*g)>.48)continue;
            const radius=Math.max(1,.10*g);
            let coverage=0;
            for(const [dx,dy] of ring) {
              if(density(x+dx-radius,y+dy-radius,x+dx+radius,y+dy+radius)>.15)coverage++;
            }
            if(coverage<14)continue;
            score=.46+(coverage-14)*.05-(upper+lower+left+right)*.05;
          }
          const diatonic=(bass ? 18 : 30)+step; // G2 / E4 at the bottom line
          hits.push({x,y,score,midi:12+12*Math.floor(diatonic/7)+semitones[(diatonic%7+7)%7]});
        }
      }
      const kept=[];
      for (const h of hits.sort((a,b)=>b.score-a.score)) {
        if (!kept.some(k=>Math.abs(k.x-h.x)<g*.90 && Math.abs(k.y-h.y)<g*.80)) kept.push(h);
      }
      return kept;
    }
    const events=[];
    for (const group of groups) {
      const hits=group.flatMap((s,i)=>heads(s,i===1)).sort((a,b)=>a.x-b.x);
      let slot=null;
      for (const h of hits) {
        if (!slot || h.x-slot.x>.9*group[0].gap) { slot={x:h.x,pitches:[]}; events.push(slot); }
        if (!slot.pitches.includes(h.midi)) slot.pitches.push(h.midi);
      }
    }
    return events.length>=3 ? events : [];
  }

  async function readPage(pdfPage) {
    const base=pdfPage.getViewport({scale:1});
    const viewport=pdfPage.getViewport({scale:Math.min(1440/base.width,2100/base.height)});
    const canvas=document.createElement('canvas');
    canvas.width=Math.ceil(viewport.width); canvas.height=Math.ceil(viewport.height);
    const ctx=canvas.getContext('2d',{alpha:false,willReadFrequently:true});
    try {
      await pdfPage.render({canvasContext:ctx,viewport}).promise;
      const img=ctx.getImageData(0,0,canvas.width,canvas.height);
      return pageNotes(img.data,img.width,img.height);
    } finally { canvas.width=canvas.height=0; }
  }

  // Local spectral peaks approximate the pitches played together at the piano.
  function heardPitches(spectrum, rate, size) {
    const peaks=[];
    let max=-Infinity;
    for (let i=Math.max(2,Math.floor(55*size/rate)); i<Math.min(spectrum.length-1,2400*size/rate); i++) {
      const b=spectrum[i], a=spectrum[i-1], c=spectrum[i+1];
      if (b< -68 || b<=a || b<c || !Number.isFinite(a+c)) continue;
      const d=(a-c)/(2*(a-2*b+c));
      const freq=(i+Math.max(-.5,Math.min(.5,d)))*rate/size;
      peaks.push({midi:Math.round(69+12*Math.log2(freq/440)),db:b}); max=Math.max(max,b);
    }
    return peaks.filter(p=>p.db>=max-17).sort((a,b)=>b.db-a.db).slice(0,6).map(p=>p.midi);
  }

  function nextNote(events,pos,pitches,optical) {
    const black=[1,3,6,8,10];
    function matches(event, altered) {
      return event.pitches.some(n=>pitches.some(p=>n===p || (altered && optical && black.includes(p%12) && Math.abs(n-p)===1)));
    }
    if (pos>=events.length) return pos;
    if (matches(events[pos],false) || matches(events[pos],true)) return pos+1;
    // Allow a missed note or a spurious printed symbol; demand an exact pitch on a skip.
    for (let i=pos+1; i<Math.min(events.length,pos+3); i++) if (matches(events[i],false)) return i+1;
    return pos;
  }
  return {pageNotes,readPage,heardPitches,nextNote};
})();
