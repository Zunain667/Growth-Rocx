(function(){
var R=document.getElementById('gp');if(!R)return;var q=function(s){return R.querySelector(s)};
function r(c,x,y,w,h,o){return '<rect class="'+c+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(o||0)+'"/>'}
function o(c,x,y,z){return '<circle class="'+c+'" cx="'+x+'" cy="'+y+'" r="'+z+'"/>'}
function p(c,d){return '<path class="'+c+'" d="'+d+'"/>'}
var N={
Interior:{n:'Aura Interiors',f:'"Playfair Display",serif',h:'Rooms that feel like you',d:'Homes and offices, designed to the last detail.',c:'Book a consultation',
 s:['Living rooms','Modular kitchens','Office spaces'],g:['Living','Kitchen','Bedroom','Study'],
 C:[['#faf6f0','#2b211c','#a8572f','#eee3d6','#fff'],['#f2f5f1','#1f2a22','#4f7a5c','#dfe8de','#fff'],['#16151a','#f4efe6','#d4a95c','#26242c','#111']],
 art:r('s',0,0,264,170)+r('k',0,130,264,40)+r('w',22,20,66,70,33)+r('a',52,20,5,70)+r('i',170,28,54,40,3)+r('a',176,34,42,28)+r('a',56,88,150,38,14)+r('a',44,108,174,34,12)+r('k',56,108,150,6)+r('w',70,94,38,24,8)+r('i',56,142,6,12)+r('i',200,142,6,12)+r('i',236,70,3,76)+p('a','M222 72l8-22h16l8 22z')+o('i',24,118,14)+o('i',34,104,10)+r('a',18,128,22,24,4)},
Gym:{n:'Iron House Gym',f:'Anton,Impact,sans-serif',h:'STRONGER STARTS TODAY',d:'Strength, cardio and coaching under one roof.',c:'Start a trial',
 s:['Strength training','Personal coaching','Cardio zone'],g:['Weights','Cardio','Classes','Coaching'],
 C:[['#0c0c0e','#ffffff','#d4ff3f','#1c1c21','#111'],['#110b0b','#ffffff','#ef3b2d','#241718','#fff'],['#f4f4f5','#111113','#ff6a13','#e4e4e7','#111']],
 art:r('s',0,0,264,170)+p('a','M0 170L90 0h40L40 170zM150 170L240 0h14l-90 170z')+r('k',0,0,264,170)+r('i',20,82,224,8,4)+r('a',42,48,16,76,5)+r('a',62,58,12,56,4)+r('a',206,48,16,76,5)+r('a',190,58,12,56,4)+r('k',0,142,264,28)},
School:{n:'Bright Path School',f:'Nunito,sans-serif',h:'Where curious minds grow',d:'A safe, happy campus for every child.',c:'Enquire about admission',
 s:['Primary classes','Science and computer labs','Sports and arts'],g:['Campus','Classrooms','Labs','Playground'],
 C:[['#ffffff','#14264a','#1d5fd1','#e6efff','#fff'],['#fffaf0','#3a2a10','#f2a900','#fdebc0','#111'],['#f5fbf8','#0f3b2e','#0f8a5f','#d8f0e5','#fff']],
 art:r('s',0,0,264,170)+o('a',228,32,16)+r('w',52,66,160,82)+p('a','M40 68L132 22l92 46z')+o('w',132,50,10)+r('i',131,43,2,8)+r('a',116,108,32,40,16)+[66,92,156,182].map(function(x){return r('a',x,80,18,18,2)+r('a',x,112,18,18,2)}).join('')+r('k',0,148,264,22)+o('a',26,122,18)+r('i',24,136,4,16)+o('a',240,124,16)+r('i',238,136,4,16)},
Architect:{n:'Arc Studio',f:'"Space Grotesk",sans-serif',h:'Buildings with a clear idea',d:'Design, drawings and site supervision.',c:'Discuss your plot',
 s:['Home design','Commercial buildings','3D views and plans'],g:['Villas','Offices','Facades','Plans'],
 C:[['#f4f3ef','#17181a','#17181a','#e2e0d8','#fff'],['#0f1b26','#eef4f8','#6fc3df','#1b2c3b','#0f1b26'],['#fbf7f4','#2a1d17','#b4532a','#eee0d6','#fff']],
 art:r('s',0,0,264,170)+o('w',214,34,14)+r('w',54,82,156,62)+r('i',30,62,150,26)+r('a',44,88,62,56)+r('k',114,94,88,44)+r('w',142,94,3,44)+r('w',172,94,3,44)+r('a',146,36,82,28)+r('w',156,44,62,12)+r('i',0,144,264,5)+r('a',60,154,150,10,4)},
Furniture:{n:'Royal Furniture',f:'Fraunces,serif',h:'Comfort, made to last',d:'Sofas, beds and dining sets for your home.',c:'Visit the showroom',
 s:['Sofas and chairs','Beds and wardrobes','Dining sets'],g:['Sofas','Beds','Dining','Decor'],
 C:[['#f7efe2','#35220f','#8a4f1d','#e9d9bf','#fff'],['#f3f4f8','#1b1f3b','#35408f','#dde0ee','#fff'],['#1d120f','#f8ece4','#e08a5b','#32211c','#1d120f']],
 art:r('s',0,0,264,170)+r('k',0,128,264,42)+r('i',131,0,2,30)+p('a','M108 52q24-44 48 0z')+r('a',72,62,92,66,26)+r('a',58,96,30,44,14)+r('a',148,96,30,44,14)+r('a',76,112,84,28,6)+r('k',76,112,84,5)+r('i',68,140,6,14)+r('i',162,140,6,14)+r('i',196,112,50,6,3)+r('i',218,118,6,36)+p('w','M214 112q-12-24 6-30v-10h6v10q18 6 6 30z')}
};
var I={"Living rooms": "Layout, lighting, seating and storage.", "Modular kitchens": "Smart cabinets and easy-clean finishes.", "Office spaces": "Calm, practical places to work.", "Strength training": "Free weights and guided programmes.", "Personal coaching": "A plan built around your goal.", "Cardio zone": "Treadmills, bikes and group sessions.", "Primary classes": "Small steps, strong basics.", "Science and computer labs": "Learning by doing.", "Sports and arts": "Time to play, create and perform.", "Home design": "Plans that suit your plot and family.", "Commercial buildings": "Shops, offices and showrooms.", "3D views and plans": "See it before you build it.", "Sofas and chairs": "Choose your fabric and size.", "Beds and wardrobes": "Sturdy designs with more storage.", "Dining sets": "Tables for four, six or more."};
var k='Interior',c=0,body=q('.body'),nm=q('.nm');
function svg(a,v){return '<svg viewBox="'+v+'" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+a+'</svg>'}
function btns(sel,list,on,fn){var w=q(sel);w.innerHTML='';list.forEach(function(it,i){var b=document.createElement('button');b.type='button';on(b,it,i);b.onclick=function(){fn(it,i)};w.appendChild(b)})}
function name(){var v=nm.value.trim()||N[k].n;R.querySelectorAll('.n').forEach(function(e){e.textContent=v});q('.lg').textContent=v.charAt(0).toUpperCase();
 q('.url').textContent='🔒 '+(v.toLowerCase().replace(/[^a-z0-9]/g,'')||'yourbusiness')+'.in';
 q('.gp-go').href='https://wa.me/917975379678?text='+encodeURIComponent('Hi, I tried the website preview. Business: '+v+' ('+k+'). I want a website like this.')}
function paint(){var t=N[k],P=t.C[c],s=q('.sc');['bg','ink','a','soft','on'].forEach(function(v,i){s.style.setProperty('--'+v,P[i])});s.style.setProperty('--ff',t.f);
 btns('.cs',t.C,function(b,x,i){b.className='gp-c';b.style.background='linear-gradient(135deg,'+x[0]+' 50%,'+x[2]+' 50%)';b.setAttribute('aria-label','Theme '+(i+1));b.setAttribute('aria-pressed',i===c)},function(x,i){c=i;paint()})}
function show(){var t=N[k];
 body.innerHTML='<div class="art">'+svg(t.art,'0 0 264 170')+'</div><div class="pad"><div class="h1">'+t.h+'</div><div>'+t.d+'</div><button type="button" class="btn2" data-go="ct">'+t.c+'</button></div>'+
 '<div class="pad" data-s="sv"><div class="h2">What we offer</div>'+t.s.map(function(x,i){return '<details class="sv"'+(i?'':' open')+'><summary>'+x+'</summary><div>'+I[x]+'</div></details>'}).join('')+'</div>'+
 '<div class="pad" data-s="gl"><div class="h2">Gallery</div><div class="gal">'+t.g.map(function(x,i){return '<figure>'+svg(t.art,['20 40 130 100','110 20 130 100','40 60 160 110','130 60 130 100'][i])+'<figcaption>'+x+'</figcaption></figure>'}).join('')+'</div></div>'+
 '<div class="pad" data-s="ct"><div class="h2">Get in touch</div><input class="en" aria-label="Your name" placeholder="Your name"><input class="ep" aria-label="Phone number" inputmode="tel" placeholder="Phone number"><button type="button" class="btn2 send">Send enquiry</button><p style="margin-top:8px;font-size:11px">Goes to Growth Rocx so we can contact you.</p></div>'+
 '<div class="pad" style="background:var(--soft);text-align:center">© 2027 <span class="n"></span></div>';
 body.scrollTop=0;c=0;paint();name();
 btns('.ns',Object.keys(N),function(b,x){b.className='gp-n';b.textContent=x;b.setAttribute('aria-pressed',x===k)},function(x){k=x;show()})}
R.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
 if(b.classList.contains('mb'))return q('.mn').classList.toggle('on');
 if(b.classList.contains('send'))send(b);
 var g=b.dataset.go;if(g){q('.mn').classList.remove('on');var el=g==='top'?null:body.querySelector('[data-s="'+g+'"]');body.scrollTo({top:el?el.offsetTop:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}});
function send(b){var n=q('.en').value.trim(),ph=q('.ep').value.trim();
 if(!n||ph.replace(/[^0-9]/g,'').length<10){b.textContent='Add your name and 10-digit number';return}
 b.disabled=true;b.textContent='Sending...';
 fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({'form-name':'preview-enquiry',name:n,phone:ph,business:nm.value.trim()||'Not given','business-type':k}).toString()})
 .then(function(r){if(!r.ok)throw 0;b.textContent='Sent. We will contact you.'})
 .catch(function(){b.disabled=false;b.textContent='Not sent. Try again'})}
nm.oninput=name;show();
})();

/**
 * GROWTH ROCX — Realistic 3D Spatial Scene & Physics Engine
 * High-performance 60 FPS real-time 3D renderer featuring multi-faceted crystal geometry,
 * dynamic normal-vector lighting, 350+ interactive depth particles, undulating cyber grid,
 * and cinematic camera interpolation.
 */

(function () {
  'use strict';

  class SpatialSceneEngine {
    constructor() {
      this.canvas = document.getElementById('webgl-canvas');
      if (!this.canvas) return;

      this.ctx = this.canvas.getContext('2d', { alpha: true });
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth <= 768 ? 1.5 : 2);

      this.mouse = { x: 0, y: 0, targetX: 0, targetY: 0, isHovering: false };
      this.scroll = { current: 0, target: 0, progress: 0, velocity: 0 };
      
      this.isMobile = window.innerWidth <= 768;
      this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      this.particles = [];
      this.crystals = [];
      this.rings = [];
      this.gridNodes = [];

      this.camera = {
        x: 0,
        y: 0,
        z: 850,
        rotX: 0,
        rotY: 0,
        targetRotX: 0,
        targetRotY: 0,
        fov: 750
      };

      // Primary directional light source for 3D faces
      this.lightSource = { x: 0.6, y: -0.7, z: 0.8 };
      this.normalizeVector(this.lightSource);

      this.time = 0;
      this.init();
    }

    init() {
      this.resize();
      let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => this.resize(), 150); }, { passive: true });
      document.addEventListener('visibilitychange', () => { if (!document.hidden && !this._raf && !this.reducedMotion) { this._last = 0; this.animate(); } });
      window.addEventListener('mousemove', (e) => this.onMouseMove(e), { passive: true });
      window.addEventListener('scroll', () => this.onScroll(), { passive: true });

      this.buildParticles();
      this.buildCrystals();
      this.buildSpatialRings();
      this.buildCyberGrid();

      this.animate();
    }

    normalizeVector(v) {
      const len = Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z) || 1;
      v.x /= len;
      v.y /= len;
      v.z /= len;
      return v;
    }

    resize() {
      const w = window.innerWidth, h = window.innerHeight;
      // mobile URL-bar show/hide only changes height: ignore it, it caused canvas flicker on scroll
      if (this._w === w && this.canvas.width && Math.abs(h - this._h) < 140) return;
      this._w = w; this._h = h;
      this.width = w;
      this.height = h;
      const wasMobile = this.isMobile;
      this.isMobile = w <= 768;
      this.canvas.width = Math.floor(w * this.dpr);
      this.canvas.height = Math.floor(h * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      if (this.particles.length && wasMobile !== this.isMobile) this.buildParticles();
      if (this.reducedMotion && this._last && !this._raf) this.render();
    }

    onMouseMove(e) {
      this.mouse.targetX = (e.clientX / this.width) * 2 - 1;
      this.mouse.targetY = -(e.clientY / this.height) * 2 + 1;
      this.mouse.isHovering = true;
    }

    onScroll() {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      this.scroll.target = scrollY;
      this.scroll.progress = Math.min(1, Math.max(0, scrollY / maxScroll));
    }

    buildParticles() {
      const count = this.isMobile ? 140 : 380;
      this.particles = [];

      for (let i = 0; i < count; i++) {
        this.particles.push({
          x: (Math.random() - 0.5) * 2800,
          y: (Math.random() - 0.5) * 2800,
          z: (Math.random() - 0.5) * 2800,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          vz: Math.random() * 0.6 + 0.2,
          size: Math.random() * 2.2 + 0.8,
          colorType: Math.random() > 0.65 ? 'blue' : (Math.random() > 0.85 ? 'orange' : (Math.random() > 0.95 ? 'red' : 'white')),
          alpha: Math.random() * 0.75 + 0.2,
          pulseSpeed: Math.random() * 0.03 + 0.01,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    buildCrystals() {
      // 1. Large Electric Blue Icosahedron Crystal
      this.crystals.push({
        x: 480,
        y: -120,
        z: -50,
        baseY: -120,
        scale: 95,
        rotX: 0.3,
        rotY: 0.6,
        rotZ: 0.1,
        speedX: 0.004,
        speedY: 0.007,
        speedZ: 0.002,
        vertices: this.getIcosahedronVertices(),
        faces: this.getIcosahedronFaces(),
        colorRGB: [37, 99, 255],
        wireGlow: 'rgba(37, 99, 255, 0.5)'
      });

      // 2. Warm Orange Octahedron Gem
      this.crystals.push({
        x: -520,
        y: 260,
        z: -200,
        baseY: 260,
        scale: 115,
        rotX: -0.2,
        rotY: -0.4,
        rotZ: 0.3,
        speedX: 0.005,
        speedY: -0.006,
        speedZ: -0.003,
        vertices: this.getOctahedronVertices(),
        faces: this.getOctahedronFaces(),
        colorRGB: [255, 106, 33],
        wireGlow: 'rgba(255, 106, 33, 0.45)'
      });

      // 3. Deep Crimson Floating Shard
      this.crystals.push({
        x: 380,
        y: 450,
        z: -350,
        baseY: 450,
        scale: 80,
        rotX: 0.4,
        rotY: 0.3,
        rotZ: -0.2,
        speedX: -0.005,
        speedY: 0.006,
        speedZ: 0.002,
        vertices: this.getIcosahedronVertices(),
        faces: this.getIcosahedronFaces(),
        colorRGB: [255, 42, 42],
        wireGlow: 'rgba(255, 42, 42, 0.4)'
      });
    }

    getIcosahedronVertices() {
      const phi = (1.0 + Math.sqrt(5.0)) / 2.0;
      const raw = [
        [-1,  phi,  0], [ 1,  phi,  0], [-1, -phi,  0], [ 1, -phi,  0],
        [ 0, -1,  phi], [ 0,  1,  phi], [ 0, -1, -phi], [ 0,  1, -phi],
        [ phi,  0, -1], [ phi,  0,  1], [-phi,  0, -1], [-phi,  0,  1]
      ];
      return raw.map(v => {
        const len = Math.sqrt(v[0]*v[0] + v[1]*v[1] + v[2]*v[2]);
        return [v[0]/len, v[0]/len, v[0]/len];
      });
    }

    getIcosahedronFaces() {
      return [
        [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
        [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
        [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
        [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]
      ];
    }

    getOctahedronVertices() {
      return [
        [ 1,  0,  0], [-1,  0,  0],
        [ 0,  1,  0], [ 0, -1,  0],
        [ 0,  0,  1], [ 0,  0, -1]
      ];
    }

    getOctahedronFaces() {
      return [
        [0, 2, 4], [0, 4, 3], [0, 3, 5], [0, 5, 2],
        [1, 2, 5], [1, 5, 3], [1, 3, 4], [1, 4, 2]
      ];
    }

    buildSpatialRings() {
      this.rings = [
        { radius: 420, rotX: 1.15, rotY: 0.35, rotZ: 0, speed: 0.0025, color: 'rgba(37, 99, 255, 0.16)' },
        { radius: 560, rotX: 0.85, rotY: -0.45, rotZ: 0.3, speed: -0.002, color: 'rgba(255, 106, 33, 0.12)' },
        { radius: 680, rotX: 1.4, rotY: 0.1, rotZ: -0.5, speed: 0.0015, color: 'rgba(255, 42, 42, 0.1)' }
      ];
    }

    buildCyberGrid() {
      const rows = 12;
      const cols = 16;
      const spacing = 160;
      this.gridNodes = [];

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          this.gridNodes.push({
            x: (c - cols / 2) * spacing,
            y: 650,
            z: (r - rows / 2) * spacing,
            origY: 650,
            r, c
          });
        }
      }
    }

    // 3D Perspective Projection
    project(x, y, z) {
      const camZ = this.camera.z;
      const fov = this.camera.fov;
      const relZ = z + camZ;

      if (relZ <= 20) return null;

      const scale = fov / relZ;
      const projX = (x + this.camera.x) * scale + this.width / 2;
      const projY = (y + this.camera.y) * scale + this.height / 2;

      return { x: projX, y: projY, scale, z: relZ };
    }

    // 3D Rotation with Euler Angles
    rotate3D(x, y, z, rx, ry, rz) {
      // Rotate X
      const cx = Math.cos(rx), sx = Math.sin(rx);
      const y1 = y * cx - z * sx;
      const z1 = y * sx + z * cx;

      // Rotate Y
      const cy = Math.cos(ry), sy = Math.sin(ry);
      const x2 = x * cy + z1 * sy;
      const z2 = -x * sy + z1 * cy;

      // Rotate Z
      const cz = Math.cos(rz), sz = Math.sin(rz);
      const x3 = x2 * cz - y1 * sz;
      const y3 = x2 * sz + y1 * cz;

      return [x3, y3, z2];
    }

    animate() {
      this._raf = null;
      if (document.hidden) return;
      const now = performance.now();
      if (this._last && now - this._last < 12) { this._raf = requestAnimationFrame(() => this.animate()); return; }
      const dt = this._last ? Math.min(0.05, (now - this._last) / 1000) : 0.016;
      this._last = now;
      this.time += dt;

      // Smooth mouse interpolation
      this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.06;
      this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.06;

      // Smooth scroll interpolation
      const prevScroll = this.scroll.current;
      this.scroll.current += (this.scroll.target - this.scroll.current) * 0.08;
      this.scroll.velocity = Math.abs(this.scroll.current - prevScroll);

      // 3D Camera Orchestration
      const scrollFactor = this.scroll.progress;
      this.camera.targetRotY = this.mouse.x * 0.18 + Math.sin(scrollFactor * Math.PI * 2) * 0.14;
      this.camera.targetRotX = -this.mouse.y * 0.12 + (scrollFactor - 0.5) * 0.28;

      this.camera.rotX += (this.camera.targetRotX - this.camera.rotX) * 0.06;
      this.camera.rotY += (this.camera.targetRotY - this.camera.rotY) * 0.06;
      this.camera.z = 750 + Math.sin(scrollFactor * Math.PI) * 220 - Math.min(60, this.scroll.velocity * 4);

      this.render();

      if (!this.reducedMotion) this._raf = requestAnimationFrame(() => this.animate());
    }

    render() {
      this.ctx.clearRect(0, 0, this.width, this.height);

      this.renderVolumetricAtmosphere();
      this.renderCyberGrid();
      this.renderSpatialRings();
      this.renderCrystals();
      this.renderParticleGalaxy();
    }

    renderVolumetricAtmosphere() {
      // Dynamic Electric Blue top light
      const blueX = this.width * 0.72 + Math.sin(this.time * 0.6) * 60;
      const gradBlue = this.ctx.createRadialGradient(blueX, -40, 0, blueX, 180, 500);
      gradBlue.addColorStop(0, 'rgba(37, 99, 255, 0.14)');
      gradBlue.addColorStop(0.5, 'rgba(37, 99, 255, 0.04)');
      gradBlue.addColorStop(1, 'rgba(37, 99, 255, 0)');
      this.ctx.fillStyle = gradBlue;
      this.ctx.fillRect(0, 0, this.width, this.height * 0.6);

      // Dynamic Sunset Orange / Crimson bottom light
      const orangeX = this.width * 0.28 + Math.cos(this.time * 0.5) * 60;
      const gradOrange = this.ctx.createRadialGradient(orangeX, this.height + 40, 0, orangeX, this.height - 180, 480);
      gradOrange.addColorStop(0, 'rgba(255, 106, 33, 0.11)');
      gradOrange.addColorStop(0.5, 'rgba(255, 42, 42, 0.03)');
      gradOrange.addColorStop(1, 'rgba(255, 106, 33, 0)');
      this.ctx.fillStyle = gradOrange;
      this.ctx.fillRect(0, this.height * 0.4, this.width, this.height * 0.6);
    }

    renderCyberGrid() {
      const cols = 16;
      const rows = 12;

      // Update undulating waves
      this.gridNodes.forEach(node => {
        const dist = Math.sqrt(node.x * node.x + node.z * node.z);
        const wave = Math.sin(dist * 0.005 - this.time * 2 + this.scroll.progress * 6) * 24;
        node.y = node.origY + wave;
      });

      // Project all nodes
      const projected = this.gridNodes.map(node => {
        const camRot = this.rotate3D(node.x, node.y, node.z, this.camera.rotX, this.camera.rotY, 0);
        return this.project(camRot[0], camRot[1], camRot[2]);
      });

      this.ctx.strokeStyle = 'rgba(37, 99, 255, 0.07)';
      this.ctx.lineWidth = 1;

      // Draw rows
      for (let r = 0; r < rows; r++) {
        this.ctx.beginPath();
        let started = false;
        for (let c = 0; c < cols; c++) {
          const p = projected[r * cols + c];
          if (p) {
            if (!started) { this.ctx.moveTo(p.x, p.y); started = true; }
            else { this.ctx.lineTo(p.x, p.y); }
          }
        }
        if (started) this.ctx.stroke();
      }

      // Draw cols
      for (let c = 0; c < cols; c++) {
        this.ctx.beginPath();
        let started = false;
        for (let r = 0; r < rows; r++) {
          const p = projected[r * cols + c];
          if (p) {
            if (!started) { this.ctx.moveTo(p.x, p.y); started = true; }
            else { this.ctx.lineTo(p.x, p.y); }
          }
        }
        if (started) this.ctx.stroke();
      }
    }

    renderParticleGalaxy() {
      const pLen = this.particles.length;

      for (let i = 0; i < pLen; i++) {
        const p = this.particles[i];

        if (!this.reducedMotion) {
          p.z -= p.vz * 2.2 + this.scroll.velocity * 0.35;
          p.y += Math.sin(this.time + p.phase) * 0.25;
          p.x += Math.cos(this.time + p.phase) * 0.25;

          // Interactive Cursor Gravitational Vortex
          if (this.mouse.isHovering) {
            const mx = this.mouse.x * 700;
            const my = -this.mouse.y * 500;
            const dx = p.x - mx;
            const dy = p.y - my;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 320 && dist > 10) {
              p.x -= (dx / dist) * 1.8;
              p.y -= (dy / dist) * 1.8;
            }
          }

          if (p.z < -1200) p.z = 1400;
          if (p.z > 1400) p.z = -1200;
        }

        const rotated = this.rotate3D(p.x, p.y, p.z, this.camera.rotX, this.camera.rotY, 0);
        const proj = this.project(rotated[0], rotated[1], rotated[2]);

        if (proj) {
          const pulse = Math.sin(this.time * 3 + p.phase) * 0.2 + 0.8;
          const alpha = p.alpha * Math.min(1, proj.scale * 1.4) * pulse;
          const size = Math.max(0.6, p.size * proj.scale * 1.6);

          this.ctx.beginPath();
          this.ctx.arc(proj.x, proj.y, size, 0, Math.PI * 2);

          if (p.colorType === 'blue') {
            this.ctx.fillStyle = `rgba(37, 99, 255, ${alpha * 0.95})`;
          } else if (p.colorType === 'orange') {
            this.ctx.fillStyle = `rgba(255, 106, 33, ${alpha * 0.9})`;
          } else if (p.colorType === 'red') {
            this.ctx.fillStyle = `rgba(255, 42, 42, ${alpha * 0.9})`;
          } else {
            this.ctx.fillStyle = `rgba(245, 245, 240, ${alpha * 0.65})`;
          }

          this.ctx.fill();
        }
      }
    }

    renderCrystals() {
      this.crystals.forEach((crystal, idx) => {
        if (!this.reducedMotion) {
          crystal.rotX += crystal.speedX;
          crystal.rotY += crystal.speedY;
          crystal.rotZ += crystal.speedZ;
        }

        // Scroll spatial parallax offset
        const scrollOffset = (this.scroll.progress - 0.5) * 450 * (idx % 2 === 0 ? 1 : -1);
        const curY = crystal.baseY + scrollOffset;

        // Transform all vertices
        const transformedVertices = crystal.vertices.map(v => {
          // Local rotation
          const lRot = this.rotate3D(
            v[0] * crystal.scale,
            v[1] * crystal.scale,
            v[2] * crystal.scale,
            crystal.rotX,
            crystal.rotY,
            crystal.rotZ
          );

          // World space position
          const gx = lRot[0] + crystal.x;
          const gy = lRot[1] + curY;
          const gz = lRot[2] + crystal.z;

          // Camera space rotation
          const camRot = this.rotate3D(gx, gy, gz, this.camera.rotX, this.camera.rotY, 0);

          return {
            world: [camRot[0], camRot[1], camRot[2]],
            proj: this.project(camRot[0], camRot[1], camRot[2])
          };
        });

        // Render each face with normal-vector directional lighting
        crystal.faces.forEach(face => {
          const v0 = transformedVertices[face[0]];
          const v1 = transformedVertices[face[1]];
          const v2 = transformedVertices[face[2]];

          if (!v0.proj || !v1.proj || !v2.proj) return;

          // 2D Screen-space cross product for backface culling
          const dx1 = v1.proj.x - v0.proj.x;
          const dy1 = v1.proj.y - v0.proj.y;
          const dx2 = v2.proj.x - v0.proj.x;
          const dy2 = v2.proj.y - v0.proj.y;
          const cross2D = dx1 * dy2 - dy1 * dx2;

          if (cross2D > 0) {
            // Compute 3D Face Normal Vector
            const ax = v1.world[0] - v0.world[0];
            const ay = v1.world[1] - v0.world[1];
            const az = v1.world[2] - v0.world[2];

            const bx = v2.world[0] - v0.world[0];
            const by = v2.world[1] - v0.world[1];
            const bz = v2.world[2] - v0.world[2];

            let nx = ay * bz - az * by;
            let ny = az * bx - ax * bz;
            let nz = ax * by - ay * bx;
            const nLen = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
            nx /= nLen;
            ny /= nLen;
            nz /= nLen;

            // Dot product with directional light
            const dot = Math.max(0.1, nx * this.lightSource.x + ny * this.lightSource.y + nz * this.lightSource.z);
            const r = crystal.colorRGB[0];
            const g = crystal.colorRGB[1];
            const b = crystal.colorRGB[2];

            this.ctx.beginPath();
            this.ctx.moveTo(v0.proj.x, v0.proj.y);
            this.ctx.lineTo(v1.proj.x, v1.proj.y);
            this.ctx.lineTo(v2.proj.x, v2.proj.y);
            this.ctx.closePath();

            // Realistic glassmorphic translucent fill with specular highlight
            const fillAlpha = (0.04 + dot * 0.12).toFixed(3);
            this.ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${fillAlpha})`;
            this.ctx.fill();

            // Specular wireframe edge
            const edgeAlpha = (0.2 + dot * 0.5).toFixed(2);
            this.ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${edgeAlpha})`;
            this.ctx.lineWidth = Math.max(0.8, 1.3 * v0.proj.scale);
            this.ctx.stroke();
          }
        });
      });
    }

    renderSpatialRings() {
      this.rings.forEach(ring => {
        if (!this.reducedMotion) {
          ring.rotZ += ring.speed;
        }

        const segments = 48;
        const pts = [];

        for (let i = 0; i <= segments; i++) {
          const theta = (i / segments) * Math.PI * 2;
          const rx = Math.cos(theta) * ring.radius;
          const ry = Math.sin(theta) * ring.radius;

          const lRot = this.rotate3D(rx, ry, 0, ring.rotX, ring.rotY, ring.rotZ);
          const camRot = this.rotate3D(lRot[0], lRot[1], lRot[2] - 300, this.camera.rotX, this.camera.rotY, 0);
          const proj = this.project(camRot[0], camRot[1], camRot[2]);
          if (proj) pts.push(proj);
        }

        if (pts.length > 2) {
          this.ctx.beginPath();
          this.ctx.moveTo(pts[0].x, pts[0].y);
          for (let j = 1; j < pts.length; j++) {
            this.ctx.lineTo(pts[j].x, pts[j].y);
          }
          this.ctx.strokeStyle = ring.color;
          this.ctx.lineWidth = 1;
          this.ctx.stroke();
        }
      });
    }
  }

  window.SpatialSceneEngine = SpatialSceneEngine;

  document.addEventListener('DOMContentLoaded', () => {
    window.growthRocks3DEngine = new SpatialSceneEngine();
  });
})();

/**
 * GROWTH ROCX — Interactive Systems, Lead Intake Engine & Micro-Physics
 * Custom magnetic cursor, 3D tilt physics, FAQ accordion,
 * fail-safe multi-channel form transmission directly to growthrocx@gmail.com,
 * and 1-tap WhatsApp chat bridge.
 */

(function () {
  'use strict';

  // 1. Custom Glowing Desktop Cursor
  function initCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');
    const follower = document.querySelector('.custom-cursor-follower');
    if (!cursor || !follower) return;

    if (window.matchMedia('(pointer: coarse)').matches) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let followerX = mouseX;
    let followerY = mouseY;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = `${mouseX}px`;
      cursor.style.top = `${mouseY}px`;
    }, { passive: true });

    function renderFollower() {
      followerX += (mouseX - followerX) * 0.15;
      followerY += (mouseY - followerY) * 0.15;
      follower.style.left = `${followerX}px`;
      follower.style.top = `${followerY}px`;
      requestAnimationFrame(renderFollower);
    }
    requestAnimationFrame(renderFollower);

    // Interactive Elements
    const interactiveElements = document.querySelectorAll('a, button, input, select, textarea, .glass-card, .faq-question, .portfolio-visual');
    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', () => {
        if (el.closest('.portfolio-visual') || el.classList.contains('portfolio-visual')) {
          follower.classList.add('hover-view');
        } else {
          follower.classList.add('hover-interactive');
        }
      });
      el.addEventListener('mouseleave', () => {
        follower.classList.remove('hover-interactive', 'hover-view');
      });
    });

    // Magnetic Button Physics
    const magneticBtns = document.querySelectorAll('.btn-primary, .btn-whatsapp, .brand-icon');
    magneticBtns.forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const btnCenterX = rect.left + rect.width / 2;
        const btnCenterY = rect.top + rect.height / 2;
        const deltaX = (e.clientX - btnCenterX) * 0.25;
        const deltaY = (e.clientY - btnCenterY) * 0.25;
        btn.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(1.03)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  // 2. 3D Card Tilt Physics
  function init3DTilt() {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const tiltCards = document.querySelectorAll('.glass-card, .pricing-card, .value-card, .service-card, .problem-card, .mockup-3d-wrapper');

    tiltCards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(12px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
        card.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
        setTimeout(() => {
          card.style.transition = '';
        }, 500);
      });
    });
  }

  // 3. FAQ Accordion System
  function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach((item) => {
      const questionBtn = item.querySelector('.faq-question');
      if (!questionBtn) return;

      questionBtn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        faqItems.forEach((other) => {
          if (other !== item) other.classList.remove('active');
        });
        item.classList.toggle('active', !isActive);
      });
    });
  }

  // 4. Mobile Navigation Drawer
  function initMobileMenu() {
    const hamburger = document.querySelector('.nav-hamburger');
    const overlay = document.querySelector('.mobile-menu-overlay');
    const links = document.querySelectorAll('.mobile-nav-link, .mobile-menu-overlay .btn');

    if (!hamburger || !overlay) return;

    function toggleMenu() {
      const isOpen = overlay.classList.contains('open');
      if (isOpen) {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
      } else {
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    }

    hamburger.addEventListener('click', toggleMenu);

    links.forEach((link) => {
      link.addEventListener('click', () => {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // 5. Contact Form Validation & Dual-Engine Real-Time Transmission
  function initContactForm() {
    const form = document.getElementById('project-inquiry-form');
    const successState = document.getElementById('form-success-container');
    const submitBtn = document.getElementById('form-submit-btn');
    const resetBtn = document.getElementById('reset-form-btn');
    if (!form || !successState) return;

    form.addEventListener('submit', function (e) {
      const nameInput = form.querySelector('#input-name');
      const businessInput = form.querySelector('#input-business');
      const phoneInput = form.querySelector('#input-phone');
      const emailInput = form.querySelector('#input-email');
      const businessTypeSelect = form.querySelector('#input-business-type');
      const budgetSelect = form.querySelector('#input-budget');
      const detailsInput = form.querySelector('#input-details');
      e.preventDefault();

      const name = (nameInput ? nameInput.value : '').trim();
      const business = (businessInput ? businessInput.value : '').trim();
      const phone = (phoneInput ? phoneInput.value : '').trim();
      const email = (emailInput ? emailInput.value : '').trim();
      const businessType = businessTypeSelect ? businessTypeSelect.value : 'General';
      const budget = budgetSelect ? budgetSelect.value : 'Standard Plan (₹14,999)';
      const details = (detailsInput ? detailsInput.value : '').trim();

      if (!name || !phone || !email || !details) {
        e.preventDefault();
        alert('Please complete your Name, Phone Number, Email Address, and Project Details.');
        return;
      }

      // Update dynamic hidden subject for email
      const hiddenSubject = document.getElementById('hidden_form_subject');
      if (hiddenSubject) {
        hiddenSubject.value = `⚡ New Project Inquiry: ${name} (${business || 'Growth Rocx Client'})`;
      }

      // Prepare UI loading state
      const label = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.innerHTML = '<span>SENDING...</span>';
        submitBtn.style.opacity = '0.7';
      }

      // 1. Build instant WhatsApp message link
      const whatsappMsg = `Hi Growth Rocx, I'm interested in building a website for my business.%0A%0A*Name:* ${encodeURIComponent(name)}%0A*Business:* ${encodeURIComponent(business || 'N/A')}%0A*Type:* ${encodeURIComponent(businessType)}%0A*Selected Plan / Budget:* ${encodeURIComponent(budget)}%0A*Phone:* ${encodeURIComponent(phone)}%0A*Email:* ${encodeURIComponent(email)}%0A*Details:* ${encodeURIComponent(details)}`;
      const whatsappUrl = `https://wa.me/917975379678?text=${whatsappMsg}`;

      // 2. Build mailto backup link
      const mailtoSubject = encodeURIComponent(`New Project Inquiry: ${name} (${business || 'Website Build'})`);
      const mailtoBody = encodeURIComponent(`Client Name: ${name}
Business: ${business || 'N/A'}
Phone/WhatsApp: ${phone}
Email: ${email}
Business Type: ${businessType}
Selected Plan: ${budget}

Project Details:
${details}`);
      const mailtoUrl = `mailto:growthrocx@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

      // 3. Send to Netlify Forms
      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString()
      }).then(function (res) {
        if (!res.ok) throw new Error(res.status);
        form.style.display = 'none';
        successState.classList.add('active');
        const waBtn = document.getElementById('success-whatsapp-btn');
        if (waBtn) waBtn.href = whatsappUrl;
        const emailBtn = document.getElementById('success-email-btn');
        if (emailBtn) emailBtn.href = mailtoUrl;
      }).catch(function () {
        if (submitBtn) { submitBtn.innerHTML = label; submitBtn.style.opacity = '1'; }
        alert('Your brief could not be sent. Please try again or message us on WhatsApp.');
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        form.reset();
        form.style.display = 'flex';
        successState.classList.remove('active');
        if (submitBtn) {
          submitBtn.innerHTML = '<span>SUBMIT PROJECT BRIEF</span><svg class="btn-icon-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>';
          submitBtn.style.opacity = '1';
        }
      });
    }
  }

  // 6. Modal Controller (Supports Privacy & Sitemap Modals)
  function initModals() {
    const modalBackdrops = document.querySelectorAll('.modal-backdrop');
    const modalTriggers = document.querySelectorAll('[data-modal]');
    const closeBtns = document.querySelectorAll('.modal-close-btn');

    modalTriggers.forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        const targetModalId = trigger.getAttribute('data-modal');
        const targetModal = document.getElementById(targetModalId);
        if (targetModal) targetModal.classList.add('open');
      });
    });

    closeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        modalBackdrops.forEach(m => m.classList.remove('open'));
      });
    });

    modalBackdrops.forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('open');
      });
    });

    // Close modal when pressing Escape
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        modalBackdrops.forEach(m => m.classList.remove('open'));
      }
    });

    // Auto-close modal when clicking an anchor link inside sitemap
    document.querySelectorAll('.modal-card a[href^="#"]').forEach(link => {
      link.addEventListener('click', () => {
        modalBackdrops.forEach(m => m.classList.remove('open'));
      });
    });

    // Explicit close handler for sitemap modal CTA link
    const sitemapCta = document.getElementById('sitemap-modal-cta');
    const sitemapModal = document.getElementById('sitemap-modal');
    if (sitemapCta && sitemapModal) {
      sitemapCta.addEventListener('click', () => {
        sitemapModal.classList.remove('open');
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initCustomCursor();
    init3DTilt();
    initFAQAccordion();
    initMobileMenu();
    initContactForm();
    initModals();
  });
})();

/**
 * GROWTH ROCX — Scroll Orchestrator & Spatial Timeline
 * Observes section entrances, triggers progressive blur-to-sharp reveals,
 * updates active navigation items, and manages scroll-driven layer depth.
 */

(function () {
  'use strict';

  function initScrollOrchestrator() {
    // 1. Intersection Observer for Scroll Reveals
    const revealElements = document.querySelectorAll('.statement-title, .glass-card, .portfolio-item, .problem-card, .comparison-box, .process-step, .pricing-card');

    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -10% 0px',
      threshold: 0.15
    };

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    }, observerOptions);

    revealElements.forEach((el) => revealObserver.observe(el));

    // 2. Active Section Navigation Highlighter
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

    window.addEventListener('scroll', () => {
      let currentSectionId = '';
      const scrollPos = window.scrollY + 200;

      sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        if (scrollPos >= top && scrollPos < top + height) {
          currentSectionId = section.getAttribute('id');
        }
      });

      navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        }
      });

      // 3. Navbar Morph on Scroll
      const nav = document.querySelector('.glass-nav');
      if (nav) {
        if (window.scrollY > 80) {
          nav.style.padding = '0.55rem 1.25rem';
          nav.style.background = 'rgba(8, 9, 11, 0.85)';
          nav.style.borderColor = 'rgba(255, 255, 255, 0.15)';
        } else {
          nav.style.padding = '0.75rem 1.5rem';
          nav.style.background = 'rgba(17, 19, 24, 0.7)';
          nav.style.borderColor = 'rgba(255, 255, 255, 0.18)';
        }
      }
    }, { passive: true });
  }

  document.addEventListener('DOMContentLoaded', initScrollOrchestrator);
})();

/**
 * GROWTH ROCX — Main Application Orchestrator
 * Manages initial loading lifecycle, performance checks,
 * font initialization, and system readiness.
 */

(function () {
  'use strict';

  function initApp() {
    const preloader = document.getElementById('preloader');
    const progressBar = document.querySelector('.loader-bar-fill');
    const statusText = document.querySelector('.loader-status');

    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 25) + 15;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);

        if (progressBar) progressBar.style.width = '100%';
        if (statusText) statusText.textContent = 'SYSTEM READY // 60 FPS';

        setTimeout(() => {
          if (preloader) {
            preloader.classList.add('loaded');
          }
        }, 350);
      } else {
        if (progressBar) progressBar.style.width = `${progress}%`;
        if (statusText) statusText.textContent = `INITIALIZING 3D CORE [${progress}%]`;
      }
    }, 45);
  }

  window.addEventListener('load', initApp);
})();

(function(){var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
['cd-d','cd-h','cd-m','cd-s'].forEach(function(id){var el=document.getElementById(id);if(!el||!window.MutationObserver)return;var last=el.textContent;
new MutationObserver(function(){var v=el.textContent;if(v===last)return;last=v;if(rm)return;el.classList.remove('roll');void el.offsetWidth;el.classList.add('roll')}).observe(el,{childList:true,characterData:true,subtree:true})});
if(rm||!('IntersectionObserver' in window))return;
var g=document.querySelector('.pricing-grid');
if(g){g.classList.add('pc-pre');new IntersectionObserver(function(es,o){if(es[0].isIntersecting){g.classList.add('pc-in');o.disconnect()}},{threshold:.25}).observe(g)}
var s=document.getElementById('offer-strip'),num=document.getElementById('os-num');if(!s||!num)return;
num.textContent='0';
var cols=['#FF6A21','#2563FF','#FF2A2A','#ffffff'];
for(var i=0;i<14;i++){var e=document.createElement('i');e.className='os-ember';
e.style.cssText='--x:'+(Math.random()*96+2).toFixed(1)+'%;--s:'+(3+Math.random()*4).toFixed(1)+'px;--t:'+(3+Math.random()*3).toFixed(1)+'s;--d:'+(Math.random()*4).toFixed(1)+'s;--dx:'+(Math.random()*40-20).toFixed(0)+'px';s.appendChild(e)}
new IntersectionObserver(function(es,o){if(!es[0].isIntersecting)return;o.disconnect();
setTimeout(function(){var t0=performance.now();(function f(t){var p=Math.min(1,(t-t0)/1100);num.textContent=Math.round(50*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)},350);
setTimeout(function(){var big=s.querySelector('.os-big'),sr=s.getBoundingClientRect(),br=big.getBoundingClientRect();
var b=document.createElement('div');b.className='os-burst';b.style.left=(br.left-sr.left+br.width/2)+'px';b.style.top=(br.top-sr.top+br.height/2)+'px';
for(var k=0;k<28;k++){var a=Math.random()*6.283,d=70+Math.random()*110,p=document.createElement('i'),z=4+Math.random()*5;
p.style.cssText='width:'+z+'px;height:'+z+'px;background:'+cols[k%4]+';--dx:'+(Math.cos(a)*d).toFixed(0)+'px;--dy:'+(Math.sin(a)*d).toFixed(0)+'px';b.appendChild(p)}
s.appendChild(b);setTimeout(function(){b.remove()},1500)},800)},{threshold:.4}).observe(s)})();

/* GROWTH ROCX — MOTION LAYER */
(function () {
  'use strict';
  var R = document.documentElement;
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var HOVER = matchMedia('(hover:hover) and (pointer:fine)').matches;
  if (RM) return;
  R.classList.add('gr-js');

  function $(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function delay(el, ms) { el.style.setProperty('--d', ms + 'ms'); }

  /* ---------- Progress bar ---------- */
  var bar = document.createElement('div');
  bar.className = 'gr-progress';
  document.body.appendChild(bar);

  /* ---------- Reveal marking ---------- */
  var seen = new WeakSet();
  var observed = [];
  function mark(el, ms, cls) {
    if (!el || seen.has(el)) return;
    seen.add(el);
    el.classList.add('gr-rv');
    if (cls) el.classList.add(cls);
    delay(el, ms);
    observed.push(el);
  }

  /* Hero (triggered by go(), not by scroll) */
  var heroEls = [];
  var h1 = document.querySelector('.hero-headline');
  if (h1) {
    $(':scope > span', h1).forEach(function (s, i) {
      s.classList.add('gr-clip'); delay(s, 350 + i * 170); heroEls.push(s);
    });
  }
  $('.hero-content > *').forEach(function (el, i) {
    if (el === h1) return;
    el.classList.add('gr-rv'); delay(el, 200 + i * 130); heroEls.push(el);
  });
  var hv = document.querySelector('.hero-3d-visual');
  if (hv) { hv.classList.add('gr-rv', 'gr-pop'); delay(hv, 650); heroEls.push(hv); }

  /* Section headings: split into masked words */
  $('section.section:not(.section-hero) h2').forEach(function (h) {
    var wrap = h.parentElement;
    $(':scope > .badge-pill, :scope > p', wrap).forEach(function (el, i) { mark(el, 120 + i * 140); });
    if (h.classList.contains('statement-title')) {
      $('span', h).forEach(function (s, i) { s.style.transitionDelay = (i * 80) + 'ms'; });
      return;
    }
    var textOnly = Array.prototype.every.call(h.childNodes, function (n) { return n.nodeType === 3; });
    if (!textOnly) { mark(h, 60); return; }
    var words = h.textContent.trim().split(/\s+/);
    h.setAttribute('aria-label', words.join(' '));
    h.textContent = '';
    words.forEach(function (w, i) {
      var m = document.createElement('span'), n = document.createElement('span');
      m.className = 'gr-wm'; m.setAttribute('aria-hidden', 'true');
      n.className = 'gr-wi'; n.style.setProperty('--i', i); n.textContent = w;
      m.appendChild(n); h.appendChild(m);
      if (i < words.length - 1) h.appendChild(document.createTextNode(' '));
    });
    h.classList.add('gr-split');
    observed.push(h);
  });

  /* Staggered groups */
  var groups = '.problem-grid,.value-grid,.services-grid,.comparison-grid,.process-timeline,.pricing-grid,' +
    '.testimonials-grid,.faq-grid,.footer-top-grid,.contact-grid,.portfolio-specs,.problem-list,' +
    '.comparison-items,.pricing-features,.service-features,.portfolio-tags,.case-cta,.matrix-table-wrap';
  var MOBILE = matchMedia('(max-width:768px)').matches;
  var CARS = '.services-grid,.value-grid,.testimonials-grid,.pricing-grid';
  $(CARS).forEach(function (g) { g.classList.add('gr-car'); });
  $(groups).forEach(function (g) {
    if (MOBILE && g.classList.contains('gr-car')) { mark(g, 0); return; }
    Array.prototype.forEach.call(g.children, function (c, i) { mark(c, Math.min(i, 5) * 90); });
  });
  /* hairline above each section */
  $('section.section:not(.section-hero)').forEach(function (sec) {
    var r = document.createElement('i'); r.className = 'gr-rule'; r.setAttribute('aria-hidden', 'true');
    sec.insertBefore(r, sec.firstChild); observed.push(r);
  });
  /* swipe dots + start pricing on the popular plan */
  function carousel(car) {
    var kids = Array.prototype.slice.call(car.children);
    if (kids.length < 2) return;
    var dots = document.createElement('div'); dots.className = 'gr-dots';
    kids.forEach(function () { dots.appendChild(document.createElement('i')); });
    car.parentNode.insertBefore(dots, car.nextSibling);
    function upd() {
      var cl = car.getBoundingClientRect().left + parseFloat(getComputedStyle(car).paddingLeft), best = 0, bd = 1e9;
      kids.forEach(function (k, i) { var d = Math.abs(k.getBoundingClientRect().left - cl); if (d < bd) { bd = d; best = i; } });
      Array.prototype.forEach.call(dots.children, function (d, i) { d.classList.toggle('on', i === best); });
    }
    car.addEventListener('scroll', function () { requestAnimationFrame(upd); }, { passive: true });
    var pop = car.querySelector('.popular');
    if (pop) setTimeout(function () {
      car.scrollLeft = pop.getBoundingClientRect().left - car.getBoundingClientRect().left + car.scrollLeft - parseFloat(getComputedStyle(car).paddingLeft);
      upd();
    }, 400);
    upd();
  }
  if (MOBILE) $(CARS).forEach(carousel);
  $('.portfolio-item').forEach(function (it) {
    var v = it.querySelector('.portfolio-visual');
    if (v) mark(v, 0, 'gr-clip2');
    var d = it.querySelector('.portfolio-details');
    if (d) Array.prototype.forEach.call(d.children, function (c, i) { mark(c, 250 + i * 100); });
  });
  $('.case-feature,.founder-card,.final-cta-box,.footer-bottom-bar,.statement-desc').forEach(function (el) { mark(el, 0); });
  $('.final-cta-box').forEach(function (el) { el.classList.add('gr-pop'); });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      io.unobserve(el);
      el.classList.add('gr-in');
      if (el.classList.contains('gr-split')) return;
      var d = parseInt(el.style.getPropertyValue('--d'), 10) || 0;
      setTimeout(function () { el.classList.remove('gr-rv', 'gr-in', 'gr-pop', 'gr-clip2'); }, d + 1500);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
  observed.forEach(function (el) { io.observe(el); });

  /* ---------- Count-up for hero metrics ---------- */
  function count(el) {
    var t = el.textContent;
    if (!/\d/.test(t)) return;
    var t0 = performance.now(), D = 1400;
    (function f(now) {
      var p = Math.min((now - t0) / D, 1), e = 1 - Math.pow(1 - p, 4);
      el.textContent = p < 1 ? t.replace(/\d+/g, function (m) { return Math.round(m * e); }) : t;
      if (p < 1) requestAnimationFrame(f);
    })(t0);
  }

  /* ---------- Hero entrance (fires as the curtain lifts) ---------- */
  var went = false;
  function go() {
    if (went) return;
    went = true;
    R.classList.add('gr-go');
    heroEls.forEach(function (el) {
      el.classList.add('gr-in');
      var d = parseInt(el.style.getPropertyValue('--d'), 10) || 0;
      setTimeout(function () { el.classList.remove('gr-rv', 'gr-in', 'gr-pop', 'gr-clip'); }, d + 1600);
    });
    setTimeout(function () { $('.metric-value').forEach(count); }, 900);
  }
  var pre = document.getElementById('preloader');
  if (!pre) { go(); }
  else {
    var mo = new MutationObserver(function () {
      if (!pre.classList.contains('loaded')) return;
      mo.disconnect();
      go();
      setTimeout(function () { pre.classList.add('gr-gone'); }, 1500);
    });
    mo.observe(pre, { attributes: true, attributeFilter: ['class'] });
    setTimeout(function () { pre.classList.add('loaded'); }, 5000); /* failsafe */
  }

  /* ---------- Scroll: progress + parallax ---------- */
  var glowB = document.querySelector('.ambient-glow-blue');
  var glowO = document.querySelector('.ambient-glow-orange');
  var mock = document.querySelector('.mockup-3d-wrapper');
  var pars = $('.project-browser-frame,.service-3d-visual,.founder-identity-3d').map(function (el, i) {
    return { el: el, host: el.parentElement, k: 0.05 + (i % 3) * 0.02 };
  });
  var heroC = document.querySelector('.hero-content');
  var rail = document.querySelector('.process-timeline');
  var steps = $('.process-step');
  var ticking = false;
  function frame() {
    ticking = false;
    var sy = window.scrollY, h = R.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(sy / h, 1) : 0).toFixed(4) + ')';
    if (glowB) glowB.style.translate = '0 ' + (-sy * 0.12).toFixed(1) + 'px';
    if (glowO) glowO.style.translate = '0 ' + (sy * 0.08).toFixed(1) + 'px';
    if (mock && sy < 1100) mock.style.translate = '0 ' + (-sy * 0.1).toFixed(1) + 'px';
    if (heroC && sy < 1000) {
      heroC.style.opacity = Math.max(0, 1 - sy / 700).toFixed(3);
      heroC.style.translate = '0 ' + (sy * 0.18).toFixed(1) + 'px';
    }
    if (mock && sy < 1100) mock.style.scale = Math.max(0.88, 1 - sy / 5000).toFixed(3);
    if (rail) {
      var tr = rail.getBoundingClientRect();
      rail.style.setProperty('--p', Math.max(0, Math.min(1, (innerHeight * 0.6 - tr.top) / tr.height)).toFixed(3));
      steps.forEach(function (st) { st.classList.toggle('gr-reached', st.getBoundingClientRect().top < innerHeight * 0.62); });
    }
    pars.forEach(function (p) {
      var r = p.host.getBoundingClientRect();
      if (r.bottom < -120 || r.top > innerHeight + 120) return;
      var d = (r.top + r.height / 2 - innerHeight / 2) * -p.k;
      p.el.style.translate = '0 ' + Math.max(-18, Math.min(18, d)).toFixed(1) + 'px';
    });
  }
  addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(frame); }
  }, { passive: true });
  addEventListener('resize', frame);
  frame();

  /* ---------- Eased anchor scrolling ---------- */
  var scrolling = false;
  function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function scrollToY(y) {
    var from = window.scrollY, dist = y - from;
    if (Math.abs(dist) < 4) return;
    var dur = Math.max(800, Math.min(Math.abs(dist) * 0.55, 1500)), t0 = performance.now();
    scrolling = true;
    R.style.scrollBehavior = 'auto';
    (function step(now) {
      if (!scrolling) { R.style.scrollBehavior = ''; return; }
      var p = Math.min((now - t0) / dur, 1);
      window.scrollTo(0, from + dist * ease(p));
      if (p < 1) requestAnimationFrame(step);
      else { scrolling = false; R.style.scrollBehavior = ''; }
    })(t0);
  }
  ['wheel', 'touchstart', 'keydown'].forEach(function (ev) {
    addEventListener(ev, function () { scrolling = false; }, { passive: true });
  });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href'), t = null;
    if (id !== '#') { try { t = document.querySelector(id); } catch (x) { return; } if (!t) return; }
    e.preventDefault();
    setTimeout(function () { scrollToY(t ? t.getBoundingClientRect().top + window.scrollY : 0); }, 60);
  });

  /* ---------- Button ripple (all devices) ---------- */
  document.addEventListener('pointerdown', function (e) {
    var b = e.target.closest && e.target.closest('.btn');
    if (!b) return;
    var r = b.getBoundingClientRect(), s = document.createElement('span'), d = Math.max(r.width, r.height) * 2;
    s.className = 'gr-rip';
    s.style.cssText = 'width:' + d + 'px;height:' + d + 'px;left:' + (e.clientX - r.left - d / 2) + 'px;top:' + (e.clientY - r.top - d / 2) + 'px';
    b.appendChild(s);
    setTimeout(function () { s.remove(); }, 750);
  });

  /* ---------- Pointer-only effects: card spotlight + magnetic buttons ---------- */
  $('.glass-card').forEach(function (c) {
    var s = document.createElement('i');
    s.className = 'gr-spot'; s.setAttribute('aria-hidden', 'true');
    c.appendChild(s);
  });
  document.addEventListener('touchstart', function (e) {
    var c = e.target.closest && e.target.closest('.glass-card'), t = e.touches[0];
    if (!c) return;
    var r = c.getBoundingClientRect();
    c.style.setProperty('--mx', (t.clientX - r.left) + 'px');
    c.style.setProperty('--my', (t.clientY - r.top) + 'px');
    c.classList.add('gr-touch');
    setTimeout(function () { c.classList.remove('gr-touch'); }, 700);
  }, { passive: true });
  if (HOVER) {
    var raf = 0, px = 0, py = 0, pt = null;
    document.addEventListener('pointermove', function (e) {
      px = e.clientX; py = e.clientY; pt = e.target;
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        var c = pt && pt.closest && pt.closest('.glass-card');
        if (!c) return;
        var r = c.getBoundingClientRect();
        c.style.setProperty('--mx', (px - r.left) + 'px');
        c.style.setProperty('--my', (py - r.top) + 'px');
      });
    }, { passive: true });
    $('.btn').forEach(function (b) {
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.translate = ((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1) + 'px ' + ((e.clientY - r.top - r.height / 2) * 0.35).toFixed(1) + 'px';
      });
      b.addEventListener('pointerleave', function () { b.style.translate = ''; });
    });
  }
})();

(function(){var m=document.querySelector('.mobile-menu-overlay');if(!m)return;new MutationObserver(function(){var o=m.classList.contains('open');m.inert=!o;m.setAttribute('aria-hidden',String(!o))}).observe(m,{attributes:true,attributeFilter:['class']})})();
