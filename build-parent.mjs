// index.html에서 선생님용 화면 parent.html을 만들어요. index.html을 고치면 꼭 다시 실행하세요: node build-parent.mjs
import {readFileSync,writeFileSync} from "node:fs";
let s=readFileSync("index.html","utf8");
for(const [from,to] of [
  ['<meta name="theme-color" content="#0F7A78">','<meta name="theme-color" content="#EF6A1A">'],
  ['href="manifest.webmanifest"','href="parent.webmanifest"'],
  ['href="levelup-192.png"','href="report-192.png"'],
  ['href="levelup-180.png"','href="report-192.png"'],
  ["<title>레벨업</title>","<title>레벨업 선생님</title>"],
  ["<script>\n","<script>\nwindow.PARENT_MODE=true;\n"],
]){
  if(s.split(from).length!==2)throw new Error("한 번만 나와야 해요: "+from);
  s=s.replace(from,()=>to);
}
writeFileSync("parent.html",s);
