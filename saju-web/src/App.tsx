import { useState } from 'react';
import { BirthInputForm } from './components/BirthInputForm';
import { SajuResultBoard } from './components/SajuResultBoard';
import { calculateFourPillars } from 'manseryeok';
import type { BirthInfo, FourPillarsDetail } from 'manseryeok';
import { SajuInterpretationTabs } from './components/SajuInterpretationTabs';

function App() {
  const [sajuResult, setSajuResult] = useState<FourPillarsDetail | null>(null);

  const handleCalculate = (info: BirthInfo) => {
    try {
      const result = calculateFourPillars(info);
      setSajuResult(result);
    } catch (e) {
      alert("사주 계산 중 오류가 발생했습니다. 생년월일을 다시 확인해주세요.");
      console.error(e);
    }
  };

  return (
    <div className="container" style={{ paddingTop: '50px' }}>
      <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ color: 'var(--accent)', fontSize: '2.5rem', marginBottom: '0.5rem', textShadow: '0 0 20px rgba(212,175,55,0.4)' }}>
          프리미엄 만세력
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>당신의 사주팔자를 아름답고 정확하게 분석해드립니다.</p>
      </header>

      <main>
        <BirthInputForm onSubmit={handleCalculate} />
        
        {sajuResult && (
          <>
            <SajuResultBoard data={sajuResult} />
            <SajuInterpretationTabs data={sajuResult} />
          </>
        )}
      </main>
      
      <footer style={{ textAlign: 'center', marginTop: '4rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
        © 2026 Saju Web Project. Powered by manseryeok.
      </footer>
    </div>
  );
}

export default App;
