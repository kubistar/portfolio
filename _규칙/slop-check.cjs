// unprompted 규칙 중 파일만 읽어서 잡을 수 있는 것을 검사한다.
// 쓰는 법: node _규칙/slop-check.cjs cosme/index.html bakery/index.html ...
// 화면을 띄워야 알 수 있는 규칙(대비, 가로 넘침, 터치 크기)은 브라우저 검사로 따로 본다.
const fs = require('fs');
const rules = [
  ['U-01', /#6366f1|#8b5cf6|#a855f7|#ec4899|indigo|violet/i, '보라·분홍 기본 그라데이션 색'],
  ['U-02', /background-clip:\s*text|-webkit-background-clip:\s*text/i, '그라데이션 글자'],
  ['U-03', /filter:\s*blur\(\s*[2-9]\d*px/i, '흐린 빛 번짐 원'],
  ['U-04a', /<h1[^>]*>.*<(em|i)\b/i, '제목 안 색 바꾼 강조 단어'],
  ['U-04b', /\b0\d\s*(\/|—|–|\/\/)\s*[A-Z][A-Za-z]+/, '"01 / STORY" 같은 번호+영문 눈썹 글'],
  ['U-05', /\d{1,3}(,\d{3})+\+|\d+%\s*만족|★|⭐|누적\s*\d/, '지어낸 숫자·별점·후기'],
  ['U-06', /supercharge|unleash|seamless|effortless|revolution|game-chang|next-generation|cutting-edge|elevate your|최고의|혁신적인|특별한 경험/i, '과장 광고 말투'],
  ['U-07', /[\u{1F300}-\u{1FAFF}\u{2728}\u{26A1}]/u, '이모지'],
  ['U-08', /lorem ipsum|acme|john doe|jane smith|user@example\.com|홍길동/i, '자리 채우기용 이름'],
  ['U-15', /backdrop-filter/gi, '유리 효과 (한 화면에 1개까지)'],
  ['U-19', /transition:\s*all|transition-all/i, 'transition: all'],
  ['U-20', /:hover[^{]*\{[^}]*scale\(1\.0[2-9]/i, '마우스 올리면 커지는 카드'],
  ['U-28', /\/\*\s*[─━=\-]{2,}|\/\/\s*[=\-]{3,}/, '줄긋기 장식 주석'],
  ['U-13', /box-shadow:\s*0[^;]*\d+px[^;]*rgba/i, '카드 그림자'],
];
let fail = 0;
for (const f of process.argv.slice(2)) {
  const src = fs.readFileSync(f, 'utf8');
  const lines = src.split('\n');
  const hits = [];
  for (const [id, re, why] of rules) {
    lines.forEach((l, i) => { if (re.test(l)) hits.push(`  [${id}] ${f}:${i + 1}  ${why}`); re.lastIndex = 0; });
  }
  const blur = (src.match(/backdrop-filter/g) || []).length;
  console.log(`${f}: ${hits.length ? hits.length + '건' : '통과'}`);
  hits.filter(h => !(h.includes('U-15') && blur <= 1)).forEach(h => console.log(h));
  fail += hits.length;
}
process.exitCode = fail ? 1 : 0;
