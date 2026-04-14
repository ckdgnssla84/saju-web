import React, { useState } from 'react';
import type { BirthInfo } from 'manseryeok';

export interface BirthInputFormProps {
  onSubmit: (info: BirthInfo) => void;
}

export const BirthInputForm: React.FC<BirthInputFormProps> = ({ onSubmit }) => {
  const [year, setYear] = useState<number>(1984);
  const [month, setMonth] = useState<number>(1);
  const [day, setDay] = useState<number>(16);
  const [hour, setHour] = useState<number>(4);
  const [minute, setMinute] = useState<number>(35);
  const [isLunar, setIsLunar] = useState<boolean>(false);
  const [isLeapMonth, setIsLeapMonth] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      year,
      month,
      day,
      hour,
      minute,
      isLunar,
      isLeapMonth,
    });
  };

  return (
    <div className="glass-panel fade-in" style={{ marginBottom: '2rem' }}>
      <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>사주 정보 입력</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '15px' }}>
          
          <div className="form-group">
            <label className="input-label">생년 (Year)</label>
            <input type="number" className="input-field" value={year} onChange={(e) => setYear(Number(e.target.value))} required />
          </div>
          
          <div className="form-group">
            <label className="input-label">월 (Month)</label>
            <input type="number" min="1" max="12" className="input-field" value={month} onChange={(e) => setMonth(Number(e.target.value))} required />
          </div>
          
          <div className="form-group">
            <label className="input-label">일 (Day)</label>
            <input type="number" min="1" max="31" className="input-field" value={day} onChange={(e) => setDay(Number(e.target.value))} required />
          </div>
          
          <div className="form-group">
            <label className="input-label">시 (Hour)</label>
            <input type="number" min="0" max="23" className="input-field" value={hour} onChange={(e) => setHour(Number(e.target.value))} required />
          </div>
          
          <div className="form-group">
            <label className="input-label">분 (Minute)</label>
            <input type="number" min="0" max="59" className="input-field" value={minute} onChange={(e) => setMinute(Number(e.target.value))} required />
          </div>
          
        </div>

        <div style={{ display: 'flex', gap: '20px', marginTop: '10px', marginBottom: '20px', justifyContent: 'center' }}>
          <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <input type="checkbox" checked={isLunar} onChange={(e) => setIsLunar(e.target.checked)} />
            <span>음력</span>
          </label>
          {isLunar && (
            <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', animation: 'fadeIn 0.3s ease' }}>
              <input type="checkbox" checked={isLeapMonth} onChange={(e) => setIsLeapMonth(e.target.checked)} />
              <span>윤달</span>
            </label>
          )}
        </div>

        <div style={{ textAlign: 'center' }}>
          <button type="submit" className="btn-primary" style={{ width: '100%', maxWidth: '300px' }}>
            사주 분석
          </button>
        </div>
      </form>
    </div>
  );
};
