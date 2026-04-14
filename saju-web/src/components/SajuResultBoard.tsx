import React from 'react';
import type { FourPillarsDetail, FiveElement } from 'manseryeok';

interface Props {
  data: FourPillarsDetail;
}

// 오행에 따른 CSS 변수 매핑 헬퍼
const getElementColor = (element: FiveElement) => {
  switch (element) {
    case '목': return 'var(--element-wood)';
    case '화': return 'var(--element-fire)';
    case '토': return 'var(--element-earth)';
    case '금': return 'var(--element-metal)';
    case '수': return 'var(--element-water)';
    default: return 'var(--text-primary)';
  }
};

export const SajuResultBoard: React.FC<Props> = ({ data }) => {
  const pillars = [
    {
      name: '시주 (Hour)',
      stemHanja: data.hourHanja[0],
      branchHanja: data.hourHanja[1],
      stemKorean: data.hourString[0],
      branchKorean: data.hourString[1],
      stemElement: data.hourElement.stem,
      branchElement: data.hourElement.branch,
    },
    {
      name: '일주 (Day)',
      stemHanja: data.dayHanja[0],
      branchHanja: data.dayHanja[1],
      stemKorean: data.dayString[0],
      branchKorean: data.dayString[1],
      stemElement: data.dayElement.stem,
      branchElement: data.dayElement.branch,
    },
    {
      name: '월주 (Month)',
      stemHanja: data.monthHanja[0],
      branchHanja: data.monthHanja[1],
      stemKorean: data.monthString[0],
      branchKorean: data.monthString[1],
      stemElement: data.monthElement.stem,
      branchElement: data.monthElement.branch,
    },
    {
      name: '연주 (Year)',
      stemHanja: data.yearHanja[0],
      branchHanja: data.yearHanja[1],
      stemKorean: data.yearString[0],
      branchKorean: data.yearString[1],
      stemElement: data.yearElement.stem,
      branchElement: data.yearElement.branch,
    }
  ]; // 우에서 좌로 읽는 전통 방식에 따라 시,일,월,연 순 배치도 고려하지만, 일단 UI는 시-일-월-연 순서 (일반적인 우측부터 연주를 두는 방식 적용)

  return (
    <div className="glass-panel fade-in" style={{ animationDelay: '0.1s' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>사주팔자 분석 결과</h2>
      
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
        {pillars.map((pillar, idx) => (
          <div key={idx} style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center',
            minWidth: '120px'
          }}>
            <h4 style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>{pillar.name}</h4>
            
            {/* 천간 */}
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              background: 'rgba(0,0,0,0.4)',
              border: `2px solid ${getElementColor(pillar.stemElement)}`,
              color: getElementColor(pillar.stemElement),
              marginBottom: '10px',
              position: 'relative'
            }}>
              <span style={{ fontSize: '2rem', fontFamily: 'var(--font-serif)', fontWeight: 'bold' }}>{pillar.stemHanja}</span>
              <span style={{ fontSize: '0.8rem', opacity: 0.8 }}>{pillar.stemKorean} ({pillar.stemElement})</span>
            </div>

            {/* 지지 */}
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              background: 'rgba(0,0,0,0.4)',
              border: `2px solid ${getElementColor(pillar.branchElement)}`,
              color: getElementColor(pillar.branchElement),
              position: 'relative'
            }}>
              <span style={{ fontSize: '2rem', fontFamily: 'var(--font-serif)', fontWeight: 'bold' }}>{pillar.branchHanja}</span>
              <span style={{ fontSize: '0.8rem', opacity: 0.8 }}>{pillar.branchKorean} ({pillar.branchElement})</span>
            </div>

          </div>
        ))}
      </div>
      <div style={{ marginTop: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
        <p>오른쪽부터 연주, 월주, 일주, 시주 순입니다.</p>
      </div>
    </div>
  );
};
