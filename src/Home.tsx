import { useState, type PointerEvent } from 'react'
import { ArrowDownRight, ArrowRight, ArrowUpRight, CodeXml, Cpu, DraftingCompass, Expand, LayoutGrid, Mountain, Scan } from 'lucide-react'
import { lab, projects, sankong, teams, timeline, type Project } from './content'
import { Arrows, Modal, type Preview } from './shared'

type Open = (preview: Preview) => void
type HomeProps = { preview: Preview | null; open: Open; close: () => void }

// 两幅图的构图相同。鼠标下的圆形区域透出另一幅，触屏和键盘可直接切换全图。
function inspectDrawing(event: PointerEvent<HTMLAnchorElement>) {
  if (event.pointerType !== 'mouse') return
  const art = event.currentTarget
  const rect = art.getBoundingClientRect()
  const x = event.clientX - rect.left
  const y = event.clientY - rect.top
  art.toggleAttribute('data-lens', x > rect.width * .44 && y < rect.height * .91)
  art.style.setProperty('--x', x + 'px')
  art.style.setProperty('--y', y + 'px')
}

function Hero() {
  const [drawing, setDrawing] = useState(false)
  return <section className={drawing ? 'hero drawing' : 'hero'} id="home" aria-label="实验室简介">
    <a href="#sankong" className="model" aria-label="查看数字三孔项目详情"
      onPointerMove={inspectDrawing} onPointerLeave={e => e.currentTarget.removeAttribute('data-lens')}>
      <img className="landscape" src={lab.hero} fetchPriority="high" alt="青绿山水中，孔庙屋顶、斗拱与电路板分层展开" />
      <img className="tracing" src={lab.blueprint} alt="" />
      <img className="lens" src={drawing ? lab.hero : lab.blueprint} alt="" />
      <span className="art-caption"><Scan size={17} />数字三孔 · 概念示意 <ArrowUpRight size={15} /></span>
    </a>
    <div className="wrap">
      <div className="hero-copy">
        <p className="school">{lab.school}<span />学生开发团队</p>
        <h1 aria-label={lab.name}>
          <img src={lab.wordmark} width="2172" height="724" alt="夫子知新" />
          <span className="seal">实验室</span>
        </h1>
        <p className="intro">{lab.intro}</p>
        <div className="actions">
          <a href="#projects" className="btn">探索实验室作品 <ArrowRight size={19} /></a>
          <a href="#join" className="underlink">了解如何加入 <ArrowUpRight size={17} /></a>
        </div>
      </div>
      <div className="view-mode" role="group" aria-label="主视觉风格">
        <button aria-pressed={!drawing} onClick={() => setDrawing(false)}><Mountain />山水</button>
        <button aria-pressed={drawing} onClick={() => setDrawing(true)}><DraftingCompass />工程图</button>
      </div>
    </div>
  </section>
}

function Directions({ open }: { open: Open }) {
  return <section className="wrap directions" aria-label="选择你的方向">
    <div className="pair">
      {(['software', 'hardware'] as const).map(id => {
        const team = teams[id]
        return <button key={id} className="team" onClick={() => open(id)}>
          <img src={team.illustration} alt="" />
          <span className="team-copy">
            {id === 'software' ? <CodeXml /> : <Cpu />}
            <strong>{team.title}</strong>
            <span>{team.fields.map(field => <span key={field}>{field}</span>)}</span>
          </span>
          <span className="team-link">了解团队 <ArrowUpRight size={17} /></span>
        </button>
      })}
    </div>
  </section>
}

function ProjectPhoto({ item }: { item: Project }) {
  return item.frame === undefined
    ? <img src={item.image} alt="" />
    : <span className={'crop frame' + item.frame}><img src={item.image} alt="" /></span>
}

function Projects({ preview, open, close }: HomeProps) {
  const [index, setIndex] = useState(0)
  const item = projects[index]
  const group = item.group
  const total = projects.length
  const shift = (amount: number) => setIndex(i => (i + amount + total) % total)
  function choose(id: number) {
    close()
    setIndex(id)
    document.getElementById('projects')?.scrollIntoView()
  }
  return <section className="featured block" id="projects" aria-labelledby="projects-title">
    <div className="feature-art" key={index}><ProjectPhoto item={item} /></div>
    <div className="wrap">
      <div className="section-heading">
        <h2 id="projects-title">精选项目</h2>
        <button className="text-link" onClick={() => open('list')}><LayoutGrid size={17} /> 全部项目</button>
      </div>
      <div className="project-copy" aria-live="polite" aria-atomic="true">
        <h3 key={item.name}>{group === 'lab'
          ? <img className="ink-light" src={sankong.wordmark} alt={item.name} />
          : item.name}</h3>
        <p>{item.intro}</p>
        {group === 'lab'
          ? <a className="underlink" href="#sankong">查看项目详情 <ArrowRight size={19} /></a>
          : <button className="underlink" onClick={() => open(group)}>了解{teams[group].title} <ArrowUpRight size={18} /></button>}
      </div>
      <div className="project-controls">
        <div className="pagination">
          <Arrows name="个项目" shift={shift} />
          <span>{String(index + 1).padStart(2, '0')}</span>
          <span className="meter"><i style={{ width: (index + 1) * 100 / total + '%' }} /></span>
          <span>{String(total).padStart(2, '0')}</span>
        </div>
        <small>概念示意</small>
        <div className="thumbnails">
          {projects.map((project, i) => <button key={project.name} aria-label={'展示' + project.name}
            aria-pressed={i === index} onClick={() => setIndex(i)}><ProjectPhoto item={project} /></button>)}
        </div>
      </div>
    </div>
    {preview === 'list' && <Modal label="全部项目" close={close}>
      <div className="panel-copy project-index">
        <h2>全部项目</h2><p>首版图文为示意，团队项目待补充。</p>
        {projects.map((project, id) =>
          <button className="row-link" key={project.name} onClick={() => choose(id)}>
            {project.name}<small>{project.group === 'lab' ? '代表项目' : teams[project.group].title}</small>
            <ArrowDownRight size={19} />
          </button>)}
      </div>
    </Modal>}
  </section>
}

function History() {
  return <section className="history block" aria-labelledby="history-title">
    <div className="wrap">
      <div className="section-heading"><h2 id="history-title">历程与荣誉</h2><small>年份与事件为示意</small></div>
      <ol>
        {timeline.map(entry => <li key={entry.year}>
          <time>{entry.year}</time>
          <svg viewBox="0 0 400 28" preserveAspectRatio="none" fill="none" aria-hidden="true">
            <path d="M0 14h278l11-11h47l11 11h53M163 23h115l9-9h46l9 9h35" />
          </svg>
          <h3>{entry.title}</h3><p>{entry.text}</p>
        </li>)}
      </ol>
      <p className="award-note">获奖记录待团队核实后公布。</p>
    </div>
  </section>
}

function Daily({ preview, open, close }: HomeProps) {
  const [frame, setFrame] = useState(0)
  const shift = (amount: number) => setFrame(i => (i + amount + lab.dailyTitles.length) % lab.dailyTitles.length)
  return <section className="wrap block daily" aria-labelledby="daily-title" id="life">
    <div className="section-heading">
      <h2 id="daily-title">实验室日常</h2><small>活动场景示意</small>
    </div>
    <div className="shots">
      {lab.dailyTitles.map((title, i) => <button key={title}
        onClick={() => { setFrame(i); open('daily') }} aria-label={'查看' + title}>
        <span className={'crop frame' + i}><img src={lab.daily} alt="" /></span>
        <span className="shot-text">{title}<Expand size={17} /></span>
      </button>)}
    </div>
    {preview === 'daily' && <Modal label="活动场景示意" wide close={close}>
      <div className={'crop frame' + frame}><img src={lab.daily} alt="" /></div>
      <div className="caption"><span aria-live="polite">{lab.dailyTitles[frame]} · 场景示意</span>
        <Arrows shift={shift} name="张照片" />
      </div>
    </Modal>}
  </section>
}

export function Home(props: HomeProps) {
  return <><Hero /><Directions open={props.open} /><Projects {...props} /><History /><Daily {...props} /></>
}
