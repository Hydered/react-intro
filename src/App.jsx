
import { useState } from 'react';
import './App.css';

export default function App() {
  const name = 'Малков Тимур';
  const group = '11/1-РПО-24/3-72';

  const [showSkills, setShowSkills] = useState(false);

  return (
    <main className="card">
      <h1>Карточка студента</h1>

      <p><strong>Имя:</strong> {name}</p>
      <p><strong>Группа:</strong> {group}</p>

      <h2>Изучаю React</h2>

      <button onClick={() => setShowSkills(!showSkills)}>
        {showSkills ? 'Скрыть навыки' : 'Показать навыки'}
      </button>

      {showSkills && (
        <ul>
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
        </ul>
      )}
    </main>
  );
}
