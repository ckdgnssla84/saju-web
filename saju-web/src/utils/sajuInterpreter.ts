import type { FourPillarsDetail, FiveElement } from 'manseryeok';
import { dayMasterFortunes } from '../data/sajuData';
import type { FortuneData } from '../data/sajuData';

export interface SajuAnalysisResult {
  dayMaster: string; // 일간
  dayMasterElement: string; // 일간의 오행
  elementsCount: Record<FiveElement, number>;
  fortuneData: FortuneData | null;
  elementAdvice: {
    strongest: string;
    weakest: string;
    advice: string;
  };
}

// 오행 이름 매핑
const ELEMENT_NAMES: Record<FiveElement, string> = {
  '목': '나무(木)',
  '화': '불(火)',
  '토': '흙(土)',
  '금': '쇠(金)',
  '수': '물(水)',
};

/**
 * 사주 오행 분포를 분석합니다.
 */
function analyzeElements(data: FourPillarsDetail) {
  const elementsCount: Record<FiveElement, number> = {
    '목': 0, '화': 0, '토': 0, '금': 0, '수': 0
  };

  const updateCount = (el: FiveElement) => {
    if (elementsCount[el] !== undefined) {
      elementsCount[el]++;
    }
  };

  updateCount(data.yearElement.stem);
  updateCount(data.yearElement.branch);
  updateCount(data.monthElement.stem);
  updateCount(data.monthElement.branch);
  updateCount(data.dayElement.stem);
  updateCount(data.dayElement.branch);
  updateCount(data.hourElement.stem);
  updateCount(data.hourElement.branch);

  return elementsCount;
}

/**
 * 오행 분포에 따른 조언을 생성합니다.
 */
function generateElementAdvice(elementsCount: Record<FiveElement, number>) {
  let maxCount = -1;
  let minCount = 99;
  let strongest: FiveElement = '목';
  let weakest: FiveElement = '목';

  const elements: FiveElement[] = ['목', '화', '토', '금', '수'];
  
  elements.forEach(element => {
    const count = elementsCount[element];
    if (count > maxCount) {
      maxCount = count;
      strongest = element;
    }
    if (count < minCount) {
      minCount = count;
      weakest = element;
    }
  });

  let advice = '';

  if (maxCount >= 4) {
    advice += `사주에 ${ELEMENT_NAMES[strongest]} 기운이 유독 강합니다. 너무 강한 기운은 삶의 굴곡을 만들 수 있으니, 감정 조절이나 과도한 추진력에 브레이크를 거는 유연함이 필요합니다. `;
  } else {
    advice += `오행이 비교적 조화롭게 분포되어 있거나, 하나의 기운이 크게 독점하지는 않고 있습니다. 무난하고 평탄한 성향을 지닐 가능성이 높습니다. `;
  }

  if (minCount === 0) {
    advice += `반면 ${ELEMENT_NAMES[weakest]} 기운이 8글자 내에 부족한 편입니다. 삶에서 이 속성이 의미하는 유연함, 안정감, 혹은 결단력 등을 의식적으로 채워나가면 더 큰 성취를 이룰 수 있습니다. 도움이 되는 색상이나 방향을 가까이 하시면 좋습니다.`;
  }

  return {
    strongest: ELEMENT_NAMES[strongest],
    weakest: minCount === 0 ? ELEMENT_NAMES[weakest] : '없음',
    advice
  };
}

/**
 * 사주 상세 객체를 받아 클라이언트-사이드 분석을 수행합니다.
 */
export function interpretSaju(data: FourPillarsDetail): SajuAnalysisResult {
  const dayMaster = data.dayString ? data.dayString[0] : '';
  const elementsCount = analyzeElements(data);
  const elementAdvice = generateElementAdvice(elementsCount);
  
  return {
    dayMaster,
    dayMasterElement: data.dayElement.stem,
    elementsCount,
    fortuneData: dayMaster ? dayMasterFortunes[dayMaster] : null,
    elementAdvice
  };
}
