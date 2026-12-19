import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowRight, ArrowUp, ArrowUpRight, CodeXml, Cpu, Menu, X } from 'lucide-react'
import { lab, projects, teams, type TeamKey } from './content'
import { Home } from './Home'
import { Detail } from './Detail'
import { Modal, type Preview } from './shared'
import './style.css'

type Open = (name: Preview) => void

function Brand() {
  return <a href="#home" className="brand" aria-label={lab.name + '首页'}>
    <img src={lab.logo} alt="" width="46" height="41" />{lab.name}
  </a>
}

function Header({ open, detail }: { open: Open; detail: boolean }) {
  const [menu, setMenu] = useState(false)
  const [active, setActive] = useState('')
  const trigger = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    function scroll() {
      const past = (id: string) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 150
      // 竖屏平板在页底时，日常相册可能无法滚到导航栏下方。
      const end = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 1
      setActive(!detail && (past('life') || end) ? 'life' : detail || past('projects') ? 'projects' : 'home')
    }
    scroll()
    window.addEventListener('scroll', scroll, { passive: true })
    window.addEventListener('resize', scroll)
    return () => {
      window.removeEventListener('scroll', scroll)
      window.removeEventListener('resize', scroll)
    }
  }, [detail])
  useEffect(() => {
    if (!menu) return
    const navigation = document.getElementById('navigation')
    navigation?.querySelector('a')?.focus({ preventScroll: true })
    function dismiss(e: Event) {
      if (e.type === 'focusin' && (navigation?.contains(e.target as Node) || e.target === trigger.current)) return
      if (e instanceof KeyboardEvent && e.key !== 'Escape') return
      if (e instanceof KeyboardEvent) trigger.current?.focus()
      setMenu(false)
    }
    document.addEventListener('keydown', dismiss)
    document.addEventListener('click', dismiss)
    document.addEventListener('focusin', dismiss)
    return () => {
      document.removeEventListener('keydown', dismiss)
      document.removeEventListener('click', dismiss)
      document.removeEventListener('focusin', dismiss)
    }
  }, [menu])
  function show(name: Preview) {
    if (menu) trigger.current?.focus()
    setMenu(false)
    open(name)
  }
  return <header>
    <div className="wrap header-inner">
      <Brand />
      <nav id="navigation" className={menu ? 'visible' : ''} aria-label="主导航">
        <a href="#home" aria-current={active === 'home' ? 'page' : undefined}>首页</a>
        <button onClick={() => show('software')}>软件团队</button>
        <button onClick={() => show('hardware')}>硬件团队</button>
        <a href="#projects" aria-current={active === 'projects' ? 'page' : undefined}>项目与荣誉</a>
        <a href="#life" aria-current={active === 'life' ? 'location' : undefined}>实验室日常</a>
      </nav>
      <a className="btn header-join" href={detail ? '#sankong-join' : '#join'}>加入我们 <ArrowUpRight size={18} /></a>
      <button ref={trigger} className="hamburger" aria-expanded={menu} aria-controls="navigation" aria-label={menu ? '关闭菜单' : '打开菜单'}
        onClick={e => { e.stopPropagation(); setMenu(!menu) }}>{menu ? <X /> : <Menu />}</button>
    </div>
  </header>
}

function Join({ open, detail }: { open: Open; detail: boolean }) {
  return <>
    <section className="join" id={detail ? 'sankong-join' : 'join'} aria-labelledby="join-title">
      <img src={lab.evening} alt="" />
      <div className="wrap">
        <div><h2 id="join-title">加入我们</h2><p>{lab.recruitment.intro}</p></div>
        <button className="btn" onClick={() => open('recruit')}>查看招新信息 <ArrowUpRight size={19} /></button>
      </div>
    </section>
    <footer>
      <div className="wrap">
        <Brand />
        <span>{lab.school}</span>
        <button onClick={() => open('recruit')}>{lab.recruitment.contact}</button>
        {lab.filing && <span>{lab.filing}</span>}
        <a className="back-top" href={detail ? '#sankong' : '#home'}>返回顶部 <ArrowUp size={16} /></a>
      </div>
    </footer>
  </>
}

function TeamPanel({ id, close, detail }: { id: TeamKey; close: () => void; detail: boolean }) {
  const team = teams[id]
  return <Modal label={team.title} close={close}>
    <div className="panel-head" style={{ backgroundImage: 'url(' + team.image + ')' }}>
      {id === 'software' ? <CodeXml /> : <Cpu />}
      <h2>{team.title}</h2>
      <small>团队介绍及作品均为示意</small>
    </div>
    <div className="panel-copy">
      <p>{team.work}</p>
      <h3>常用工具</h3><p>{team.tools}</p>
      <h3>日常与入门</h3><p>{team.practice}</p>
      <h3>代表作品</h3>
      {projects.filter(item => item.group === id).map(item => <details key={item.name}>
        <summary>{item.name}</summary><p>{item.intro}</p>
      </details>)}
      <a className="btn" href={detail ? '#sankong-join' : '#join'} onClick={close}>了解如何加入 <ArrowRight size={18} /></a>
    </div>
  </Modal>
}

const isDetail = () => location.hash === '#sankong' || location.hash === '#sankong-join'

function App() {
  const [detail, setDetail] = useState(isDetail)
  const [preview, setPreview] = useState<Preview | null>(null)
  const close = () => setPreview(null)
  useEffect(() => {
    function navigate() {
      close()
      setDetail(isDetail())
    }
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])
  useLayoutEffect(() => {
    document.title = (detail ? '数字三孔 · ' : '') + lab.name + ' · ' + lab.school
    const id = location.hash.slice(1)
    const target = document.getElementById(id)
    if (target) target.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
    document.querySelector('main')?.focus({ preventScroll: true })
  }, [detail])
  return <>
    <Header detail={detail} open={setPreview} />
    <main tabIndex={-1}>
      {detail ? <Detail /> : <Home open={setPreview} preview={preview} close={close} />}
      <Join detail={detail} open={setPreview} />
    </main>
    {(preview === 'software' || preview === 'hardware') && <TeamPanel detail={detail} id={preview} close={close} />}
    {preview === 'recruit' && <Modal label="招新信息" close={close}>
      <div className="panel-copy recruit">
        <small>{lab.name}</small>
        <h2>{lab.recruitment.status}</h2>
        <p>{lab.recruitment.message}</p>
        {(['software', 'hardware'] as const).map(id => <button className="row-link" key={id} onClick={() => setPreview(id)}>
          {teams[id].title}<ArrowUpRight size={20} /></button>)}
        {lab.recruitment.link && <a className="btn" href={lab.recruitment.link}>前往报名 <ArrowUpRight /></a>}
        <p>{lab.recruitment.contact}</p>
      </div>
    </Modal>}
  </>
}

createRoot(document.getElementById('root')!).render(<App />)
