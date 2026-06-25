import React, { useState } from 'react';
import Button from './components/Button';
import Badge from './components/Badge';
import Input from './components/Input';

function App() {
  const [inputVal, setInputVal] = useState('');

  return (
    <div style={{ fontFamily: 'Inter, sans-serif', padding: '48px', backgroundColor: '#F9FAFB', minHeight: '100vh' }}>
      <h1 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '8px' }}>BioFlow UI Kit</h1>
      <p style={{ color: '#6B7280', marginBottom: '48px' }}>A reusable component library built with React & TypeScript</p>

      <section style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '14px', fontWeight: 600, color: '#9CA3AF', letterSpacing: '0.05em', marginBottom: '16px' }}>BUTTONS</h2>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <Button label="Get Started" variant="primary" />
          <Button label="Get Started" variant="secondary" />
          <Button label="Get Started" variant="disabled" />
        </div>
      </section>

      <section style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '14px', fontWeight: 600, color: '#9CA3AF', letterSpacing: '0.05em', marginBottom: '16px' }}>BADGES</h2>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <Badge label="Success" variant="success" />
          <Badge label="Warning" variant="warning" />
          <Badge label="Error" variant="error" />
          <Badge label="Info" variant="info" />
        </div>
      </section>

      <section style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '14px', fontWeight: 600, color: '#9CA3AF', letterSpacing: '0.05em', marginBottom: '16px' }}>INPUT</h2>
        <Input placeholder="Enter value..." value={inputVal} onChange={e => setInputVal(e.target.value)} />
      </section>
    </div>
  );
}

export default App;