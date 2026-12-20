'use client';

import { useMemo, useState } from 'react';
import styles from './simulation-lab.module.css';

type LabId = 'systemcore' | 'blocks' | 'telemetry' | 'can' | 'swerve';
type Scenario = 'nominal' | 'network' | 'service' | 'thermal';
type CanScenario = 'healthy' | 'duplicate' | 'termination' | 'offline';

type ModuleConfig = {
  name: string;
  driveId: number;
  steerId: number;
  encoderId: number;
  offset: number;
  driveInverted: boolean;
  steerInverted: boolean;
};

const initialModules: ModuleConfig[] = [
  { name: 'Front Left', driveId: 1, steerId: 2, encoderId: 3, offset: 12.4, driveInverted: false, steerInverted: true },
  { name: 'Front Right', driveId: 4, steerId: 5, encoderId: 6, offset: -43.8, driveInverted: true, steerInverted: true },
  { name: 'Back Left', driveId: 7, steerId: 8, encoderId: 9, offset: 91.2, driveInverted: false, steerInverted: true },
  { name: 'Back Right', driveId: 10, steerId: 11, encoderId: 12, offset: -118.6, driveInverted: true, steerInverted: true },
];

function StatusPill({ tone, children }: { tone: 'good' | 'warn' | 'bad' | 'info'; children: React.ReactNode }) {
  return <span className={`${styles.status} ${styles[tone]}`}>{children}</span>;
}

function SystemCoreLab() {
  const [scenario, setScenario] = useState<Scenario>('nominal');
  const [log, setLog] = useState('Baseline loaded. No device state has been changed.');
  const details = {
    nominal: { cpu: 24, temp: 47, network: 'Connected', service: 'Running', tone: 'good' as const },
    network: { cpu: 18, temp: 45, network: 'Disconnected', service: 'Running', tone: 'bad' as const },
    service: { cpu: 9, temp: 43, network: 'Connected', service: 'Failed', tone: 'bad' as const },
    thermal: { cpu: 88, temp: 82, network: 'Connected', service: 'Running', tone: 'warn' as const },
  }[scenario];

  const inspect = () => {
    const messages: Record<Scenario, string> = {
      nominal: 'Inspection: packages healthy, network reachable, no active warnings.',
      network: 'Inspection: hostname unreachable. Check link, address, and router evidence before restarting anything.',
      service: 'Inspection: Blocks service stopped. Preserve its status and logs before choosing a recovery action.',
      thermal: 'Inspection: thermal warning at 82 C. Reduce load and inspect cooling before continuing.',
    };
    setLog(messages[scenario]);
  };

  return (
    <section aria-labelledby="systemcore-lab-title">
      <div className={styles.sectionHeading}>
        <div>
          <h2 id="systemcore-lab-title">SystemCore operations simulator</h2>
        </div>
        <StatusPill tone="info">Simulation only</StatusPill>
      </div>
      <p>Practice reading health, separating evidence from assumptions, and choosing the next safe diagnostic step.</p>
      <div className={styles.scenarioButtons} aria-label="SystemCore scenarios">
        {(['nominal', 'network', 'service', 'thermal'] as Scenario[]).map((value) => (
          <button key={value} type="button" aria-pressed={scenario === value} onClick={() => setScenario(value)}>
            {value === 'nominal' ? 'Healthy baseline' : value === 'network' ? 'Network loss' : value === 'service' ? 'Service fault' : 'Thermal warning'}
          </button>
        ))}
      </div>
      <div className={styles.metricGrid}>
        <article><span>CPU load</span><strong>{details.cpu}%</strong></article>
        <article><span>Temperature</span><strong>{details.temp} °C</strong></article>
        <article><span>Network</span><strong>{details.network}</strong></article>
        <article><span>Blocks service</span><strong>{details.service}</strong></article>
      </div>
      <div className={styles.actionRow}>
        <button type="button" onClick={inspect}>Inspect evidence</button>
        <button type="button" onClick={() => { setScenario('nominal'); setLog('Baseline restored inside the simulator.'); }}>Restore simulated baseline</button>
      </div>
      <output className={styles.console} aria-live="polite">{log}</output>
    </section>
  );
}

function BlocksLab() {
  const [source, setSource] = useState('joystick');
  const [threshold, setThreshold] = useState(0.15);
  const [action, setAction] = useState('telemetry');
  const [sample, setSample] = useState(0.16);
  const crossesThreshold = Math.abs(sample) > threshold;
  const result = action === 'warning' ? (crossesThreshold ? 'Warning' : 'No warning')
    : (crossesThreshold ? sample : 0).toFixed(2);
  const python = `def teleop_periodic(self):\n    value = self.${source}.get_value()\n    if abs(value) > ${threshold.toFixed(2)}:\n        ${action === 'telemetry' ? 'SmartDashboard.putNumber("Input", value)' : action === 'warning' ? 'self.log_warning("Input threshold crossed")' : 'self.simulated_drive_request = value'}\n    else:\n        ${action === 'telemetry' ? 'SmartDashboard.putNumber("Input", 0)' : action === 'warning' ? 'self.clear_simulated_warning()' : 'self.simulated_drive_request = 0'}`;

  return (
    <section aria-labelledby="blocks-lab-title">
      <div className={styles.sectionHeading}>
        <div><h2 id="blocks-lab-title">Blocks programming studio</h2></div>
        <StatusPill tone="info">No deployment</StatusPill>
      </div>
      <p>Assemble a safe logic chain and connect the visual choices to generated Python.</p>
      <div className={styles.blockWorkspace}>
        <label className={styles.blockControl}>When
          <select value={source} onChange={(event) => setSource(event.target.value)}>
            <option value="joystick">joystick axis</option><option value="sensor">sensor reading</option><option value="timer">match timer</option>
          </select>
        </label>
        <label className={styles.blockControl}>is above
          <input type="number" min="0" max="1" step="0.05" value={threshold} onChange={(event) => setThreshold(Number(event.target.value))} />
        </label>
        <label className={styles.blockControl}>then
          <select value={action} onChange={(event) => setAction(event.target.value)}>
            <option value="telemetry">publish telemetry</option><option value="warning">show a warning</option><option value="drive">request simulated drive</option>
          </select>
        </label>
      </div>
      <pre className={styles.codePanel}><code>{python}</code></pre>
      <div className={styles.actionRow}>
        <label>Sample input <input type="number" min="-1" max="1" step="0.01" value={sample} onChange={(event) => setSample(Number(event.target.value))} /></label>
        <output>Model result: {result}</output>
      </div>
    </section>
  );
}

function TelemetryLab() {
  const [signal, setSignal] = useState(52);
  const [connected, setConnected] = useState(true);
  const [fault, setFault] = useState(false);
  const points = useMemo(() => Array.from({ length: 18 }, (_, index) => {
    const value = Math.max(3, Math.min(97, signal + Math.sin(index * 0.85) * 12 + (fault && index > 12 ? 28 : 0)));
    return `${index * 20},${100 - value}`;
  }).join(' '), [fault, signal]);

  return (
    <section aria-labelledby="telemetry-lab-title">
      <div className={styles.sectionHeading}>
        <div><h2 id="telemetry-lab-title">AdvantageScope and Elastic telemetry studio</h2></div>
        <StatusPill tone={connected ? (fault ? 'warn' : 'good') : 'bad'}>{connected ? (fault ? 'Fault injected' : 'Live fixture') : 'Disconnected'}</StatusPill>
      </div>
      <p>Drive one deterministic signal through graph, operator-widget, alert, and disconnect states.</p>
      <label className={styles.rangeLabel}>Simulated mechanism position: <strong>{signal}%</strong>
        <input type="range" min="0" max="100" value={signal} onChange={(event) => setSignal(Number(event.target.value))} />
      </label>
      <div className={styles.telemetryGrid}>
        <article>
          <span className={styles.panelLabel}>AdvantageScope-style graph</span>
          <svg className={styles.graph} viewBox="0 0 340 110" role="img" aria-label={`Telemetry graph centered near ${signal} percent`}>
            <path d="M0 100H340 M0 50H340 M0 10H340" />
            <polyline points={connected ? points : ''} />
          </svg>
        </article>
        <article className={styles.elasticPanel}>
          <span className={styles.panelLabel}>Elastic-style operator view</span>
          <strong>{connected ? `${signal}%` : 'NO DATA'}</strong>
          <div className={styles.meter}><span style={{ width: connected ? `${signal}%` : '0%' }} /></div>
          <StatusPill tone={!connected ? 'bad' : fault ? 'warn' : 'good'}>{!connected ? 'NT disconnected' : fault ? 'Training fault' : 'Nominal'}</StatusPill>
        </article>
      </div>
      <div className={styles.actionRow}>
        <button type="button" onClick={() => setConnected((value) => !value)}>{connected ? 'Simulate disconnect' : 'Reconnect fixture'}</button>
        <button type="button" onClick={() => setFault((value) => !value)}>{fault ? 'Clear training fault' : 'Inject training fault'}</button>
      </div>
    </section>
  );
}

function CanLab() {
  const [scenario, setScenario] = useState<CanScenario>('healthy');
  const state = {
    healthy: { resistance: '60 Ω', utilization: 31, summary: 'Bus healthy: two terminators and unique device IDs.', tone: 'good' as const },
    duplicate: { resistance: '60 Ω', utilization: 68, summary: 'Duplicate ID detected: drive and encoder both answer as device 3.', tone: 'bad' as const },
    termination: { resistance: '120 Ω', utilization: 43, summary: 'Termination fault: only one 120 Ω terminator appears present.', tone: 'warn' as const },
    offline: { resistance: '60 Ω', utilization: 12, summary: 'Node offline: front-right steering controller is not reporting.', tone: 'bad' as const },
  }[scenario];
  const nodes = [
    ['CM5 bridge', 0, true], ['Pico 2 training node', 20, true], ['Front-left drive', 1, true],
    ['Front-left encoder', scenario === 'duplicate' ? 3 : 2, true], ['Front-right steer', 3, scenario !== 'offline'],
  ] as const;

  return (
    <section aria-labelledby="can-lab-title">
      <div className={styles.sectionHeading}>
        <div><h2 id="can-lab-title">CAN bus diagnostic lab</h2></div>
        <StatusPill tone="info">Virtual bus</StatusPill>
      </div>
      <p>Practice inventory, termination reasoning, duplicate-ID diagnosis, and evidence-first recovery before touching a real bus.</p>
      <div className={styles.scenarioButtons} aria-label="CAN scenarios">
        {(['healthy', 'duplicate', 'termination', 'offline'] as CanScenario[]).map((value) => (
          <button key={value} type="button" aria-pressed={scenario === value} onClick={() => setScenario(value)}>
            {value === 'healthy' ? 'Healthy bus' : value === 'duplicate' ? 'Duplicate ID' : value === 'termination' ? 'Missing terminator' : 'Offline node'}
          </button>
        ))}
      </div>
      <div className={styles.canLayout}>
        <div className={styles.busLine} aria-label="Simulated CAN bus device inventory">
          {nodes.map(([name, id, online]) => <div key={name} className={online ? styles.node : styles.nodeOffline}><strong>{name}</strong><span>CAN {id}</span></div>)}
        </div>
        <div className={styles.canReadout}>
          <span>Measured resistance</span><strong>{state.resistance}</strong>
          <span>Estimated utilization</span><strong>{state.utilization}%</strong>
        </div>
      </div>
      <output className={styles.console} aria-live="polite"><StatusPill tone={state.tone}>{state.summary}</StatusPill></output>
    </section>
  );
}

function SwerveLab() {
  const [vendor, setVendor] = useState('Vendor-neutral');
  const [wheelDiameter, setWheelDiameter] = useState(4);
  const [driveRatio, setDriveRatio] = useState(6.75);
  const [steerRatio, setSteerRatio] = useState(12.8);
  const [wheelbase, setWheelbase] = useState(23.5);
  const [trackwidth, setTrackwidth] = useState(23.5);
  const [motorRpm, setMotorRpm] = useState(5676);
  const [gyroId, setGyroId] = useState(13);
  const [modules, setModules] = useState(initialModules);
  const [forward, setForward] = useState(0.65);
  const [strafe, setStrafe] = useState(0.2);
  const [rotation, setRotation] = useState(0.25);

  const allIds = [gyroId, ...modules.flatMap((module) => [module.driveId, module.steerId, module.encoderId])];
  const duplicates = allIds.filter((id, index) => allIds.indexOf(id) !== index);
  const speed = Math.PI * wheelDiameter * 0.0254 * (motorRpm / 60) / Math.max(driveRatio, 0.01);
  const radius = Math.hypot(wheelbase * 0.0254 / 2, trackwidth * 0.0254 / 2);
  const angularSpeed = speed / Math.max(radius, 0.01);
  const positions = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
  const vectors = positions.map(([x, y]) => {
    const vx = forward - rotation * y;
    const vy = strafe + rotation * x;
    return { speed: Math.hypot(vx, vy), angle: Math.atan2(vy, vx) * 180 / Math.PI };
  });
  const maxVector = Math.max(1, ...vectors.map((vector) => vector.speed));

  const updateModule = (index: number, patch: Partial<ModuleConfig>) => {
    setModules((current) => current.map((module, moduleIndex) => moduleIndex === index ? { ...module, ...patch } : module));
  };

  const downloadPracticeConfig = () => {
    const payload = JSON.stringify({ simulated: true, vendorWorkflow: vendor, dimensionsInches: { wheelDiameter, wheelbase, trackwidth }, ratios: { drive: driveRatio, steer: steerRatio }, motorRpm, gyroId, modules }, null, 2);
    const url = URL.createObjectURL(new Blob([payload], { type: 'application/json' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'systemcore-learning-lab-swerve-practice.json';
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section aria-labelledby="swerve-lab-title">
      <div className={styles.sectionHeading}>
        <div><h2 id="swerve-lab-title">Swerve configuration laboratory</h2></div>
        <StatusPill tone={duplicates.length ? 'bad' : 'good'}>{duplicates.length ? 'Resolve CAN IDs' : 'Preflight valid'}</StatusPill>
      </div>
      <p>Model the configuration workflow used by real tools without connecting to, calibrating, or commanding hardware.</p>
      <div className={styles.swerveTopGrid}>
        <div className={styles.formGrid}>
          <label>Workflow<select value={vendor} onChange={(event) => setVendor(event.target.value)}><option>Vendor-neutral</option><option>CTRE Phoenix 6</option><option>REV MAXSwerve</option><option>YAGSL JSON</option></select></label>
          <label>Wheel diameter (in)<input type="number" min="1" max="12" step="0.1" value={wheelDiameter} onChange={(event) => setWheelDiameter(Number(event.target.value))} /></label>
          <label>Drive ratio<input type="number" min="1" max="30" step="0.01" value={driveRatio} onChange={(event) => setDriveRatio(Number(event.target.value))} /></label>
          <label>Steer ratio<input type="number" min="1" max="40" step="0.01" value={steerRatio} onChange={(event) => setSteerRatio(Number(event.target.value))} /></label>
          <label>Wheelbase (in)<input type="number" min="8" max="40" step="0.1" value={wheelbase} onChange={(event) => setWheelbase(Number(event.target.value))} /></label>
          <label>Trackwidth (in)<input type="number" min="8" max="40" step="0.1" value={trackwidth} onChange={(event) => setTrackwidth(Number(event.target.value))} /></label>
          <label>Motor free speed (RPM)<input type="number" min="100" max="10000" step="1" value={motorRpm} onChange={(event) => setMotorRpm(Number(event.target.value))} /></label>
          <label>Gyro CAN ID<input type="number" min="0" max="62" value={gyroId} onChange={(event) => setGyroId(Number(event.target.value))} /></label>
        </div>
        <div className={styles.kinematicsPanel}>
          <span>Theoretical free speed</span><strong>{speed.toFixed(2)} m/s</strong>
          <span>Theoretical angular speed</span><strong>{angularSpeed.toFixed(2)} rad/s</strong>
          <span>Geometry radius</span><strong>{radius.toFixed(3)} m</strong>
          <small>Planning estimates only; real speed and safe limits require measured characterization.</small>
        </div>
      </div>

      <h3>Module inventory and calibration record</h3>
      <div className={styles.moduleGrid}>
        {modules.map((module, index) => (
          <fieldset key={module.name} className={styles.moduleCard}>
            <legend>{module.name}</legend>
            <label>Drive ID<input type="number" min="0" max="62" value={module.driveId} onChange={(event) => updateModule(index, { driveId: Number(event.target.value) })} /></label>
            <label>Steer ID<input type="number" min="0" max="62" value={module.steerId} onChange={(event) => updateModule(index, { steerId: Number(event.target.value) })} /></label>
            <label>Encoder ID<input type="number" min="0" max="62" value={module.encoderId} onChange={(event) => updateModule(index, { encoderId: Number(event.target.value) })} /></label>
            <label>Offset (deg)<input type="number" min="-180" max="180" step="0.1" value={module.offset} onChange={(event) => updateModule(index, { offset: Number(event.target.value) })} /></label>
            <label className={styles.checkbox}><input type="checkbox" checked={module.driveInverted} onChange={(event) => updateModule(index, { driveInverted: event.target.checked })} /> Drive inverted</label>
            <label className={styles.checkbox}><input type="checkbox" checked={module.steerInverted} onChange={(event) => updateModule(index, { steerInverted: event.target.checked })} /> Steer inverted</label>
          </fieldset>
        ))}
      </div>

      <h3>Kinematics sandbox</h3>
      <div className={styles.kinematicsSandbox}>
        <div className={styles.rangeStack}>
          <label>Forward {forward.toFixed(2)}<input type="range" min="-1" max="1" step="0.05" value={forward} onChange={(event) => setForward(Number(event.target.value))} /></label>
          <label>Strafe {strafe.toFixed(2)}<input type="range" min="-1" max="1" step="0.05" value={strafe} onChange={(event) => setStrafe(Number(event.target.value))} /></label>
          <label>Rotation {rotation.toFixed(2)}<input type="range" min="-1" max="1" step="0.05" value={rotation} onChange={(event) => setRotation(Number(event.target.value))} /></label>
        </div>
        <div className={styles.robotDiagram} role="img" aria-label="Top-down simulated swerve chassis showing four wheel vectors">
          {vectors.map((vector, index) => <div key={modules[index].name} className={styles.wheelVector} style={{ '--angle': `${vector.angle.toFixed(4)}deg`, '--power': `${(35 + vector.speed / maxVector * 38).toFixed(4)}px` } as React.CSSProperties}><span>{modules[index].name.replace('Front ', 'F').replace('Back ', 'B')}</span><i /></div>)}
        </div>
      </div>
      {duplicates.length > 0 && <p className={styles.validationError}>Duplicate CAN ID{duplicates.length > 1 ? 's' : ''}: {[...new Set(duplicates)].join(', ')}. Every device must be unique on the practice bus.</p>}
      <div className={styles.actionRow}>
        <button type="button" disabled={duplicates.length > 0} onClick={downloadPracticeConfig}>Download practice JSON</button>
        <span>This file is a learning artifact, not a deployable robot configuration.</span>
      </div>
    </section>
  );
}

export function SimulationLab({ initialLab = 'systemcore' }: { initialLab?: LabId }) {
  return (
    <div className={styles.shell}>
      <div className={styles.safetyBanner}><strong>Training environment</strong><span>No network request, package change, CAN write, motor command, or robot deployment is performed.</span></div>
      <div className={styles.labPanel}>
        {initialLab === 'systemcore' && <SystemCoreLab />}
        {initialLab === 'blocks' && <BlocksLab />}
        {initialLab === 'telemetry' && <TelemetryLab />}
        {initialLab === 'can' && <CanLab />}
        {initialLab === 'swerve' && <SwerveLab />}
      </div>
    </div>
  );
}
