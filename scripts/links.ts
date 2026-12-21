/**
 * Checa os links de content/*.ts com o lychee, usando lychee.toml.
 *
 *   npm run links
 *
 * Ordem de tentativa: $LYCHEE_BIN → `lychee` no PATH → Docker
 * (lycheeverse/lychee). Não usa `npx lychee`: o pacote "lychee" do npm é
 * outro projeto, sem relação com o verificador de links.
 */
import { spawnSync } from 'node:child_process';

const args = ['--config', 'lychee.toml', 'content/*.ts'];

function run(command: string, commandArgs: string[]): number | null {
  const result = spawnSync(command, commandArgs, { stdio: 'inherit' });
  if (result.error) {
    if ((result.error as NodeJS.ErrnoException).code === 'ENOENT') return null;
    throw result.error;
  }
  return result.status ?? 1;
}

const candidates: [string, string[]][] = [
  ...(process.env.LYCHEE_BIN
    ? [[process.env.LYCHEE_BIN, args] as [string, string[]]]
    : []),
  ['lychee', args],
  [
    'docker',
    [
      'run',
      '--rm',
      '-v',
      `${process.cwd()}:/input`,
      '-w',
      '/input',
      'lycheeverse/lychee:latest',
      ...args,
    ],
  ],
];

for (const [command, commandArgs] of candidates) {
  const status = run(command, commandArgs);
  if (status !== null) process.exit(status);
}

console.error(
  'lychee não encontrado. Instale (https://lychee.cli.rs/installation/) ' +
    'ou o Docker, ou aponte LYCHEE_BIN para o executável.',
);
process.exit(1);
