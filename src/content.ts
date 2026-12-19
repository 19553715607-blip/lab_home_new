// 除实验室名称、学校、标志及“数字三孔”项目名外，介绍和影像均为首版示意。
export const lab = {
  name: '夫子知新实验室',
  school: '曲阜师范大学',
  logo: '/images/fuzi.png',
  wordmark: '/images/ink.webp',
  intro: '在曲阜，用代码和电路把想法做成作品。',
  hero: '/images/jadesky.webp',
  blueprint: '/images/draft.webp',
  evening: '/images/evening.webp',
  daily: '/images/campus.webp',
  dailyTitles: ['代码开发', '白板讨论', '比赛现场', '电路调试'],
  recruitment: {
    intro: '带上你想解决的问题，来和我们一起动手。',
    status: '招新安排待公布',
    message: '招募对象、基础要求、报名流程和截止时间将在两组确认后公布。',
    link: '',
    contact: '联系方式待公布',
  },
  filing: '',
}

export const teams = {
  software: {
    title: '软件开发团队',
    illustration: '/images/studio-code.webp',
    image: '/images/software.webp',
    fields: ['应用开发', '系统搭建', '交互设计'],
    work: '从同学们遇到的问题入手，画出界面，写出第一版应用，再根据试用反馈调整。',
    tools: '用 React 构建页面，用 TypeScript 处理交互逻辑，通过 Git 协作。',
    practice: '一起拆解需求、评审代码、演示作品。新人可以从做一个页面、修复一个小问题开始。',
  },
  hardware: {
    title: '硬件开发团队',
    illustration: '/images/studio-chip.webp',
    image: '/images/hardware.webp',
    fields: ['电路设计', '嵌入式开发', '原型调试'],
    work: '从一张电路图开始，把传感器、控制器和执行器连起来，让实物按预期运行。',
    tools: '用开发板验证想法，用万用表和示波器排查电路，再动手焊接与调试。',
    practice: '一起读原理图、测波形、做联调。新人可以从点亮指示灯、读取传感器数据开始。',
  },
}
export type TeamKey = keyof typeof teams

export type Project = {
  name: string
  group: TeamKey | 'lab'
  intro: string
  image: string
  frame?: number
}

export const projects: Project[] = [
  { name: '数字三孔', group: 'lab', image: '/images/temple.webp',
    intro: '从殿宇全貌走近一组斗拱，换个角度看曲阜。' },
  { name: '软件项目一', group: 'software', image: teams.software.image,
    intro: '应用界面示意，展示用户如何从首页完成一次操作。' },
  { name: '软件项目二', group: 'software', image: lab.daily, frame: 1,
    intro: '协作开发示意，从白板上的草图到可以运行的页面。' },
  { name: '硬件项目一', group: 'hardware', image: teams.hardware.image,
    intro: '电路原型示意，观察一块开发板上的模块与接口。' },
  { name: '硬件项目二', group: 'hardware', image: lab.daily, frame: 2,
    intro: '整机联调示意，观察小车在赛道上的运行状态。' },
]

// 年份、节点为排版样例。无经核实的获奖信息时不展示奖项。
export const timeline = [
  { year: '2024', title: '团队起步', text: '从兴趣小组出发，一起做第一件作品。' },
  { year: '2025', title: '软硬件协作', text: '把屏幕上的操作和电路板的响应连起来。' },
  { year: '2026', title: '走进数字文化', text: '以「数字三孔」为例，探索古建的数字表达。' },
]

export const sankong = {
  wordmark: '/images/sankong-ink.webp',
  cover: '/images/courtyard.webp',
  joinery: '/images/joinery.webp',
  background: '站在大殿前，能看清屋顶的轮廓，却很难看清高处的斗拱。怎样让第一次接触古建的同学，也能看懂檐下层层相扣的木构件？',
  scenes: [
    { title: '檐下细节', src: '/images/brackets.webp', description: '放大檐角，观察木构件如何一层层向外挑出，托住屋檐。' },
    { title: '建筑全貌', src: projects[0].image, description: '从古柏旁望向大殿，辨认屋顶、立柱和石台基的位置。' },
    { title: '模型对照', src: '/images/material.webp', outline: '/images/contour.webp',
      description: '左右拖动分界线，对照殿宇线稿与着色模型。' },
  ],
  process: [
    { title: '现场观察与影像整理', work: '按全景、立面和构件整理参考图，标出适合近看的位置。', role: '素材整理与标注' },
    { title: '从轮廓到模型', work: '先确定屋顶和柱网的相对位置，再分层表现木构件和表面色彩。', role: '建模与材质制作' },
    { title: '交互设计与试用', work: '把观察点组织成可切换的视图，请同学用手机尝试找到檐下的斗拱。', role: '界面开发与测试' },
  ],
  results: '这里可体验三个概念视图。项目实际交付成果、参与分工及获奖记录待团队核实。',
}
