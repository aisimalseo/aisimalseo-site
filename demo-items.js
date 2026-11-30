/* 데모 상품 모음 견본(261130, AI 시말서 실전 3편 촬영용) — 실제 판매 상품·링크 아님 */
(function () {
  'use strict';
  var CATS = [
    { key: 'kitchen', label: '주방', color: '#FFE9D6', ink: '#C2611F', names: ['스테인리스 텀블러', '실리콘 주걱', '밀폐 반찬통 세트', '원목 도마', '전기 주전자', '계량컵', '머그컵 2개', '냄비 받침', '수저 세트', '물병 1L', '양념통 4개', '키친타월 걸이', '설거지 솔', '프라이팬 28cm', '과일 칼', '보온 도시락', '커피 드리퍼', '유리 물컵'] },
    { key: 'bath', label: '욕실', color: '#DFF1FF', ink: '#2F78B5', names: ['극세사 수건', '칫솔 꽂이', '샤워 헤드', '비누 받침', '욕실 매트', '수건 걸이', '디스펜서 2개', '샤워 커튼', '면봉 통', '목욕 의자', '욕실 선반', '때수건', '헤어 캡', '거울 습기 제거제', '세면대 마개', '변기 솔', '손톱깎이', '발 매트'] },
    { key: 'storage', label: '수납', color: '#E9F5E1', ink: '#4E8A2E', names: ['접이식 수납함', '옷걸이 20개', '서랍 정리함', '진공 압축팩', '신발 정리대', '케이블 정리함', '이동식 선반', '모자 걸이', '벨트 걸이', '리빙 박스', '벽걸이 훅', '문걸이 수납', '양말 정리함', '틈새 수납장', '바구니 3개', '가방 걸이', '이불 정리함', '책 받침대'] },
    { key: 'desk', label: '문구', color: '#FFF6CC', ink: '#A88400', names: ['젤 펜 5개', '스프링 노트', '포스트잇', '형광펜 세트', '연필꽂이', '데스크 매트', '스테이플러', '파일 폴더', '마스킹 테이프', '지우개 3개', '자 30cm', '클립 통', '독서대', '메모 보드', '라벨 스티커', '샤프 0.5', '수첩', '북엔드'] },
    { key: 'digital', label: '전자소품', color: '#EEE7FF', ink: '#6A4BC4', names: ['충전 케이블', '멀티탭 4구', '보조배터리', '무선 마우스', '거치대', '이어폰 파우치', 'USB 허브', '탁상 시계', '미니 선풍기', '무드등', '키보드 덮개', '충전기 20W', '휴대폰 링', '스마트 태그', '블루투스 스피커', '웹캠 덮개', '케이블 클립', '노트북 받침'] },
    { key: 'pet', label: '반려용품', color: '#FFE3EC', ink: '#C23D6B', names: ['밥그릇 세트', '산책 줄', '빗', '장난감 공', '방석', '물병', '간식 통', '배변 봉투', '발톱깎이', '쿠션 집', '스크래처', '목줄', '이동 가방', '털 제거기', '급수기', '노즈워크 매트', '샴푸', '터그 장난감'] },
    { key: 'clean', label: '청소', color: '#E3F6F3', ink: '#1F8A7A', names: ['밀대 걸레', '먼지떨이', '고무장갑', '창문 닦이', '먼지 롤러', '분무기', '수세미 5개', '빗자루 세트', '극세사 행주', '배수구 망', '정리 바구니', '물걸레 패드', '틈새 솔', '쓰레받기', '청소포 30매', '휴지통', '분리수거함', '장갑 걸이'] },
    { key: 'laundry', label: '세탁', color: '#F1ECE4', ink: '#8A6A3B', names: ['빨래 바구니', '건조대', '세탁망 3개', '집게 20개', '다림판', '보풀 제거기', '옷솔', '세탁 세제 통', '양말 건조대', '세탁 볼', '섬유 탈취제', '옷 커버', '얼룩 제거 펜', '빨래 집게 걸이', '접이식 건조대', '세탁실 선반', '니트 건조망', '수건 접기 판'] },
    { key: 'kids', label: '아이용품', color: '#FFF0E0', ink: '#D9822B', names: ['색연필 24색', '스케치북', '블록 세트', '퍼즐 100피스', '스티커북', '물통', '실내화', '연필 세트', '크레파스', '그림책 받침', '이름 스티커', '보온 물병', '우산', '장난감 정리함', '미니 의자', '손수건 3장', '놀이 매트', '도시락 가방'] }
  ];
  var ICON = {
    clean: '<path d="M50 20v38" stroke="INK" stroke-width="5"/><path d="M32 58h36l4 20H28z" fill="none" stroke="INK" stroke-width="5" stroke-linejoin="round"/>',
    laundry: '<path d="M28 34l12-10h20l12 10-8 8v34H36V42z" fill="none" stroke="INK" stroke-width="5" stroke-linejoin="round"/>',
    kids: '<circle cx="50" cy="50" r="24" fill="none" stroke="INK" stroke-width="5"/><circle cx="42" cy="46" r="3" fill="INK"/><circle cx="58" cy="46" r="3" fill="INK"/><path d="M40 58q10 8 20 0" fill="none" stroke="INK" stroke-width="4"/>',
    kitchen: '<path d="M30 24h40l-4 52H34z" fill="none" stroke="INK" stroke-width="5" stroke-linejoin="round"/><path d="M70 36h8a8 8 0 0 1 0 16h-9" fill="none" stroke="INK" stroke-width="5"/>',
    bath: '<rect x="26" y="40" width="48" height="34" rx="8" fill="none" stroke="INK" stroke-width="5"/><path d="M36 40v-8a14 14 0 0 1 28 0" fill="none" stroke="INK" stroke-width="5"/><circle cx="40" cy="57" r="3" fill="INK"/><circle cx="60" cy="57" r="3" fill="INK"/>',
    storage: '<rect x="24" y="34" width="52" height="40" rx="4" fill="none" stroke="INK" stroke-width="5"/><path d="M24 48h52M44 41h12" stroke="INK" stroke-width="5"/><path d="M30 34l6-10h28l6 10" fill="none" stroke="INK" stroke-width="5" stroke-linejoin="round"/>',
    desk: '<path d="M30 70l34-34 8 8-34 34H30z" fill="none" stroke="INK" stroke-width="5" stroke-linejoin="round"/><path d="M58 42l8 8" stroke="INK" stroke-width="5"/>',
    digital: '<rect x="34" y="22" width="32" height="56" rx="6" fill="none" stroke="INK" stroke-width="5"/><path d="M45 68h10" stroke="INK" stroke-width="5" stroke-linecap="round"/>',
    pet: '<circle cx="36" cy="40" r="6" fill="INK"/><circle cx="50" cy="33" r="6" fill="INK"/><circle cx="64" cy="40" r="6" fill="INK"/><ellipse cx="50" cy="62" rx="15" ry="12" fill="INK"/>'
  };
  var items = [], k = 0;
  CATS.forEach(function (c, ci) {
    c.names.forEach(function (n, i) {
      k++;
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="' + c.color + '"/>' +
        ICON[c.key].replace(/INK/g, c.ink) + '</svg>';
      // 261201 사장님 "실제 이미지가 들어가야지" → 물론이가 만든 상품 사진(img/demo/분류-번호.jpg), 없으면 그림
      items.push({ id: k, cat: c.key, name: n, thumb: 'img/demo/' + c.key + '-' + (i + 1) + '.jpg', thumb0: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg),
        pick: (k % 7 === 0) ? 2 : (k % 5 === 0 ? 1 : 0), isNew: (i < 2 && ci < 3) });
    });
  });
  window.DEMO = {
    cats: CATS.map(function (c) { return { key: c.key, label: c.label }; }),
    items: items,
    notice1: '이 페이지는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.',
    notice2: '(데모 견본 — 실제 상품·구매 링크가 아니에요)'
  };
})();
