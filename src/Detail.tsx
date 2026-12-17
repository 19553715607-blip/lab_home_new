import { useState } from 'react'
import { ArrowLeft, ArrowUpRight, Maximize2, Minus, Plus, RotateCcw } from 'lucide-react'
import { projects, sankong } from './content'
import { Arrows, Modal } from './shared'

function Viewer() {
  const [index, setIndex] = useState(0)
  const [large, setLarge] = useState(false)
  const [zoom, setZoom] = useState(1)
  const { scenes } = sankong
  const scene = scenes[index]
  function select(i: number) {
    setIndex((i + scenes.length) % scenes.length)
    setZoom(1)
  }
  const shift = (amount: number) => select(index + amount)
  const canvas = <div className="viewer">
    <div className="viewport" key={index}>
      <img src={scene.src} alt={scene.title + '概念示意'} style={{ width: zoom * 100 + '%' }}
        ref={img => {
          const parent = img?.parentElement
          if (parent) {
            parent.scrollLeft = (parent.scrollWidth - parent.clientWidth) / 2
            parent.scrollTop = (parent.scrollHeight - parent.clientHeight) / 2
          }
        }} />
    </div>
    <div className="tools">
      <button aria-label="缩小" disabled={zoom === 1} onClick={() => setZoom(zoom - 0.5)}><Minus /></button>
      <button aria-label="放大" disabled={zoom === 3} onClick={() => setZoom(zoom + 0.5)}><Plus /></button>
      <button aria-label="重置视图" onClick={() => setZoom(1)}><RotateCcw /></button>
      {!large && <button aria-label="查看大图" onClick={() => setLarge(true)}><Maximize2 /></button>}
    </div>
  </div>
  return <section className="wrap exhibit" aria-labelledby="exhibit-title">
    <div className="section-heading">
      <h2 id="exhibit-title">走近一组斗拱</h2>
      <small>交互界面示意</small>
    </div>
    <div className="scene-tabs">
      {scenes.map((item, i) => <button key={item.title} aria-pressed={index === i}
        onClick={() => select(i)}>{item.title}</button>)}
    </div>
    {canvas}
    <div className="caption">
      <p aria-live="polite">{scene.description}</p>
      <Arrows shift={shift} name="个视图" />
    </div>
    {large && <Modal label="查看建筑细节" wide close={() => setLarge(false)}>
      {canvas}
      <div className="caption"><span>{scene.title} · 示意</span><Arrows shift={shift} name="个视图" /></div>
    </Modal>}
  </section>
}

export function Detail() {
  return <article id="sankong">
    <div className="cover">
      <img src={projects[0].image} alt="晨光下的孔庙建筑与古柏示意图" />
      <div className="wrap">
        <a href="#projects"><ArrowLeft size={18} /> 返回项目列表</a>
        <div>
          <small>实验室代表项目</small>
          <h1>{projects[0].name}</h1>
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
        <div className="section-heading"><h2>开发过程与学生分工</h2><small>流程示意</small></div>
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
