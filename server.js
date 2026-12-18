// Empacota o código React com o esbuild e serve a aplicação localmente.
import * as esbuild from 'esbuild'

const HOST = '127.0.0.1'
const PORTA = 3000

const contexto = await esbuild.context({
  entryPoints: ['src/main.jsx'],
  bundle: true,
  outdir: 'public/build',
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
  logLevel: 'warning',
})

try {
  await contexto.rebuild()
  await contexto.serve({ servedir: 'public', host: HOST, port: PORTA })
  console.log(`\nAplicação disponível em http://localhost:${PORTA}`)
  console.log('Para encerrar, pressione Ctrl + C.\n')
} catch (erro) {
  console.error(`Não foi possível iniciar a aplicação: ${erro.message}`)
  console.error(`Verifique se a porta ${PORTA} já está em uso.`)
  await contexto.dispose()
  process.exit(1)
}
