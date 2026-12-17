import { useState } from 'react'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Expand, LayoutGrid } from 'lucide-react'
import { lab, projects, teams, timeline } from './content'
import { Arrows, Modal, type Preview } from './shared'

type Open = (preview: Preview) => void
type HomeProps = { preview: Preview | null; open: Open; close: () => void }

function Hero() {
  return <section className="hero" id="home" aria-label="实验室简介">
    <div className="wrap">
      <div className="hero-copy">
        <p className="school">{lab.school}<span />学生开发团队</p>
        <h1>{lab.headline[0]}<br />{lab.headline[1]}</h1>
        <p className="intro">{lab.intro[0]}<br />{lab.intro[1]}</p>
        <div className="actions">
          <a href="#projects" className="btn">探索实验室作品 <ArrowRight size={19} /></a>
          <a href="#join" className="btn outline">了解如何加入 <ArrowUpRight size={18} /></a>
        </div>
      </div>
      <a href="#sankong" className="model" aria-label="查看数字三孔项目详情">
        <img src={lab.hero} fetchPriority="high" alt="孔庙建筑的测绘线稿过渡到彩色立体模型，下方是电路板" />
        <svg viewBox="0 0 1536 1024" fill="none" stroke="currentColor" aria-hidden="true">
          <path d="M41 807H1280M71 716H829M114 385V850M218 278V752M408 89V848M0 578H539M0 332H618" />
          <path d="M50 531Q181 512 259 402T410 154M105 414Q156 395 230 297" />
        </svg>
        <span className="art-caption">数字三孔 · 概念示意 <ArrowUpRight size={15} /></span>
      </a>
    </div>
  </section>
}

function Directions({ open }: { open: Open }) {
  return <section className="wrap directions" aria-labelledby="dir-title">
    <div className="section-heading">
      <h2 id="dir-title">选择你的方向</h2><span className="rule" /><small>团队图文为示意</small>
    </div>
    <div className="pair">
      {(['software', 'hardware'] as const).map(id => {
        const team = teams[id]
        return <button key={id} className="team" onClick={() => open(id)}>
          <img src={team.image} alt="" />
          <span className="team-copy"><strong>{team.title}</strong>
            <span>{team.fields.map(field => <span key={field}>{field}</span>)}</span>
          </span>
          <span className="circle"><ArrowUpRight /></span>
        </button>
      })}
    </div>
  </section>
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
  return <section className="wrap block" id="projects" aria-labelledby="projects-title">
    <div className="section-heading">
      <h2 id="projects-title">精选项目</h2>
      <button className="text-link" onClick={() => open('list')}><LayoutGrid size={17} /> 全部项目</button>
    </div>
    <div className="featured">
      {item.image === lab.daily
        ? <div className={'sheet frame' + (group === 'software' ? 1 : 2)} style={{ backgroundImage: 'url(' + item.image + ')' }} />
        : <img key={item.image} src={item.image} alt="" />}
      <div className="project-copy" aria-live="polite">
        <small>{group === 'lab' ? '实验室代表项目 · 概念示意' : teams[group].title + ' · 项目示意'}</small>
        <h3>{item.name}</h3>
        <p>{item.intro}</p>
        {group === 'lab'
          ? <a className="underlink" href="#sankong">查看项目详情 <ArrowRight size={19} /></a>
          : <button className="underlink" onClick={() => open(group)}>了解团队 <ArrowRight size={19} /></button>}
      </div>
      <div className="pagination"><span>0{index + 1} <i /> 0{total}</span><Arrows name="个项目" shift={shift} /></div>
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
      <div className="section-heading">
        <h2 id="history-title">历程与荣誉</h2><small>以下年份与事件均为示意</small>
      </div>
      <ol>
        {timeline.map(entry => <li key={entry.year}>
          <time>{entry.year}</time><h3>{entry.title}</h3><p>{entry.text}</p>
        </li>)}
      </ol>
      <p className="award-note">获奖记录待团队核实后公布。</p>
    </div>
  </section>
}

function Daily({ preview, open, close }: HomeProps) {
  const [frame, setFrame] = useState(0)
  const shift = (amount: number) => setFrame(i => (i + amount + lab.dailyTitles.length) % lab.dailyTitles.length)
  return <section className="wrap block daily" aria-labelledby="daily-title">
    <div className="section-heading">
      <h2 id="daily-title">实验室日常</h2><span className="rule" /><small>活动场景示意</small>
    </div>
    <div className="shots">
      {lab.dailyTitles.map((title, i) => <button key={title}
        onClick={() => { setFrame(i); open('daily') }} aria-label={'查看' + title}>
        <span className={'sheet frame' + i} style={{ backgroundImage: 'url(' + lab.daily + ')' }} />
        <span className="shot-text">{title}<Expand size={17} /></span>
      </button>)}
    </div>
    {preview === 'daily' && <Modal label="活动场景示意" wide close={close}>
      <div className={'sheet frame' + frame} style={{ backgroundImage: 'url(' + lab.daily + ')' }} />
      <div className="caption"><span aria-live="polite">{lab.dailyTitles[frame]} · 场景示意</span>
        <Arrows shift={shift} name="张照片" />
      </div>
    </Modal>}
  </section>
}

export function Home(props: HomeProps) {
  return <><Hero /><Directions open={props.open} /><Projects {...props} /><History /><Daily {...props} /></>
}
