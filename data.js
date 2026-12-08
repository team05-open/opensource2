/* =====================================================================
   여기만 수정하면 됨 (앨범 / 곡 / 사진 / 유튜브 링크)
   =====================================================================
   [앨범 하나 양식]  복사해서 붙여넣고 내용만 바꾸기. 앨범 사이엔 쉼표(,)

   {
     id:"영어-소문자-id",          // 앨범마다 달라야 함 (공백 대신 - 사용)
     title:"앨범 제목",
     artist:"아티스트",              // ★ 앨범 공통 아티스트 (곡마다 따로 안 적은 곡은 전부 이 이름으로 곡 제목 옆에 표시됨)
     year:2024,
     genre:"장르",                 // 앨범 화면 / 음반 설명 위에 글자로만 표시됨
     cover:"images/앨범사진.jpg", 컬러는 앨범 표지 없을때 표시되는거   // 앨범 대표 사진. 비우면 아래 colors 색 그라데이션
     colors:["#222222","#888888"],
     desc:"음반 설명글",                 // ★ 음반 설명글: 음반 탭에서 LP판을 누르면 오른쪽에 뜸. 줄바꿈은 \n
     tracks:[
       { t:"곡 제목", l:"3:42", main:true,       // main:true → 대표곡 (맨 위 + 배지)
         artist:"이 곡만 다른 아티스트",           // (선택) 곡마다 따로 넣기. 안 쓰면 위의 앨범 아티스트가 자동으로 쓰임
         url:"https://youtu.be/영상ID",           // 유튜브 링크 (비우면 재생 불가)
         img:"images/곡사진.jpg" },               // 곡 사진 (비우면 앨범 사진 사용)
       { t:"다른 곡", l:"4:10", url:"https://youtu.be/영상ID" }
     ]
   }
   ===================================================================== */
/* ===== 사이트 첫 화면 설정 ===== */
const site = {
  title: "just",                                   // 첫 화면에 크게 나오는 제목
  desc:  "Just to listen \nwe gathered albums and songs.",   // 제목 밑 작은 설명 (\n = 줄바꿈)
  bg:    "",                                       // 배경 사진 경로 (예: "images/main.jpg"). 비우면 아래 색 그라데이션
  bgColors: ["#1b2a49", "#6a3df0"],

  /* ===== 글씨체 (구글 폰트 이름을 그대로 적으면 자동 적용, 비우면 기본 글씨체) =====
     fontTitle : 제목류 (사이트 제목, 앨범 제목, 로고)   예: "Playfair Display", "Black Han Sans", "Noto Serif KR"
     fontBody  : 나머지 모든 글씨                        예: "Noto Sans KR", "Nanum Myeongjo", "Gowun Batang"
     폰트 이름은 fonts.google.com 에서 찾아서 이름만 복사해 넣기. */
  fontTitle: "",
  fontBody:  ""
};

/* ===== ★ 음반 설명글 입력하는 곳 =====
   각 앨범의 desc:"..." 따옴표 안에 쓰면 됨. (음반 탭에서 LP판을 누르면 오른쪽에 뜨는 글)
   - 줄바꿈      : 글 중간에 \n 을 쓰기.         예) desc:"첫째 줄\n둘째 줄",
   - 큰따옴표(") : 글 안에서는 쓰지 말고 작은따옴표(')를 쓰기. (꼭 필요하면 \" 로)
   - 긴 글       : 따옴표 대신 백틱(`)으로 감싸면 엔터로 줄바꿈해도 됨.
   예) desc:"2024년에 발매된 앨범.\n밤 드라이브에 어울리는 곡들이 담겨 있음.",
   (앨범 상세 화면에는 설명글이 나오지 않음 - 음반 탭 전용) */
const albums = [
  { id:"Frequency PoP", title:"Frequency PoP", artist:"Ruel, Benson Boone, Jackson Laird", year:"2019-2025", genre:"pop",
    cover:"image/playlist.png", colors:["#1b2a49","#6a3df0"],
    desc:"내가 자주 듣는 팝송리스트",   // ★ 여기에 음반 설명글 입력 (줄바꿈 = \n)
    tracks:[
      { t:"Painkiller", artist:"Ruel", l:"3:33", main:true, url:"https://www.youtube.com/watch?v=3YHGEuefsbI&list=PLT1VpimKCSOBqEP4ibGwRqpfoGN3g502T&index=3", img:"image/painkiller.png" },
      { t:"Talk2Me", artist:"Jackson Laird", l:"3:08", url:"https://www.youtube.com/watch?v=qf5ZPiE8Frs", img:"image/talk2me.png" },
      { t:"Microdose", artist:"Jackson Laird",  l:"2:46", url:"https://www.youtube.com/watch?v=UKdnMvTsiUU", img:"image/Microdose.png" },
      { t:"Beautiful Things", artist:"Benson Boone",  l:"3:12", url:"https://www.youtube.com/watch?v=Oa_RSwwpPaA", img:"image/BeautifulThings.png" },
      { t:"Slow It Down", artist:"Benson Boone",  l:"3:03", url:"https://www.youtube.com/watch?v=f4Y3b7un4LE", img:"image/SlowItDown.png" }
    ] },
  { id:"Thriller", title:"Thriller", artist:"Michael Jackson", year:1982, genre:"Pop, Rock, Post-disco, R&B, Punk",
    cover:"image/michaeljackson.webp", colors:["#0f3d2e","#d96f8a"],
    desc:"Thriller는 1982년 발매된 마이클 잭슨의 대표 앨범으로, 대중음악사의 역사를 바꾼 기념비적인 명반이다. \n프로듀서 퀸시 존스와의 협업 아래 팝, 록, 펑크, R&B의 경계를 허물며 완성도 높은 사운드를 구현했다. \n강렬한 기타 리프가 돋보이는 'Beat It', 독보적인 베이스 라인의 'Billie Jean', 영화적 서사를 담은 타이틀곡 'Thriller' 등 전 트랙이 뛰어난 음악적 완성도를 자랑한다.",   // ★ 여기에 음반 설명글 입력 (줄바꿈 = \n)
    tracks:[
      { t:"Wanna Be Startin' Somethin'",            l:"6:03", url:"https://www.youtube.com/watch?v=8KWf_-ofYgI&t=1s" },
      { t:"Baby Be Mine",                           l:"4:21", url:"https://www.youtube.com/watch?v=COSMzAASQj4" },
      { t:"The Girl Is Mine (with Paul McCartney)", l:"3:42", url:"https://www.youtube.com/watch?v=SX5vM6F57_E" },
      { t:"Thriller",                               l:"5:57", main:true, url:"https://www.youtube.com/watch?v=BIBpeA1szPM" },
      { t:"Beat It",                                l:"4:58", url:"https://www.youtube.com/watch?v=oRdxUFDoQe0" },
      { t:"Billie Jean",                            l:"4:55", url:"https://www.youtube.com/watch?v=Zi_XLOBDo_Y" },
      { t:"Human Nature",                           l:"4:06", url:"https://www.youtube.com/watch?v=oqLpko9Gprs&t=1s" },
      { t:"P.Y.T. (Pretty Young Thing)",            l:"3:59", url:"https://www.youtube.com/watch?v=y32ejtuxSjM" },
      { t:"The Lady In My Life",                    l:"5:00", url:"https://www.youtube.com/watch?v=Eqcw7tLnrd8" }
    ] },  
  { id:"rosie", title:"rosie", artist:"로제", year:2024, genre:"Pop",
    cover:"image/rosie.webp", colors:["#A90019","#A47752"],
    desc:"rosie는 2024년 발매된 로제(ROSÉ)의 첫 번째 정규 솔로 앨범으로, 아티스트로서의 음악적 역량과 인간적인 내면을 깊이 있게 담아낸 작품이다. 로제가 직접 작사·작곡에 참여해 사랑과 이별, 상처와 혼란 등 솔직하고 개인적인 감정들을 섬세하게 표현했다. \n 브루노 마스와 함께한 'APT.'를 비롯해 'toxic till the end', 'number one girl' 등 팝을 기반으로 한 다채로운 트랙들이 수록되어 있으며, 특유의 감성적인 보컬과 진솔한 가사가 돋보인다.",
    tracks:[
      { t:"number one girl",   l:"3:37", url:"https://youtu.be/pZ1NdE69VTs?si=qNjmGRlUJO58fNOF" },
      { t:"3am", l:"2:35", url:"https://youtu.be/OzdJFXyO8ts?si=g5C7BVZ5LIn0RmPZ" },
      { t:"two years", l:"2:48", url:"https://youtu.be/lktucPDH5IY?si=yL0TgOk6t1MaouuZ" },
      { t:"toxic till the end", l:"2:37", main:true, url:"https://youtu.be/eA0lHNZ1KCA?si=A2V1o1IsDllNQ3TT" },
      { t:"drinks or coffee", l:"2:14", url:"https://youtu.be/PFDO5OZO61Y?si=H_kTJzyKd4mbwSLX" },
      { t:"APT.", l:"2:50", url:"https://youtu.be/ekr2nIex040?si=H2FOeOxpMVSBW3tj" },
      { t:"gameboy", l:"2:47", url:"https://youtu.be/JwKOLJl5oRM?si=Ie0AUHZ4jHBImQci" },
      { t:"stay a little longer", l:"4:07", url:"https://youtu.be/vHvOYQ0hbBA?si=liL1UKcKXYjDBm9T" },
      { t:"not the same", l:"3:05", url:"https://youtu.be/IKqVcaVrMGs?si=1aomiIftragH8AzL" },
      { t:"call it the end", l:"2:22", url:"https://youtu.be/nOo3a2tT1LQ?si=woXphlxrhlI-Q200" },
      { t:"too bad for us", l:"3:57", url:"https://youtu.be/FQmgNCStzQM?si=NJZ8prXsJvjdDuF3" },
      { t:"dance all night", l:"3:35", url:"https://youtu.be/h7HP9aiIFfc?si=-49ECyASh7SU9QU9" }
    ] },
 { id:"hanroro", title:"HANRORO Best Tracks", artist:"한로로", year:2025, genre:"Indie Rock, Alternative",
    cover:"image/hanroro.webp", colors:["#1f3a52","#7fa6c9"],
    desc:"청춘의 불안과 위로를 노래하는 싱어송라이터 한로로의 대표곡 모음.\n담담하면서도 단단한 보컬과 서정적인 밴드 사운드가 어우러져 깊은 울림을 전한다.",
    tracks:[
      { t:"0+0",               l:"3:12", main:true, url:"https://www.youtube.com/watch?v=_Ngk-DCHfD0" },
      { t:"사랑하게 될 거야",  l:"2:45", url:"https://www.youtube.com/watch?v=h0KIWaUEIgQ" },
      { t:"입춘",              l:"4:08", url:"https://www.youtube.com/watch?v=pNi9PjmbUrI" },
      { t:"잔혹한 천사의 테제", l:"3:13", url:"https://www.youtube.com/watch?v=MFo78DzVtr8" },
      { t:"화해",              l:"3:41", url:"https://www.youtube.com/watch?v=Spm59x7Umbg" },
      { t:"생존법",            l:"3:37", url:"https://www.youtube.com/watch?v=puw1hdSnSX0" },
      { t:"시간을 달리네",     l:"3:56", url:"https://www.youtube.com/watch?v=tKERw3_ked0" },
      { t:"자처",              l:"4:32", url:"https://www.youtube.com/watch?v=JyoltvsJ9Fw" },
      { t:"정류장",            l:"4:12", url:"https://www.youtube.com/watch?v=4SrrieLwsOI" }
    ] }
  ,
{ id:"chandelier", title:"シャンデリア", artist:"back number", year:2015, genre:"J-Pop, Rock",
    cover:"image/chandelier.webp", colors:["#2a2118","#d8b56a"],
    desc:"シャンデリア(샹들리에)는 2015년 12월 발매된 back number의 다섯 번째 정규 앨범이다.\n드라마 '5→9 ~나를 사랑한 스님~' 주제가 'クリスマスソング', 'ヒロイン', 'SISTER', '手紙' 등 그해 히트곡을 모두 담았고, 밴드 최초로 빌보드 재팬 앨범 판매 차트 1위에 올랐다.\n짝사랑과 이별의 감정을 담담하게 그려내는 back number 특유의 가사가 가장 빛나는 앨범.",
    tracks:[
      { t:"SISTER",          l:"4:07", url:"https://www.youtube.com/watch?v=WOHXFNzfehs" },
      { t:"サイレン",         l:"3:19", url:"https://www.youtube.com/watch?v=V_CTnqX37yw" },
      { t:"ヒロイン",         l:"4:29", url:"https://www.youtube.com/watch?v=VPZK72W4Xxw" },
      { t:"僕は君の事が好きだけど君は僕を別に好きじゃないみたい", l:"4:47", url:"https://www.youtube.com/watch?v=2XdZIWXu9kM" },
      { t:"泡と羊",           l:"4:17", url:"https://www.youtube.com/watch?v=O3wu44M9d_o" },
      { t:"ミラーボールとシンデレラ", l:"3:01", url:"https://www.youtube.com/watch?v=wJKyoBQ_vY4" },
      { t:"クリスマスソング",  l:"5:39", main:true, url:"https://www.youtube.com/watch?v=7zBeQezaz4U" },
      { t:"助演女優症2",       l:"2:35", url:"https://www.youtube.com/watch?v=NTsvdtwu29M" },
      { t:"東京の夕焼け",      l:"3:44", url:"https://www.youtube.com/watch?v=DzpTqNbrXLc" },
      { t:"Liar",             l:"3:35", url:"https://www.youtube.com/watch?v=pD-SWTxd6Co" },
      { t:"アップルパイ",      l:"2:40", url:"https://www.youtube.com/watch?v=JTH5SNpxRJs" },
      { t:"手紙",             l:"4:30", url:"https://www.youtube.com/watch?v=woRV5VxJDkU" }
    ] },
  { id:"ibarelyknowher", title:"I Barely Know Her", artist:"sombr", year:2025, genre:"Pop, Indie Rock",
    cover:"image/sombr.webp", colors:["#0b2a4a","#4aa3c9"],
    desc:"2025년 8월 발매된 싱어송라이터 sombr (솜버)의 첫번째 정규 앨범으로, 깊은 관계를 맺었던 상대를 문득 낯설게 느끼는 순간의 공허함과 회한을 담은 작품이다.\n프로듀서 토니 버그 (Tony Berg)와의 협업 아래 1980년대 뉴 웨이브 감성을 현대적인 인디 록과 얼터너티브 팝으로 세련되게 풀어냈다.\n글로벌 차트를 강타한 'back to friends'와 'undressed'를 비롯해 '12 to 12', 'we never dated'까지 sombr 특유의 호소력 짙은 보컬과 서정적인 멜로디가 돋보인다.",   // ★ 여기에 음반 설명글 입력 (줄바꿈 = \n)
    tracks:[
      { t:"crushing",                       l:"3:28", url:"https://www.youtube.com/watch?v=UcWlFipBZR8&list=PLS2CB7XSblwEBNOh6kii1MWDNh5X4UsFP&index=1" },
      { t:"12 to 12",                       l:"4:02", url:"https://www.youtube.com/watch?v=cZgUiR31m-Y&list=PLS2CB7XSblwEBNOh6kii1MWDNh5X4UsFP&index=2" },
      { t:"i wish i knew how to quit you",  l:"3:52", url:"https://www.youtube.com/watch?v=9OcazSP6Hco&list=PLS2CB7XSblwEBNOh6kii1MWDNh5X4UsFP&index=3" },
      { t:"back to friends",                l:"3:22", main:true, url:"https://www.youtube.com/watch?v=c8zq4kAn_O0&list=PLS2CB7XSblwEBNOh6kii1MWDNh5X4UsFP&index=4" },
      { t:"canal street",                   l:"5:02", url:"https://www.youtube.com/watch?v=tWbUo9IHYqA&list=PLS2CB7XSblwEBNOh6kii1MWDNh5X4UsFP&index=5" },
      { t:"dime",                           l:"3:45", url:"https://www.youtube.com/watch?v=kCKEGleSiQQ&list=PLS2CB7XSblwEBNOh6kii1MWDNh5X4UsFP&index=6" },
      { t:"undressed",                      l:"3:17", url:"https://www.youtube.com/watch?v=z0wT6CrEGYg&list=PLS2CB7XSblwEBNOh6kii1MWDNh5X4UsFP&index=7" },
      { t:"come closer",                    l:"3:14",  url:"https://www.youtube.com/watch?v=YCrjzoA3n6Q&list=PLS2CB7XSblwEBNOh6kii1MWDNh5X4UsFP&index=8" },
      { t:"we never dated",                 l:"3:20", url:"https://www.youtube.com/watch?v=2ZQka-QMzxk&list=PLS2CB7XSblwEBNOh6kii1MWDNh5X4UsFP&index=9" },
      { t:"under the mat",                  l:"4:44", url:"https://www.youtube.com/watch?v=cTHsxngErx0&list=PLS2CB7XSblwEBNOh6kii1MWDNh5X4UsFP&index=10" }
    ] },
 { id:"apartment", title:"APARTMENT", artist:"카더가든", year:2017, genre:"Indie, R&B, Alternative",
    cover:"image/apartment.webp", colors:["#3b4a3f","#c9b79c"],
    desc:"APARTMENT는 2017년 12월 발매된 카더가든의 정규 1집이다.\n혁오의 오혁이 참여한 '섬으로 가요', 선우정아와 함께한 'Lost 2', O3ohn이 참여한 'Beyond' 등 11곡이 수록되어 있다.\n낯선 곳에서 하루를 마무리하며 그리운 사람을 떠올리는 'Home Sweet Home'처럼, 쓸쓸하지만 따뜻한 감성과 카더가든 특유의 짙은 보컬이 돋보인다.",
    tracks:[
      { t:"섬으로 가요 (feat. 오혁)",    l:"3:16", url:"https://www.youtube.com/watch?v=m7uyly7ydFo" },
      { t:"그저 그런 날",                l:"2:47", url:"https://www.youtube.com/watch?v=nXCKure-wzA" },
      { t:"Lost 2 (feat. 선우정아)",     l:"4:06", url:"https://www.youtube.com/watch?v=vt8hgbEOtVM" },
      { t:"Home Sweet Home",            l:"3:26", main:true, url:"https://www.youtube.com/watch?v=MV9kclfajk8" },
      { t:"444",                        l:"2:03", url:"https://www.youtube.com/watch?v=fAeVFgsLMGo" },
      { t:"젊은 꿈",                     l:"3:47", url:"https://www.youtube.com/watch?v=b1MLGqAmzMg" },
      { t:"Beyond (feat. O3ohn)",       l:"3:49", url:"https://www.youtube.com/watch?v=M3ytEz_oCa0" },
      { t:"갈게",                        l:"3:05", url:"https://www.youtube.com/watch?v=YCt6BKUVOJk" },
      { t:"Blue Blue",                  l:"3:15", url:"https://www.youtube.com/watch?v=k5HghoaG8MA" },
      { t:"Mother",                     l:"3:27", url:"https://www.youtube.com/watch?v=fPyBy5KIfMo" },
      { t:"Together",                   l:"3:57", url:"https://www.youtube.com/watch?v=VO2oUX9XAmo" }
    ] }
];

/* ===== 만든 사람 (맨 아래 카드) =====
   name: 이름 / role: 맡은 일 / img: 사진 경로 (비우면 이름 첫 글자가 들어간 원)
   한 명 추가하려면 { ... } 한 줄을 복사해서 붙여넣으면됨. */
const team = [
 docs/issue-5
  { name:"신현빈", role:"웹 디자인, Js CSS 코드, 음원 및 앨범 추가", img:"" },
  { name:"김성민", role:"js, css 디자인", img:"" },
  { name:"이여진", role:"Js 코드, 음원 및 앨범 추가, README 작성", img:"image/yj_profile.jpg" },
  { name:"강태원", role:"맡은 일을 추가하시오", img:"" },
  { name:"홍현근", role:"맡은 일을 추가하시오", img:"" }
 main
];
