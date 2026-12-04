const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const app = fs.readFileSync(require('node:path').join(__dirname, '../ui/js/app.js'), 'utf8');
const desktop = fs.readFileSync(require('node:path').join(__dirname, '../ui/js/desktop-controls.js'), 'utf8');
function section(source, start, end) { return source.slice(source.indexOf(start), source.indexOf(end, source.indexOf(start))); }
function node() {
  return {children: [], classList: {add(){}, remove(){}}, appendChild(child){this.children.push(child);}, querySelectorAll(){return this.children.filter(x => x.className.includes('pe-ep'));}};
}
// Exercise the actual episode renderer and its keyboard callbacks across 500 episodes.
const episodes = Array.from({length:500}, (_,i)=>({id:String(i+1),number:i+1}));
const item = {id:'series', episodes}; const season = {id:'series',_episodes:episodes};
const c = {ee:{episodeBrowserPage:0},ui:node(),ci:null,
 r(el){el.children=[];},a(tag,cls,text){return Object.assign(node(),{className:cls,text});},
 Io(e,t){return 'Episode '+t.number;},Ao(){return '';},kt(){},Ro(){},
 qo(delta){c.ee.episodeBrowserPage+=delta; c.No(item,season); return true;}};
vm.createContext(c);vm.runInContext(section(app,'function No(','function Fo('),c);
for(let page=0;page<25;page++){
 c.No(item,season); const cards=c.ui.querySelectorAll('.pe-ep');
 assert.equal(cards.length,20);assert.equal(cards[0].children[0].text,String(page*20+1));
 const before=c.ee.episodeBrowserPage; cards[19]._onMove('down');
 assert.equal(c.ee.episodeBrowserPage,Math.min(24,before+1));
}
// Relay seeks must reload at an absolute position, even when the fragment is short.
const urls=[];const seek={Fe:{duration:200,currentTime:20},ee:{playerMode:'vod',playerEpisode:{duration:1200},playerItem:{duration:7200}},
 Il:'http://127.0.0.1:8795/s/test.mp4',Al:300,zl:0,jl:1,Gl:false,Jl:null,Ei:2,
 Fr:Number,Yl(){return seek.Al+seek.Fe.currentTime;},Zl(){return 1200;},ss(url){urls.push(url);},rs(){},Hr(){},Vr(){},Wr(){},Nr:String,
 clearTimeout(){},setTimeout(){return 1;},Kl(){}};
vm.createContext(seek);vm.runInContext(section(app,'function Ql(','function Yl('),seek);
seek.Ur(180); seek.Ql(); assert.equal(urls.pop(),'http://127.0.0.1:8795/s/test.mp4?start=500&a=2');
seek.Ur(-500); seek.Ql(); assert.match(urls.pop(),/start=0&a=2$/);
seek.Ur(10000); seek.Ql(); assert.match(urls.pop(),/start=1198&a=2$/);
seek.Il='';seek.Fe.duration=1200;seek.Fe.currentTime=20;seek.Ur(10); seek.Ql();assert.equal(seek.Fe.currentTime,30);
// Mouse focus should not scroll an episode rail back under a stationary pointer.
let focuses=0;const f={ee:{focus:null,screen:'detail'},n(){return null;},o(){return true;},Lo(){},Mt(){},ta(){}};
vm.createContext(f);vm.runInContext(section(app,'function kt(','function _t('),f);
const target=()=>({classList:{add(){},remove(){}},_onFocus(){focuses++;}});
f.kt(target(),true);assert.equal(focuses,0);f.kt(target(),false);assert.equal(focuses,1);
// Desktop relay timeline uses the total duration, not a 4-minute fragment.
const d={video:{duration:240},isRelayVod(){return true;},totTimeEl:{textContent:'00:23:00'},liveBar:null};
vm.createContext(d);vm.runInContext(section(desktop,'function parseClockSec(','    function isRelayVod(')+section(desktop,'function getEffectiveDuration(','    function isSeekableVod('),d);
assert.equal(d.getEffectiveDuration(),1380);d.totTimeEl.textContent='01:30:00';assert.equal(d.getEffectiveDuration(),5400);
assert.ok(!app.includes('firstFocusable()'), 'update dialog must use existing focus helper');
console.log('PASS: 500 episodes, final-page bounds, relay/native seeks, mouse/keyboard focus, relay duration');
