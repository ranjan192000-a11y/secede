/* THREE.JS ANTIGRAVITY HERO */

(function(){
const canvas=document.getElementById('hero-canvas');
if(!canvas)return;
const scene=new THREE.Scene();
scene.fog=new THREE.FogExp2(0x0A0F1E,0.0008);
const camera=new THREE.PerspectiveCamera(60,window.innerWidth/window.innerHeight,1,2000);
camera.position.z=600;
const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});
renderer.setSize(window.innerWidth,window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
const PCOUNT=2200;
const geo=new THREE.BufferGeometry();
const pos=new Float32Array(PCOUNT*3);
const cols=new Float32Array(PCOUNT*3);
const speeds=new Float32Array(PCOUNT);
const gold=new THREE.Color(0xFFD700);
const cyan=new THREE.Color(0x00F5FF);
for(let i=0;i<PCOUNT;i++){
  pos[i*3]=(Math.random()-0.5)*1600;
  pos[i*3+1]=(Math.random()-0.5)*1000;
  pos[i*3+2]=(Math.random()-0.5)*800;
  speeds[i]=0.2+Math.random()*0.8;
  const c=Math.random()>0.5?gold:cyan;
  cols[i*3]=c.r;cols[i*3+1]=c.g;cols[i*3+2]=c.b;
}
geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
geo.setAttribute('color',new THREE.BufferAttribute(cols,3));
const pMat=new THREE.PointsMaterial({size:2.5,vertexColors:true,transparent:true,opacity:0.7,blending:THREE.AdditiveBlending,depthWrite:false});
const particles=new THREE.Points(geo,pMat);
scene.add(particles);
const lineMat=new THREE.LineBasicMaterial({color:0x00F5FF,transparent:true,opacity:0.06,blending:THREE.AdditiveBlending});
const lineGeo=new THREE.BufferGeometry();
const MAX_LINES=800;
const linePos=new Float32Array(MAX_LINES*6);
lineGeo.setAttribute('position',new THREE.BufferAttribute(linePos,3));
lineGeo.setDrawRange(0,0);
const lines=new THREE.LineSegments(lineGeo,lineMat);
scene.add(lines);
const orbs=[];
const orbGeo=new THREE.SphereGeometry(8,16,16);
for(let i=0;i<7;i++){
  const c=i%2===0?0xFFD700:0x00F5FF;
  const mat=new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:1.2,transparent:true,opacity:0.6});
  const mesh=new THREE.Mesh(orbGeo,mat);
  mesh.position.set((Math.random()-0.5)*1000,(Math.random()-0.5)*800,(Math.random()-0.5)*400);
  mesh.scale.setScalar(1+Math.random()*2.5);
  mesh.userData={speed:0.15+Math.random()*0.4,baseX:mesh.position.x,phase:Math.random()*Math.PI*2};
  scene.add(mesh);orbs.push(mesh);
}
scene.add(new THREE.AmbientLight(0xffffff,0.1));
const light1=new THREE.PointLight(0xFFD700,2,300);
light1.position.set(0,0,100);
scene.add(light1);
const light2=new THREE.PointLight(0x00F5FF,2,300);
light2.position.set(200,200,100);
scene.add(light2);
let mouseX=0,mouseY=0;
document.addEventListener('mousemove',e=>{
  mouseX=(e.clientX/window.innerWidth-0.5)*2;
  mouseY=(e.clientY/window.innerHeight-0.5)*2;
});
function updateLines(){
  const p=particles.geometry.attributes.position.array;
  let idx=0,count=0;const threshold=80;const step=6;
  for(let i=0;i<PCOUNT&&count<MAX_LINES;i+=step){
    for(let j=i+step;j<PCOUNT&&count<MAX_LINES;j+=step){
      const dx=p[i*3]-p[j*3],dy=p[i*3+1]-p[j*3+1],dz=p[i*3+2]-p[j*3+2];
      if(dx*dx+dy*dy+dz*dz<threshold*threshold){
        linePos[idx]=p[i*3];linePos[idx+1]=p[i*3+1];linePos[idx+2]=p[i*3+2];
        linePos[idx+3]=p[j*3];linePos[idx+4]=p[j*3+1];linePos[idx+5]=p[j*3+2];
        idx+=6;count++;
      }
    }
  }
  lines.geometry.attributes.position.needsUpdate=true;
  lines.geometry.setDrawRange(0,count*2);
}
let frame=0;
function animate(){
  requestAnimationFrame(animate);
  const p=particles.geometry.attributes.position.array;
  for(let i=0;i<PCOUNT;i++){
    p[i*3+1]+=speeds[i];
    if(p[i*3+1]>500){p[i*3+1]=-500;p[i*3]=(Math.random()-0.5)*1600;}
  }
  particles.geometry.attributes.position.needsUpdate=true;
  particles.rotation.y+=(mouseX*0.1-particles.rotation.y)*0.02;
  particles.rotation.x+=(mouseY*0.05-particles.rotation.x)*0.02;
  const t=Date.now()*0.001;
  orbs.forEach(o=>{
    o.position.y+=o.userData.speed;
    o.position.x=o.userData.baseX+Math.sin(t+o.userData.phase)*40;
    o.rotation.y+=0.005;
    if(o.position.y>500){o.position.y=-500;}
    o.material.emissiveIntensity=0.5+Math.sin(t*2+o.userData.phase)*0.3;
  });
  if(frame%10===0)updateLines();
  frame++;renderer.render(scene,camera);
}
animate();
window.addEventListener('resize',()=>{
  camera.aspect=window.innerWidth/window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth,window.innerHeight);
});
})();

/* NAVBAR */
const navbar=document.getElementById('navbar');
if(navbar){
  window.addEventListener('scroll',()=>{navbar.classList.toggle('scrolled',window.scrollY>50)});
}
const hamburger=document.getElementById('hamburger');
const navLinks=document.getElementById('navLinks');
if(hamburger&&navLinks){
  hamburger.addEventListener('click',()=>{navLinks.classList.toggle('open');});
  navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>navLinks.classList.remove('open')));
}

/* COUNTER ANIMATION */
function animateCounters(){
  document.querySelectorAll('.num[data-target]').forEach(el=>{
    const target=+el.dataset.target;
    const suffix=el.dataset.suffix||'';
    const duration=2000;
    const start=performance.now();
    function step(now){
      const progress=Math.min((now-start)/duration,1);
      const eased=1-Math.pow(1-progress,3);
      let val=Math.floor(eased*target);
      if(target>=1000){
        el.textContent=(val>=1000?(val/1000).toFixed(0)+'K':val)+suffix;
        if(progress>=1)el.textContent=(target/1000)+'K'+suffix;
      } else {
        el.textContent=val+suffix;
        if(progress>=1)el.textContent=target+suffix;
      }
      if(progress<1)requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

/* INTERSECTION OBSERVER */
const observer=new IntersectionObserver((entries)=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}});
},{threshold:0.15});
document.querySelectorAll('.fade-in').forEach(el=>observer.observe(el));

const heroEl=document.getElementById('hero');
if(heroEl){
  const heroObs=new IntersectionObserver((entries)=>{
    if(entries[0].isIntersecting){animateCounters();heroObs.disconnect();}
  },{threshold:0.3});
  heroObs.observe(heroEl);
}

/* TESTIMONIAL CAROUSEL */
const tSlider=document.getElementById('tSlider');
const tDots=document.querySelectorAll('.t-dot');
let tIdx=0;
if(tSlider&&tDots.length){
  function goSlide(i){
    tIdx=i;
    tSlider.style.transform=`translateX(-${i*100}%)`;
    tDots.forEach((d,j)=>d.classList.toggle('active',j===i));
  }
  tDots.forEach(d=>d.addEventListener('click',()=>goSlide(+d.dataset.i)));
  setInterval(()=>goSlide((tIdx+1)%tDots.length),4000);
}

/* FAQ ACCORDION */
document.querySelectorAll('.faq-q').forEach(q=>{
  q.addEventListener('click',()=>{
    const item=q.parentElement;
    document.querySelectorAll('.faq-item').forEach(f=>{if(f!==item)f.classList.remove('open');});
    item.classList.toggle('open');
  });
});

/* GOOGLE SHEETS LEAD FORM */
const SHEET_URL="https://script.google.com/macros/s/AKfycbwiH1Tz5p-bQebdoWbeK2RJJhF3mBkSPTWyrUVkSathmcvrMbWi80vCqwuU7JCf7jp-QA/exec";
const leadForm=document.getElementById('leadForm');
if(leadForm){
  leadForm.addEventListener('submit',async function(e){
    e.preventDefault();
    const formData={
      name:document.getElementById('name').value,
      email:document.getElementById('email').value,
      phone:document.getElementById('phone').value,
      industry:document.getElementById('industry').value,
      package:document.getElementById('package').value,
      message:document.getElementById('message').value
    };
    const btn=this.querySelector('button[type="submit"]');
    const orig=btn.textContent;
    btn.textContent='Sending...';
    btn.disabled=true;
    await fetch(SHEET_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify(formData)
    });
    btn.textContent = "✅ Sent! We will contact you soon.";
    this.reset();
    setTimeout(() => { btn.textContent = orig; btn.disabled = false; }, 4000);
  });
}
