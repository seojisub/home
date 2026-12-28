// 세탁 라벨 여섯 장. 글은 무료 PDF 1장(실제 대화와 맞춘 판, 2026-12-28)을 따르고, 누르는 자리만 웹에 맞게 더했습니다.
import scene,{SYM} from './laundry-scene.js';
const ic=n=>`<svg viewBox="0 0 100 100" aria-hidden="true">${SYM[n].d.map(d=>`<path d="${d}"/>`).join('')}${SYM[n].t?`<text x="50" y="${SYM[n].y||62}">${SYM[n].t}</text>`:''}</svg>`;
const me=t=>`<div class="me">${t}</div>`,cl=t=>`<div class="cl">${t}</div>`;
// 그날 보낸 사진. 자르지 않고 그대로 싣고, 누르면 크게 열립니다.
const ph=(n,c,a)=>`<figure class="photo"><button data-zoom aria-label="${c} 사진 크게 보기"><img ${n?'loading="lazy" ':''}src="ch/img2/photo${n}.jpg" width="1600" height="1223" alt="${a}"></button><figcaption>${c}</figcaption></figure>`;
export default {sub:'사진 한 장으로 묻는 생활',scene,show:(n,i)=>n===1&&i===0,secs:[
{t:'빨래로 시작하겠습니다',html:`<div class="open"><p>제가 쓰고 있는 책 『클로드 Max, Max로 활용하기』의 첫 장을 먼저 꺼내 무료로 나눕니다. 초등교사인 제가 클로드에게 보낸 사진과 말, 받은 답, 틀렸던 것을 그대로 실었습니다.</p>
<div class="need"><p class="need-t">오늘 준비할 것</p><ul><li>휴대폰 하나</li><li>클로드 계정 하나</li><li>옷장에서 꺼낸 옷 한 벌</li></ul></div>
<p class="small tight">사진을 보내고 묻는 것은 무료 요금제로도 됩니다. 쓸 수 있는 양만 다릅니다.</p></div>
<h2>빨래로<br>시작하겠습니다</h2>
<p>이 책은 뒤로 가면 3D 게임도 만들고 두 발로 걷는 로봇도 설계합니다. 그래도 첫 부탁은 이런 것이 좋습니다. 따로 배울 것이 없고, 답이 맞는지 그 자리에서 확인할 수 있기 때문입니다. 라벨이 제 손에 있으니까요.</p>
<p>12월 21일 밤, 겨울 패딩을 집에서 빨려고 했습니다. 뒤집어 빤 다음 건조기를 돌려도 되는지 물었습니다. 그다음부터 대화가 점점 짧아집니다.</p>
${me('이거 써도 돼?')}
<p>받아 둔 세제를 찍어 함께 보냈습니다.</p>
${ph(0,'그날 보낸 사진 1. 세제 상자 뒷면','손에 든 세제 상자 뒷면을 찍은 사진')}
${cl('네, 써도 돼요. 중성 액체세제이고 섬유유연제 성분이 없어서 다운에 무리가 없어요.')}
${me('뒤집어서 빨아야 돼?')}${me('이것도 같이 빨아도 돼?')}
<p>옷 안쪽 라벨을 찍어 함께 보냈습니다.</p>
${ph(1,'사진 2. 카키색 옷의 라벨','카키색 옷 안쪽의 세탁 라벨 사진')}
${cl('네, 같이 빠셔도 돼요.')}
<p>그다음에는 라벨 사진 세 장을 한꺼번에 보냈습니다. 무엇이 궁금한지는 제대로 적지 않았습니다.</p>
${ph(2,'사진 3. 다운 패딩','다운 패딩 안쪽의 세탁 라벨 사진')}${ph(3,'사진 4. 네이비 재킷','네이비 재킷 안쪽의 세탁 라벨 사진')}${ph(4,'사진 5. 면 100% 옷','면 100% 옷 안쪽의 세탁 라벨 사진')}
<p>클로드는 앞의 흐름으로 알아들었습니다. 상표 이름만 가리고 옮깁니다.</p>
${cl('세 벌 중 ○○만 건조기에 넣으면 안 돼요.')}
<p>그 아래에 옷마다 답이 이어졌습니다. 그다음 두 장은 글자 없이 사진만 보냈습니다.</p>
${ph(5,'사진 6. 사진 5와 같은 상표의 패딩','패딩 안쪽의 긴 세탁 라벨 사진')}
${cl('이 ○○ 패딩은 건조기 저온이 가능해요. 다만 혼자 따로 빠셔야 해요.')}
${ph(6,'사진 7. 검은 플리스','검은 플리스 안쪽의 세탁 라벨 사진')}
${cl('이 검은 플리스는 세탁기는 되는데 건조기는 안 돼요. 라벨에 건조기 금지 표시가 있어요.')}
<p>답은 5초에서 13초 만에 왔습니다.</p>
<p><b>잘 물어서 된 일이 아닙니다.</b> 앞에서 빨래 이야기를 하고 있었고, 사진에 답이 다 들어 있었습니다. 처음부터 말을 잘 다듬을 필요는 없습니다.</p>
<p class="acts" data-g><button data-act="wash" aria-pressed="false">세탁기 돌리기</button><button data-act="dry" aria-pressed="false">건조기 돌리기</button></p>`},

{t:'그림 다섯 개를 눌러 보기',html:`<h2><span class="n">1</span>그림 다섯 개를<br>눌러 보세요</h2>
<p>라벨 그림은 봐도 모를 때가 많습니다. 사진 3의 다운 패딩 라벨입니다.</p>
<figure><img src="ch/img2/lab2.jpg" width="720" height="298" alt="다운 패딩 안쪽 라벨의 세탁 그림 다섯 개"><figcaption>앞에 실은 사진에서 그림이 있는 줄만 크게 보았습니다</figcaption></figure>
<p class="acts sym" data-g>${[['wash','물세탁 그림'],['bleach','세모 그림'],['tumble','네모 안 동그라미 그림'],['iron','다리미 그림'],['dc','동그라미 F 그림']].map(([n,a])=>`<button data-act="sym-${n}" aria-label="${a}" aria-pressed="false">${ic(n)}</button>`).join('')}</p>
<p class="lock" id="symt" role="status">그림을 누르면 뜻이 나옵니다.</p>
<h3>맞는지 보는 법</h3>
<p>어렵지 않습니다. 이 라벨처럼 그림 아래에 글로도 적혀 있는 것이 많습니다. 여기에는 찬물에 약하게 빨고, 낮은 온도로 건조하고, 다리지 말라고 적혀 있습니다. 클로드의 답을 그 글자와 맞대어 보면 됩니다.</p>
<p>건조기는 한 번 돌리면 되돌릴 수 없습니다. <b>누르기 전에 라벨을 한 번 더 봅니다.</b></p>`},

{t:'여섯 장, 여섯 가지 답',html:`<h2><span class="n">2</span>여섯 장,<br>여섯 가지 답</h2>
<p>네모 안의 동그라미가 건조기, X는 금지입니다. 건조기에 넣어도 되는 옷은 어느 것일까요? 짐작한 다음 라벨을 눌러 보세요.</p>
<div class="pick labs"><p class="lock" id="labt" role="status">라벨을 누르면 그날 받은 답이 나옵니다.</p><button data-act="lab0" aria-pressed="false"><img src="ch/img2/lab1.jpg" width="720" height="298" alt="카키색 옷 라벨 사진"><b>카키색 옷</b></button><button data-act="lab1" aria-pressed="false"><img src="ch/img2/lab2.jpg" width="720" height="298" alt="다운 패딩 라벨 사진"><b>다운 패딩</b></button><button data-act="lab2" aria-pressed="false"><img src="ch/img2/lab3.jpg" width="720" height="298" alt="네이비 재킷 라벨 사진"><b>네이비 재킷</b></button><button data-act="lab3" aria-pressed="false"><img src="ch/img2/lab4.jpg" width="720" height="298" alt="면 100% 옷 라벨 사진"><b>면 100% 옷</b></button><button data-act="lab4" aria-pressed="false"><img src="ch/img2/lab5.jpg" width="720" height="298" alt="같은 상표의 패딩 라벨 사진"><b>같은 상표의 패딩</b></button><button data-act="lab5" aria-pressed="false"><img src="ch/img2/lab6.jpg" width="720" height="298" alt="검은 플리스 라벨 사진"><b>검은 플리스</b></button></div>
<p class="small">앞에 실은 라벨 사진에서 그림이 있는 줄만 크게 보았습니다. 책 위의 옷은 설명하려고 만든 모형입니다.</p>`},

{t:'상표가 아니라 옷마다',html:`<h2><span class="n">3</span>상표가 아니라<br>옷마다</h2>
<p>넷째 면 옷과 다섯째 패딩은 같은 상표입니다. 어디서 말릴지 골라 보세요.</p>
<div><p class="acts" data-g><b>면 100% 옷</b><button data-act="l-dry" aria-pressed="false">건조기</button><button data-act="l-line" aria-pressed="false">빨랫줄</button></p>
<p class="acts" data-g><b>패딩</b><button data-act="r-dry" aria-pressed="false">건조기</button><button data-act="r-line" aria-pressed="false">빨랫줄</button></p></div>
<p class="lock" id="drt" role="status">두 벌 모두 골라 보세요.</p>
<p>면으로 된 옷은 건조기 금지, 패딩은 낮은 온도로 된다고 했습니다. 상표가 아니라 <b>옷마다</b> 다릅니다. 그러니 라벨은 옷마다 찍어야 합니다.</p>
<p>새벽에 “건조하면 안 되는 옷은”이라고 다시 물었을 때는 사진을 새로 보내지 않아도 됐습니다. 앞에서 본 라벨을 기억하고 두 벌을 짚어 주었습니다.</p>`},

{t:'오늘 해 보기',html:`<h2><span class="n">4</span>오늘 해 보기</h2>
<p>옷장에서 옷 한 벌만 꺼내 오세요.</p>
<ol class="steps"><li>옷 안쪽 라벨을 휴대폰으로 찍습니다. 한 벌에 한 장, 글자가 다 들어오게 찍습니다.</li><li>클로드 앱을 열고 그 사진을 붙입니다.</li><li><b>“이거 건조기 돌려도 돼?”</b>라고 묻습니다. 더 붙일 말은 없습니다.</li><li>답을 라벨의 글자와 맞대어 봅니다.</li><li>모르는 그림이 있으면 “세모 그림은 무슨 뜻이야?”처럼 하나만 더 묻습니다.</li></ol>
<p>여기까지 하셨으면 이 책에서 가장 많이 쓰는 방법을 해 보신 것입니다. <b>보여 주고, 묻고, 확인하는 것</b>입니다. 뒤의 장들은 보여 주는 것이 공문이 되고, 회의 기록이 되고, 게임 화면이 될 뿐입니다.</p>
<p>빨래가 여러 벌이면 이렇게 부탁합니다. 사진을 붙이고 빈칸만 바꾸세요.</p>
<div class="prompt" data-l="보낼 사진">
<p class="p-t">요청문 1 · 사진으로 묻기</p>
<p>사진은 <i>【옷 안쪽 라벨 세 장】</i>이야. 옷마다 표로 정리해 줘.</p>
<p>| 옷 | 물 온도 | 건조기 | 다림질 | 조심할 것 |</p>
<p>- 사진에서 안 보이는 표시는 짐작하지 말고 '안 보임'이라고 써 줘.<br>
- 같이 빨아도 되는 것끼리 묶어 줘.<br>
- 되돌릴 수 없는 실수가 될 만한 것부터 맨 위에 적어 줘.</p>
</div>`},

{t:'이 요청문을 넣어 보니',html:`<h2><span class="n">5</span>이 요청문을<br>넣어 보니</h2>
<p>독자에게 드리기 전에 시험했습니다. 이 글의 편집을 도운 클로드가 앞의 라벨 세 장과 요청문만 새로 받아 답했습니다.</p>
<table><tr><th>옷</th><th>물</th><th>건조기</th><th>다림질</th></tr><tr><td>면 100% 옷</td><td>30℃ 이하</td><td><b>금지</b></td><td>낮은 온도, 스팀 금지</td></tr><tr><td>다운 패딩</td><td>30℃ 이하 찬물</td><td>낮은 온도</td><td><b>금지</b></td></tr><tr><td>네이비 재킷</td><td>30℃</td><td>낮은 온도</td><td>낮은 온도</td></tr></table>
<p>맨 위에는 되돌릴 수 없는 실수가 올라왔습니다.</p>
${cl('건조기 금지 표시가 있어요. 면은 줄어들면 되돌리기 어려워요.')}
<p>못 본 것도 적어 주었습니다. 면 옷은 라벨 아래쪽이 잘려 있었습니다.</p>
${cl('그 부분을 한 장 더 찍어 주면 나머지 주의 사항도 채워 줄게요.')}
<p class="small">2026년 12월 28일 시험. 표는 받은 답을 줄여 옮겼습니다. 라벨과 맞대어 보니 모두 맞았습니다. 같은 요청문이라도 답은 매번 조금씩 다릅니다.</p>`},

{t:'숫자 두 개만 던지기',html:`<h2><span class="n">6</span>숫자 두 개만<br>던지기</h2>
<p>빨래가 아니어도 됩니다. 저는 같은 방법으로 이런 것들을 물었습니다.</p>
<p>11월에는 길 위에서 이렇게 물었습니다.</p>
${me('목포까지 293킬로 달려야 되는데 테슬라 주행거리가 287이면 현실적으로 완주 가능해?')}
<p>급하게 친 말이지만 필요한 숫자 두 개가 다 들어 있습니다. 정말 갈 수 있을지 직접 달려 보세요.</p>
<p class="acts"><button data-act="drive">출발하기</button><button data-act="charge" id="chg" hidden>충전하고 다시 가기</button></p>
<p class="big num" id="km" role="status">0km</p>
<p class="bat" aria-hidden="true"><i id="bat"></i></p>
<p class="small" id="kmt">겨울에 실제로 가는 거리를 240킬로미터쯤으로 두고 만든 모형입니다.</p>
<p>결론이 먼저 나왔습니다.</p>
${cl('그대로 가면 어렵습니다')}
<p>제 차가 몇 년식인지 알고 있어서, 겨울에는 실제로 230에서 250킬로미터쯤 간다고 계산해 주었습니다. 미리 알려 둔 것이 이럴 때 쓰입니다.</p>
<p>운전 중이라면 이런 글은 휴게소에 세우고 치셔야 합니다.</p>`},

{t:'묻지 않은 것을 알려 줄 때',html:`<h2><span class="n">7</span>묻지 않은 것을<br>알려 줄 때</h2>
<p>중고 휴대폰을 보다가 요금에 관한 것을 물은 적이 있습니다. 매물 화면을 함께 보냈습니다. 질문에 답한 뒤 클로드가 다른 것을 짚었습니다.</p>
<p>책 위의 화면에서 이상한 곳 세 군데를 짚어 보세요.</p>
<div class="pick" data-multi><button data-act="odd0" aria-pressed="false">화면 속 글자</button><button data-act="odd1" aria-pressed="false">값</button><button data-act="odd2" aria-pressed="false">판매자의 점수</button></div>
<p class="lock" id="oddt" role="status">아직 하나도 못 찾았습니다.</p>
<p class="small">매물 화면은 설명하려고 새로 만든 것입니다.</p>
<p>클로드는 물건 옆에 쪽지를 써 놓고 찍은 사진을 달라고 해 보라고 했습니다.</p>
<p>화면을 통째로 보내면 제가 묻지 않은 곳까지 봅니다. 물건을 살 때는 상품 이름만 말하지 말고 <b>화면을 보내는 편이</b> 낫습니다.</p>`},

{t:'살 때 묻는 네 가지',html:`<h2><span class="n">8</span>살 때 묻는<br>네 가지</h2>
<p>12월에 카메라가 달린 안경을 살 때는 장바구니 화면을 보내고 하나씩 물었습니다. 하나씩 눌러 보세요.</p>
<div class="pick"><button data-act="q0" aria-pressed="false">이 값이 괜찮은지</button><button data-act="q1" aria-pressed="false">비싼 선택지가 필요한지</button><button data-act="q2" aria-pressed="false">돌려보낼 수 있는지</button><button data-act="q3" aria-pressed="false">나누어 낼 수 있는지</button></div>
<p class="lock" id="qt" role="status">누르면 그날 받은 답이 나옵니다.</p>
<p>결제 화면은 보내지 않는 것이 좋습니다. 카드 번호 몇 자리가 보입니다.</p>
<div class="prompt" data-l="물건|쓰는 곳|예산">
<p class="p-t">요청문 2 · 사기 전에 묻기</p>
<p>첨부한 화면은 내가 사려는 <i>【물건】</i>이야. 쓰는 곳은 <i>【실내와 차 안】</i>, 예산은 <i>【○○만 원】</i>.</p>
<p>1. 지금 실제로 살 수 있는 값인지, 다른 곳과 견주면 어떤지. 확인한 날짜도.<br>
2. 더 비싼 선택지가 나에게 정말 필요한지.<br>
3. 돌려보낼 수 있는 조건. 화면에 없으면 없다고.<br>
4. 이 화면에서 이상해 보이는 점.</p>
<p>사야 할 까닭과 안 사도 될 까닭을 같은 개수로 적어 줘.</p>
</div>`},

{t:'옛날 가격',html:`<h2><span class="n">9</span>옛날 가격</h2>
<p>1월에 부산에서 후쿠오카로 다녀오는 가장 싼 비행기 표를 물었더니 22만 6,803원이라고 했습니다. 엿새 전에 검색된 값이라 다시 확인해 보겠다는 말이 붙어 있었습니다.</p>
<p class="acts"><button data-act="again">확인한 뒤의 답 보기</button></p>
<div id="agn" hidden>${cl('아까 말씀드린 22만~24만 원대 표는 이제 그 가격에 없어요.')}</div>
<p>항공사 홈페이지에서 그날 살 수 있는 값은 25만 2,800원이었습니다. 앞의 것은 비교 사이트에 남아 있던 값이었습니다.</p>
<p>값을 물을 때는 <b>“지금 실제로 살 수 있는 값인지”</b>를 꼭 붙입니다.</p>`},

{t:'몸에 관한 것',html:`<h2><span class="n">10</span>몸에 관한 것</h2>
<p>자전거 타는 옆모습 사진을 보내고 자세를 봐 달라고 한 적이 있습니다.</p>
${me('라이딩 자세 분석해 줘, 각도 그어서')}
<p class="acts" data-g><button data-act="pose0" aria-pressed="true">사진 그대로</button><button data-act="pose1" aria-pressed="false">각도 그어서</button></p>
<p>“각도 그어서”라는 말 덕분에 긴 설명 대신 사진 위에 선과 각도가 그려져 왔습니다. 클로드는 사진 한 장으로 잰 값이라 5도쯤 틀릴 수 있고, 안장 높이는 이 사진으로 판단할 수 없다고 했습니다.</p>
<p>몸에 관한 것은 참고로만 씁니다. 약은 약사에게, 아픈 것은 병원에 묻습니다. 클로드에게는 <b>병원에 가서 뭐라고 물어볼지</b>를 부탁하는 쪽이 좋습니다.</p>`},

{t:'옷차림과 기차역',html:`<h2><span class="n">11</span>옷차림과 기차역</h2>
<p>새벽 기차를 타기 전날에는 듀엣과 통화하며 옷을 골랐습니다. 듀엣은 하나로 이어지는 대화방에서 일을 맡기는 클로드의 앱이고, 프로 요금제부터 쓸 수 있습니다.</p>
<p>받아쓰기는 옷 이름을 도무지 못 알아듣습니다. 넥워머도, 상표 이름도 엉뚱한 말로 적혔습니다. 그래도 클로드는 무슨 옷인지 알아맞혔고, 새벽에 챙길 것을 묻자 전날 정한 옷을 그대로 읽어 주었습니다.</p>
<p class="acts"><button data-act="wear1">알아맞힌 옷 보기</button></p>
<p>내려서 갈 길은 그림으로 받았습니다. 몇 시에 어디서 갈아타는지가 한 장에 들어 있으면 글보다 보기 편합니다.</p>
<figure class="tall"><img loading="lazy" src="ch/img2/route.jpg" width="675" height="608" alt="용산역에서 호텔까지 갈아타는 시각을 적은 동선 그림"><figcaption>그날 받은 동선 그림의 윗부분. 행사 이름은 지웠습니다</figcaption></figure>
<p>다만 이날 클로드는 지하철 정거장 수를 하나 틀렸고, 기차 시각은 더 크게 틀렸습니다. 그 이야기는 책의 5장에 있습니다.</p>`},

{t:'가져가실 세 가지',html:`<h2>이 장에서 가져가실<br>세 가지</h2>
<ul class="rule"><li><b>길게 쓰지 않아도 됩니다.</b> 사진이 말을 대신합니다.</li><li><b>화면은 통째로 보냅니다.</b> 묻지 않은 것까지 봐 줍니다. 카드 번호가 보이는 화면만 빼고요.</li><li><b>되돌릴 수 없는 일 앞에서는 내가 확인합니다.</b> 건조기도, 결제도, 기차 시각도 그렇습니다.</li></ul>
<h3>다음 이야기가 궁금하시다면</h3>
<p>이 글은 책의 1장입니다. 다음 장에서는 사진 대신 목소리로 말을 겁니다. 이런 장이 이어집니다.</p>
<ul class="rule"><li>일본어로 떠들다가 찾은 2년 전 메일</li><li>“지금도 별로인데”</li><li>기차를 놓칠 뻔한 날</li><li>공문 첨부 열두 개</li><li>우리 동네를 3D 게임으로 만들기</li></ul>
<p class="small">차례는 쓰면서 바뀔 수 있습니다.</p>
<div class="next"><a class="bt" href="https://seojisub.github.io/home/say/#ex-laundry">이날의 요청문 예시 보기</a><button class="bt o" data-toc>차례 보기</button></div><p class="small">책이 나오면 인스타그램 <a href="https://www.instagram.com/seojisub/">@seojisub</a>에서 알려 드리겠습니다.</p><div class="info"><h3>만든 사람</h3>
<p>글 서지섭. 초등교사.</p>
<p>네이버 블로그 <a href="https://blog.naver.com/seojisub">blog.naver.com/seojisub</a><br>인스타그램 <a href="https://www.instagram.com/seojisub/">@seojisub</a></p>
<h3>이 글을 만든 방법</h3>
<p class="ai">초안과 편집에 클로드의 도움을 받았습니다.</p>
<p>세제와 라벨 사진 일곱 장은 그날 보낸 실제 사진이고, 자르지 않고 실었습니다. 그림만 크게 본 사진은 그 사진에서 잘라 바로 세웠습니다. 말풍선은 실제 대화에서 가져왔습니다. 제 말은 말끝과 오타를 다듬었습니다. 클로드의 답은 고치지 않고 상표 이름만 ○○로 가렸습니다.</p>
<p>책 위의 입체 장면은 설명하려고 새로 만든 모형입니다.</p>
<h3>확인한 자료</h3>
<p>요금제와 사진 올리기: 클로드 공식 요금 안내와 도움말, 2026년 12월 28일. 값과 시각은 물어본 날의 것입니다.</p>
<p class="small">이 글은 개인이 쓴 것으로 클로드를 만든 앤트로픽과 관계가 없습니다. 화면과 기능은 바뀔 수 있습니다.</p></div>`},
]};
