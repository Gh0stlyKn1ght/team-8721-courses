export const profiles = {
  basics: {
    files: {'readme.txt': 'Training terminal. This is a sample file, not a robot log.'},
  },
  systemcore: {
    files: {'status.txt': 'Network=connected\nDashboard=reachable\nBlocks service=failed\nTemperature C=47', 'service.log': '09:12:00 launcher online\n09:12:04 Blocks exited with status 1\n09:12:05 Dashboard still responding'},
  },
  blocks: {
    files: {'samples.txt': '0.00\n0.14\n0.15\n0.16\n-0.30'},
  },
  telemetry: {
    files: {'telemetry.csv': 'time_s,value\n0,42\n1,45\n2,45\n6,51'},
  },
  can: {
    files: {'inventory.csv': 'bus,id,label\ndrive,4,left motor\ndrive,4,right motor\naux,4,aux encoder\ndrive,9,gyro'},
  },
  swerve: {
    files: {'measurements.csv': 'module,expected_deg,measured_deg\nFL,0,3\nFR,0,-14\nBL,0,1\nBR,0,2'},
  },
} as const;

export type TerminalProfile = keyof typeof profiles;

export function practiceCommand(line: string, profile: TerminalProfile, lastExit: number) {
  const command = line.trim();
  if (command === 'python' || command === 'python3') return {kind: 'python'} as const;
  if (command === 'clear') return {kind: 'clear'} as const;
  if (!command) return {kind: 'output', text: '', exit: lastExit} as const;
  const files = profiles[profile].files as Readonly<Record<string, string>>;
  let text: string;
  let exit = 0;
  if (command === 'help') text = 'Practice commands: help, pwd, ls, cat <file>, echo $?, clear, python';
  else if (command === 'pwd') text = '/lab';
  else if (command === 'ls') text = Object.keys(files).join('  ');
  else if (command === 'echo $?') text = String(lastExit);
  else if (command.startsWith('cat ')) {
    const file = command.slice(4).trim();
    if (Object.hasOwn(files, file)) text = files[file];
    else {
      text = 'cat: ' + file + ': No such file or directory';
      exit = 1;
    }
  } else {
    text = command.split(/\s+/, 1)[0] + ': command not found in this practice shell (try help)';
    exit = 127;
  }
  return {kind: 'output', text, exit} as const;
}
