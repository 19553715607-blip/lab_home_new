import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowLeft, ArrowUpRight, ChevronsLeftRight, Maximize2, Minus, Plus, RotateCcw } from 'lucide-react'
import { projects, sankong } from './content'
import { Arrows, Modal } from './shared'

type Scene = typeof sankong.scenes[number]

function Plate({ scene, zoom }: { scene: Scene; zoom: number }) {
  const viewport = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const view = viewport.current!
    view.scrollLeft = (view.scrollWidth - view.clientWidth) / 2
    view.scrollTop = (view.scrollHeight - view.clientHeight) / 2
  }, [zoom, scene])
  const width = zoom * 100 + '%'
  return <div className={zoom > 1 ? 'viewport enlarged' : 'viewport'} ref={viewport}
    role="region" aria-label={scene.title} tabIndex={zoom > 1 ? 0 : undefined}
    onPointerDown={event => {
      if (zoom > 1 && event.pointerType === 'mouse' && event.button === 0) {
        event.currentTarget.setPointerCapture(event.pointerId)
      }
    }}
    onPointerMove={event => {
      const view = event.currentTarget
      if (event.pointerType === 'mouse' && view.hasPointerCapture(event.pointerId)) {
        view.scrollBy(-event.movementX, -event.movementY)
      }
    }}
    onScroll={event => {
      // 线稿跟随原图平移，分界线始终对应屏幕上的滑块。
      const view = event.currentTarget
      view.style.setProperty('--pan', view.scrollLeft + 'px')
    }}>
    <img src={scene.src} alt={scene.title + '概念示意'} style={{ width }} draggable={false} />
    {scene.outline && <img className="contour" src={scene.outline} alt="建筑线稿" style={{ width }} draggable={false} />}
  </div>
}

function Viewer() {
  const [index, setIndex] = useState(0)
  const [large, setLarge] = useState(false)
  const [zoom, setZoom] = useState(1)
  const [cut, setCut] = useState(46)
  const { scenes } = sankong
  const scene = scenes[index]

  function reset() {
    setZoom(1)
    setCut(46)
  }
  function select(i: number) {
    setIndex((i + scenes.length) % scenes.length)
    reset()
  }
  const shift = (amount: number) => select(index + amount)
  const canvas = <div className="viewer" style={{ '--cut': cut } as CSSProperties}>
    <Plate scene={scene} zoom={zoom} />
    {scene.outline && <div className="compare">
      <input type="range" min="0" max="100" value={cut}
        onChange={event => setCut(event.currentTarget.valueAsNumber)}
        aria-label="线稿与着色模型对照" aria-valuetext={'线稿占 ' + cut + '%'} />
      <span className="divider" /><span className="handle"><ChevronsLeftRight /></span>
    </div>}
    <div className="tools">
      <button aria-label="缩小" disabled={zoom === 1} onClick={() => setZoom(zoom - 0.5)}><Minus /></button>
      <button aria-label="放大" disabled={zoom === 3} onClick={() => setZoom(zoom + 0.5)}><Plus /></button>
      <button aria-label="重置视图" onClick={reset}><RotateCcw /></button>
      {!large && <button aria-label="查看大图" onClick={() => setLarge(true)}><Maximize2 /></button>}
    </div>
  </div>
  return <section className="wrap exhibit" aria-labelledby="exhibit-title">
    <div className="section-heading">
      <h2 id="exhibit-title">走近一组斗拱</h2>
      <div className="scene-tabs" role="group" aria-label="切换观察视角">
        {scenes.map((item, i) => <button key={item.title} aria-pressed={index === i}
          onClick={() => select(i)}>{item.title}</button>)}
      </div>
    </div>
    {canvas}
    <div className="caption">
      <p aria-live="polite">{scene.description}</p>
      <Arrows shift={shift} name="个视图" />
    </div>
    {large && <Modal label="查看建筑细节" wide close={() => setLarge(false)}>
      {canvas}
      <div className="caption"><span aria-live="polite">{scene.title} · 示意</span><Arrows shift={shift} name="个视图" /></div>
    </Modal>}
  </section>
}

export function Detail() {
  return <article id="sankong">
    <div className="cover">
      <img src={sankong.cover} alt="晨雾中的孔庙建筑群概念图" fetchPriority="high" />
      <div className="wrap">
        <a href="#projects"><ArrowLeft size={18} /> 返回项目列表</a>
        <div>
          <small>实验室代表项目</small>
          <h1><img className="ink-light" src={sankong.wordmark} alt={projects[0].name} /></h1>
          <p>{projects[0].intro}</p>
        </div>
      </div>
    </div>
    <div className="wrap context">
      <h2>项目背景</h2>
      <div><p>{sankong.background}</p>
        <small>本页为概念演示。图像、功能与开发过程均为示意，实际内容待团队确认。</small>
      </div>
    </div>
    <Viewer />
    <section className="process block">
      <div className="wrap">
        <h2>开发过程与学生分工</h2>
        <figure>
          <img src={sankong.joinery} alt="木构件分层拆解示意" />
          <figcaption>斗拱构件示意</figcaption>
        </figure>
        <ol>
          {sankong.process.map((step, i) => <li key={step.title}>
            <span>0{i + 1}</span><h3>{step.title}</h3><p>{step.work}</p><small>学生分工 · {step.role}</small>
          </li>)}
        </ol>
      </div>
    </section>
    <section className="wrap context results">
      <h2>成果与荣誉</h2>
      <div><p>{sankong.results}</p>
        <div className="actions">
          <a href="#projects" className="underlink"><ArrowLeft size={18} /> 返回项目列表</a>
          <a href="#sankong-join" className="underlink">加入我们 <ArrowUpRight size={18} /></a>
        </div>
      </div>
    </section>
  </article>
}
