export type Fault = 'none' | 'traffic' | 'disconnect' | 'low-voltage' | 'encoder';
export type Mode = 'teleop' | 'autonomous' | 'test';
export type Device = { port: number; id: number; name: string; kind: string; inverted: boolean; offset: number };
export type Config = { hostname: string; team: number; ssid: string; band: string; network: string; ip: string; wheel: number; ratio: number; track: number; maxSpeed: number };
export type Profile = { version: 1; config: Config; devices: Device[] };
export type SimState = Profile & {
  tick: number; paused: boolean; running: boolean; enabled: boolean; mode: Mode; fault: Fault;
  commands: { vx: number; vy: number; omega: number }; pose: { x: number; y: number; heading: number };
  distance: number; job: null | { name: string; progress: number }; packages: string[]; events: string[];
};
export const moduleNames = ['Front left', 'Front right', 'Rear left', 'Rear right'];
export const defaultConfig: Config = { hostname: 'robot', team: 8721, ssid: 'SystemCore-8721', band: '5 GHz', network: 'DHCP', ip: '10.87.21.2', wheel: 101.6, ratio: 6.75, track: 0.6, maxSpeed: 4.5 };
export function initialState(): SimState {
  const devices = moduleNames.flatMap((name, i) => [
    { port: i * 3, id: i + 1, name: `${name} drive`, kind: 'SPARK MAX', inverted: false, offset: 0 },
    { port: i * 3 + 1, id: i + 5, name: `${name} steer`, kind: 'Talon FX', inverted: false, offset: 0 },
    { port: i * 3 + 2, id: i + 11, name: `${name} encoder`, kind: 'CANcoder', inverted: false, offset: 0 },
  ]);
  devices.push({ port: 12, id: 20, name: 'Robot IMU', kind: 'Pigeon 2', inverted: false, offset: 0 });
  return { version: 1, config: { ...defaultConfig }, devices, tick: 0, paused: false, running: true, enabled: false, mode: 'teleop', fault: 'none', commands: { vx: 0, vy: 0, omega: 0 }, pose: { x: 0, y: 0, heading: 0 }, distance: 0, job: null, packages: ['Blocks', 'AdvantageScope Lite', 'Elastic'], events: ['00:00.0  Simulator ready • Beta 15 visual reference', '00:00.0  13 simulated CAN devices discovered • outputs disabled'] };
}
const finite = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);
export function validateProfile(value: unknown): string[] {
  if (!value || typeof value !== 'object') return ['Invalid practice profile'];
  const p = value as Partial<Profile>;
  if (p.version !== 1 || !p.config || !Array.isArray(p.devices)) return ['Unsupported practice profile'];
  const c = p.config;
  const errors: string[] = [];
  if (typeof c.hostname !== 'string' || !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(c.hostname)) errors.push('Hostname must use lowercase letters, numbers, and hyphens');
  if (!Number.isInteger(c.team) || c.team < 1 || c.team > 99999) errors.push('Team number must be 1–99999');
  if (typeof c.ssid !== 'string' || c.ssid.length < 1 || c.ssid.length > 32) errors.push('SSID must be 1–32 characters');
  if (!['5 GHz', '2.4 GHz'].includes(c.band) || !['DHCP', 'Static'].includes(c.network)) errors.push('Invalid wireless or network mode');
  if (typeof c.ip !== 'string' || !/^\d{1,3}(\.\d{1,3}){3}$/.test(c.ip) || c.ip.split('.').some(v => Number(v) > 255)) errors.push('Enter a valid IPv4 address');
  for (const [key, min, max] of [['wheel', 30, 250], ['ratio', 1, 30], ['track', 0.2, 1.5], ['maxSpeed', 0.1, 8]] as const) {
    if (!finite(c[key]) || c[key] < min || c[key] > max) errors.push(`${key} must be ${min}–${max}`);
  }
  if (p.devices.length !== 13) errors.push('This practice robot requires 13 CAN devices');
  const ids = new Set<number>(); const ports = new Set<number>();
  p.devices.forEach(d => {
    if (!d || typeof d !== 'object') { errors.push('Invalid device record'); return; }
    if (!Number.isInteger(d.id) || d.id < 0 || d.id > 62) errors.push('CAN IDs must be integers from 0–62');
    if (ids.has(d.id)) errors.push(`Duplicate CAN ID ${d.id}`);
    ids.add(d.id);
    if (!Number.isInteger(d.port) || d.port < 0 || d.port > 19 || ports.has(d.port)) errors.push('Device ports must be unique and between D0 and D19');
    ports.add(d.port);
    if (typeof d.name !== 'string' || !d.name.trim() || d.name.length > 48) errors.push('Device names must be 1–48 characters');
    if (!['SPARK MAX', 'Talon FX', 'CANcoder', 'Pigeon 2'].includes(d.kind)) errors.push('Unsupported device type');
    if (!finite(d.offset) || d.offset < -180 || d.offset > 180 || typeof d.inverted !== 'boolean') errors.push('Invalid encoder offset or inversion');
  });
  return [...new Set(errors)];
}
export function profileOf(s: SimState): Profile { return { version: 1, config: s.config, devices: s.devices }; }
export function deviceOnline(s: SimState, d: Device) { return !(s.job?.name === 'Reboot controller' || (s.fault === 'disconnect' && d.port === 3) || (s.fault === 'encoder' && d.kind === 'CANcoder')); }
export function canDrive(s: SimState) { return s.enabled && s.running && !s.paused && !s.job && s.fault !== 'low-voltage' && s.fault !== 'disconnect' && s.fault !== 'encoder'; }
export function moduleVectors(s: SimState) {
  const active = canDrive(s);
  const vx = active ? (s.mode === 'autonomous' ? Math.sin(s.tick / 70) * 0.6 : s.commands.vx) * s.config.maxSpeed : 0;
  const vy = active ? s.commands.vy * s.config.maxSpeed : 0;
  const omega = active ? s.commands.omega * 3 : 0;
  const vectors = moduleNames.map((name, i) => {
    const x = (i < 2 ? 1 : -1) * s.config.track / 2;
    const y = (i % 2 === 0 ? 1 : -1) * s.config.track / 2;
    const a = vx - omega * y; const b = vy + omega * x;
    return { name, speed: Math.hypot(a, b), angle: Math.atan2(b, a) * 180 / Math.PI, offset: s.devices.find(d => d.port === i * 3 + 2)?.offset ?? 0, inverted: s.devices.find(d => d.port === i * 3)?.inverted ?? false };
  });
  const peak = Math.max(s.config.maxSpeed, ...vectors.map(v => v.speed));
  return vectors.map(v => ({ ...v, speed: v.speed * s.config.maxSpeed / peak }));
}
export function telemetry(s: SimState) {
  const speed = Math.max(...moduleVectors(s).map(v => v.speed));
  const voltage = s.fault === 'low-voltage' ? 8.4 : 12.6 - speed * 0.14;
  return { speed, voltage, cpu: Math.round(17 + Math.sin(s.tick / 18) * 3 + speed * 4 + (s.fault === 'traffic' ? 48 : 0)), temperature: 43 + speed * 2 + (s.fault === 'traffic' ? 12 : 0), frames: Math.round(650 + Math.sin(s.tick / 7) * 35 + speed * 100 + (s.fault === 'traffic' ? 7500 : 0)), current: speed * 14, uptime: s.tick * 0.08 };
}
export type Action =
  | { type: 'tick' } | { type: 'pause' } | { type: 'enable' } | { type: 'running' } | { type: 'zero' }
  | { type: 'mode'; value: Mode } | { type: 'fault'; value: Fault }
  | { type: 'command'; key: 'vx' | 'vy' | 'omega'; value: number }
  | { type: 'apply'; profile: Profile } | { type: 'job'; name: string }
  | { type: 'clear' } | { type: 'reset' };
function log(s: SimState, message: string): SimState {
  const sec = s.tick * 0.08;
  const stamp = `${String(Math.floor(sec / 60)).padStart(2, '0')}:${(sec % 60).toFixed(1).padStart(4, '0')}`;
  return { ...s, events: [`${stamp}  ${message}`, ...s.events].slice(0, 150) };
}
export function reducer(s: SimState, a: Action): SimState {
  switch (a.type) {
    case 'tick': {
      if (s.paused) return s;
      let next = { ...s, tick: s.tick + 1 };
      if (s.job) {
        const progress = Math.min(100, s.job.progress + 1.6);
        next = { ...next, job: progress === 100 ? null : { ...s.job, progress } };
        if (progress === 100) {
          if (s.job.name.startsWith('Install ')) next.packages = [...new Set([...s.packages, s.job.name.slice(8)])];
          next = log(next, `${s.job.name} completed in simulation`);
        }
      }
      if (canDrive(s)) {
        const modules = moduleVectors(s).map((v, i) => {
          const angle = (v.angle + v.offset) * Math.PI / 180;
          const signedSpeed = v.inverted ? -v.speed : v.speed;
          return { vx: signedSpeed * Math.cos(angle), vy: signedSpeed * Math.sin(angle), x: (i < 2 ? 1 : -1) * s.config.track / 2, y: (i % 2 === 0 ? 1 : -1) * s.config.track / 2 };
        });
        const vx = modules.reduce((sum, m) => sum + m.vx, 0) / 4;
        const vy = modules.reduce((sum, m) => sum + m.vy, 0) / 4;
        const omega = modules.reduce((sum, m) => sum - m.y * m.vx + m.x * m.vy, 0) / modules.reduce((sum, m) => sum + m.x * m.x + m.y * m.y, 0);
        const h = s.pose.heading * Math.PI / 180;
        next.pose = { x: s.pose.x + (vx * Math.cos(h) - vy * Math.sin(h)) * 0.08, y: s.pose.y + (vx * Math.sin(h) + vy * Math.cos(h)) * 0.08, heading: s.pose.heading + omega * 180 / Math.PI * 0.08 };
        next.distance = s.distance + Math.hypot(vx, vy) * 0.08;
      }
      return next;
    }
    case 'pause': return log({ ...s, paused: !s.paused }, s.paused ? 'Simulation resumed' : 'Simulation paused');
    case 'enable': {
      if (!s.running || s.job || ['low-voltage', 'disconnect', 'encoder'].includes(s.fault)) return log(s, 'Enable rejected: restore runtime, power, and device readiness');
      return log({ ...s, enabled: !s.enabled }, s.enabled ? 'Simulated outputs disabled' : 'Simulated outputs enabled');
    }
    case 'running': return log({ ...s, running: !s.running, enabled: false }, s.running ? 'Robot code stopped • outputs neutral' : 'Robot code started • outputs disabled');
    case 'zero': return log({ ...s, pose: { x: 0, y: 0, heading: 0 }, distance: 0 }, 'Odometry and encoder distance zeroed');
    case 'mode': return log({ ...s, mode: a.value, enabled: false }, `Mode set to ${a.value} • outputs disabled`);
    case 'fault': return log({ ...s, fault: a.value, enabled: ['disconnect', 'low-voltage', 'encoder'].includes(a.value) ? false : s.enabled }, a.value === 'none' ? 'Faults cleared • re-enable explicitly' : `Fault injected: ${a.value}`);
    case 'command': return { ...s, commands: { ...s.commands, [a.key]: Math.max(-1, Math.min(1, a.value)) } };
    case 'apply': {
      const errors = validateProfile(a.profile);
      if (errors.length) return log(s, `Configuration rejected: ${errors.join('; ')}`);
      if (s.enabled || s.job) return log(s, 'Configuration rejected: disable outputs and wait for maintenance');
      return log({ ...s, config: { ...a.profile.config }, devices: a.profile.devices.map(d => ({ ...d })), enabled: false }, 'Practice configuration applied • CAN inventory refreshed');
    }
    case 'job': if (s.job || s.enabled) return log(s, 'Maintenance rejected: disable outputs and finish the active task');
      return log({ ...s, job: { name: a.name, progress: 0 } }, `${a.name} started in simulation`);
    case 'clear': return { ...s, events: [] };
    case 'reset': return initialState();
  }
}
