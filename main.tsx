import {useState} from 'react';
import {createRoot} from 'react-dom/client';
import {SimulationLab} from './components/systemcore/simulation-lab';
import {chapters} from './data/robotics-guide.json';

const labs = {systemcore:'SystemCore', blocks:'Blocks', telemetry:'Telemetry', can:'CAN bus', swerve:'Swerve'};

function Chapter({chapter: c}: {chapter: typeof chapters[number]}) {
  const [answer, choose] = useState<number>();
  return <article>
    <h2>{c.title}</h2>
    {c.paragraphs.map(line => <p key={line}>{line}</p>)}
    <dl>{c.terms.map(([term, meaning]) => <div key={term}><dt>{term}</dt><dd>{meaning}</dd></div>)}</dl>
    <p><a href={'https://roboticsmit.org/frc-guide/'+c.id}>Try the online demo</a> — {c.try}</p>
    <h3 id="question">{c.question}</h3>
    <div role="radiogroup" aria-labelledby="question">
      {c.answers.map((text,i) => <label key={text}><input type="radio" name="answer"
        checked={answer===i} onChange={()=>choose(i)} /> {text}</label>)}
    </div>
    <p role="status">{answer!==undefined && ((answer===c.correct?'Correct. ':'Try again. ')+c.explanation)}</p>
  </article>;
}

function Practice() {
  const [topic, select] = useState('0');
  return <>
    <select aria-label="Choose a chapter or lab" value={topic} onChange={event=>select(event.target.value)}>
      <optgroup label="FRC chapters">{chapters.map((c,i)=><option key={c.id} value={i}>{c.label}</option>)}</optgroup>
      <optgroup label="SystemCore labs">{Object.entries(labs).map(([id,name])=><option key={id} value={id}>{name}</option>)}</optgroup>
    </select>
    {topic in labs ? <SimulationLab key={topic} initialLab={topic as keyof typeof labs}/> :
      <Chapter key={topic} chapter={chapters[Number(topic)]}/>}
  </>;
}
createRoot(document.getElementById('practice')!).render(<Practice/>);
