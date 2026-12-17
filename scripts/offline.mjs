// 将本阶段的单入口 Vite 构建结果及本地素材打包，供评审时双击打开。
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const read = path => readFileSync(path, 'utf8')
const types = { woff2: 'font/woff2', png: 'image/png', webp: 'image/webp', jpg: 'image/jpeg' }
const embed = text => text.replace(/\/(?:images|fonts)\/[\w.-]+\.(woff2|png|webp|jpg)/g, (file, ext) =>
  'data:' + types[ext] + ';base64,' + readFileSync('dist' + file).toString('base64'))

const html = read('dist/index.html')
const js = read('dist' + html.match(/src="(\/assets\/[^"]+\.js)"/)[1])
const css = read('dist' + html.match(/href="(\/assets\/[^"]+\.css)"/)[1])
const licenses = ['public/fonts/OFL.txt', 'public/licenses.txt'].map(read).join('\n')
const page = html
  .replace(/<link rel="preload"[^>]+>/, '')
  .replace(/<link rel="stylesheet"[^>]+>/, () => '<style>' + css + '</style>')
  .replace(/<script type="module".*?<\/script>/, () =>
    '<script type="module">' + js.replaceAll('</script', '<\\/script') + '</script>')
  .replace('</body>', () => '<!--\n' + licenses.replaceAll('--', '—') + '\n-->\n</body>')

mkdirSync('交付', { recursive: true })
writeFileSync('交付/夫子知新实验室-离线原型.html', embed(page))
