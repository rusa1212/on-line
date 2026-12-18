export const CHARACTER_OPTIONS = {
  preset: [
    { value: 'body-default', label: '기본 체형' },
    { value: 'body-slim', label: '슬림 체형' },
    { value: 'body-soft', label: '둥근 체형' },
  ],
  skin: [
    { value: 'skin-01', label: '밝은 살구', color: '#f3c9a8' },
    { value: 'skin-02', label: '따뜻한 베이지', color: '#d99b73' },
    { value: 'skin-03', label: '갈색', color: '#945d43' },
  ],
  hair: [
    { value: 'hair-short', label: '단발' },
    { value: 'hair-long', label: '긴 머리' },
    { value: 'hair-curls', label: '컬리 헤어' },
  ],
  hairColor: [
    { value: '#37291F', label: '딥 브라운', color: '#37291F' },
    { value: '#B56A3B', label: '카키 브라운', color: '#B56A3B' },
    { value: '#202124', label: '블랙', color: '#202124' },
  ],
  eyes: [
    { value: 'eyes-01', label: '둥근 눈' },
    { value: 'eyes-02', label: '고양이 눈' },
    { value: 'eyes-03', label: '큰 눈' },
  ],
  outfit: [
    { value: 'hoodie-pink', label: '핑크 후디', color: '#ef7d63' },
    { value: 'hoodie-mint', label: '민트 후디', color: '#72bda3' },
    { value: 'shirt-blue', label: '블루 셔츠', color: '#6aa7d8' },
  ],
  pants: [
    { value: 'pants-black', label: '블랙 팬츠', color: '#302a26' },
    { value: 'pants-beige', label: '베이지 팬츠', color: '#bba58f' },
    { value: 'pants-blue', label: '블루 팬츠', color: '#5b7899' },
  ],
  shoes: [
    { value: 'shoes-white', label: '화이트 스니커즈', color: '#f5f2ed' },
    { value: 'shoes-pink', label: '핑크 스니커즈', color: '#d98991' },
  ],
  accessories: [
    { value: 'none', label: '없음' },
    { value: 'glasses-round', label: '둥근 안경' },
    { value: 'backpack-blue', label: '블루 백팩' },
  ],
  background: [
    { value: 'background-mint', label: '민트 스튜디오', color: '#dff1ed' },
    { value: 'background-peach', label: '피치 스튜디오', color: '#f8dfd5' },
    { value: 'background-blue', label: '블루 스튜디오', color: '#dceafa' },
  ],
}

export const DEFAULT_CHARACTER = {
  preset: 'body-default',
  skin: 'skin-01',
  hair: 'hair-short',
  hairColor: '#37291F',
  eyes: 'eyes-01',
  outfit: 'hoodie-pink',
  pants: 'pants-black',
  shoes: 'shoes-white',
  accessories: [],
  background: 'background-mint',
}
