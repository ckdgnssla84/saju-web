import React, { useState } from 'react';
import { interpretSaju } from '../utils/sajuInterpreter';
import type { SajuAnalysisResult } from '../utils/sajuInterpreter';
import type { FourPillarsDetail } from 'manseryeok';

interface Props {
  data: FourPillarsDetail;
}

type TabType = 'general' | 'personality' | 'wealth' | 'love' | 'elements';

export const SajuInterpretationTabs: React.FC<Props> = ({ data }) => {
  const analysis: SajuAnalysisResult = interpretSaju(data);
  const { fortuneData, elementAdvice, dayMaster, dayMasterElement } = analysis;
  
  const [activeTab, setActiveTab] = useState<TabType>('general');

  return (
    <div className="glass-panel interpretation-container fade-in" style={{ animationDelay: '0.2s', marginTop: '2rem' }}>
      
      {/* 탭 헤더 영역 */}
      <div className="tabs-header-scroll">
        <button 
          className={`tab-button ${activeTab === 'general' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('general')}
        >
          종합 사주평
        </button>
        <button 
          className={`tab-button ${activeTab === 'personality' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('personality')}
        >
          성격 분석
        </button>
        <button 
          className={`tab-button ${activeTab === 'wealth' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('wealth')}
        >
          재물·직업운
        </button>
        <button 
          className={`tab-button ${activeTab === 'love' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('love')}
        >
          애정운
        </button>
        <button 
          className={`tab-button ${activeTab === 'elements' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('elements')}
        >
          오행 밸런스
        </button>
      </div>

      {/* 본문 (카드 영역) */}
      <div className="interpretation-card fade-in" key={activeTab}>
        {activeTab === 'general' && (
          <div>
            <h3>당신의 일간은 '{dayMaster}' ({dayMasterElement}) 입니다.</h3>
            <p className="interpretation-text">{fortuneData?.general}</p>
          </div>
        )}
        
        {activeTab === 'personality' && (
          <div>
            <h3>내면의 본성</h3>
            <p className="interpretation-text">{fortuneData?.personality}</p>
          </div>
        )}
        
        {activeTab === 'wealth' && (
          <div>
            <h3>사회적 성취와 금전</h3>
            <p className="interpretation-text">{fortuneData?.wealth}</p>
          </div>
        )}
        
        {activeTab === 'love' && (
          <div>
            <h3>인연과 애정</h3>
            <p className="interpretation-text">{fortuneData?.love}</p>
          </div>
        )}

        {activeTab === 'elements' && (
          <div>
            <h3>사주 내 오행의 비율 분석</h3>
            <div style={{ display: 'flex', gap: '15px', margin: '1rem 0', flexWrap: 'wrap' }}>
              <div className="element-stat" style={{ borderColor: 'var(--element-wood)'}}>나무(木): {analysis.elementsCount['목']}개</div>
              <div className="element-stat" style={{ borderColor: 'var(--element-fire)'}}>불(火): {analysis.elementsCount['화']}개</div>
              <div className="element-stat" style={{ borderColor: 'var(--element-earth)'}}>흙(土): {analysis.elementsCount['토']}개</div>
              <div className="element-stat" style={{ borderColor: 'var(--element-metal)'}}>쇠(金): {analysis.elementsCount['금']}개</div>
              <div className="element-stat" style={{ borderColor: 'var(--element-water)'}}>물(水): {analysis.elementsCount['수']}개</div>
            </div>
            <div className="advice-box">
              <p><strong>조언:</strong> {elementAdvice.advice}</p>
            </div>
          </div>
        )}
      </div>

    </div>
  );
};
