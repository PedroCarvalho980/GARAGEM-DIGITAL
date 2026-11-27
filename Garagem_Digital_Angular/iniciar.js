const { spawn } = require('child_process');

const processos = [];

function iniciar(comando, argumentos, nome) {
  const processo = spawn(comando, argumentos, {
    cwd: __dirname,
    stdio: 'inherit',
    shell: process.platform === 'win32'
  });

  processo.on('error', () => {
    console.log('Nao foi possivel iniciar ' + nome + '. Confira se executou npm install.');
  });

  processos.push(processo);
}

console.log('Iniciando a API e o site Garagem Digital...');
console.log('API: http://localhost:3000');
console.log('Site: http://localhost:4200');
console.log('Para encerrar os dois, pressione CTRL + C.');

iniciar('npm', ['run', 'api'], 'a API');
iniciar('npm', ['run', 'site'], 'o Angular');

function encerrar() {
  processos.forEach((processo) => processo.kill());
  process.exit();
}

process.on('SIGINT', encerrar);
process.on('SIGTERM', encerrar);
