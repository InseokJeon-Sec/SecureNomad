import React, {useState} from 'react';
import styles from './styles.module.css';

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

function Question({q, idx, onAnswer}) {
  const [picked, setPicked] = useState(null);
  const [showExp, setShowExp] = useState(false);
  const answered = picked !== null;

  function choose(i) {
    if (answered) return;
    setPicked(i);
    setShowExp(true);
    onAnswer(idx, i === q.answer);
  }
  function reset() {
    setPicked(null);
    setShowExp(false);
    onAnswer(idx, null);
  }

  return (
    <div className={styles.q}>
      <div className={styles.stem}>
        <span className={styles.num}>Q{idx + 1}</span>
        <span>{q.q}</span>
      </div>
      <div className={styles.opts}>
        {q.options.map((opt, i) => {
          const cls = [styles.opt];
          if (answered) {
            if (i === q.answer) cls.push(styles.correct);
            else if (i === picked) cls.push(styles.wrong);
            else cls.push(styles.dim);
          }
          return (
            <button
              key={i}
              type="button"
              className={cls.join(' ')}
              onClick={() => choose(i)}
              disabled={answered}>
              <span className={styles.letter}>{LETTERS[i]}</span>
              <span className={styles.otext}>{opt}</span>
            </button>
          );
        })}
      </div>
      {showExp && (
        <div className={[styles.exp, picked === q.answer ? styles.okExp : styles.noExp].join(' ')}>
          <div className={styles.verdict}>
            {picked === q.answer ? '✓ 정답입니다' : '✗ 오답입니다'}
            <span className={styles.ansLabel}>정답 {LETTERS[q.answer]}</span>
          </div>
          <div className={styles.expbody}>{q.explain}</div>
          <button type="button" className={styles.reset} onClick={reset}>다시 풀기</button>
        </div>
      )}
    </div>
  );
}

export default function Quiz({questions = []}) {
  const [results, setResults] = useState({});

  function onAnswer(idx, correct) {
    setResults((prev) => {
      const next = {...prev};
      if (correct === null) delete next[idx];
      else next[idx] = correct;
      return next;
    });
  }

  const answered = Object.keys(results).length;
  const correct = Object.values(results).filter(Boolean).length;
  const pct = answered > 0 ? Math.round((correct / answered) * 100) : 0;

  return (
    <div className={styles.quiz}>
      <div className={styles.head}>
        <span className={styles.count}>총 {questions.length}문항</span>
        <span className={styles.score}>
          {answered > 0
            ? `정답 ${correct} / 푼 문항 ${answered}  ·  ${pct}%`
            : '보기를 클릭하면 정답과 해설이 표시됩니다'}
        </span>
      </div>
      {questions.map((q, i) => (
        <Question key={i} q={q} idx={i} onAnswer={onAnswer} />
      ))}
    </div>
  );
}
