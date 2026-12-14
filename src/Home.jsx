import { useEffect, useState } from 'react'
import {
  AppWindow, ArrowRight, ArrowUpRight, ChevronDown, Download, ImagePlus,
  Laptop, Menu, Monitor, MonitorSmartphone, PanelsTopLeft, Smartphone, Tablet, X,
} from 'lucide-react'
import { DeviceFrame } from './components/DeviceFrames'
import { backgroundStyle, groups, groupFor, initialProject, layouts, models, ratios, scene } from './studio'
import { examples, previewLayouts } from './starts'
import './Home.css'

const icons = { multi: MonitorSmartphone, laptop: Laptop, phone: Smartphone, tablet: Tablet, desktop: Monitor, browser: AppWindow }
const steps = [
  [ImagePlus, 'Add your website', 'Paste a public URL or drop in a screenshot. Use separate images for mobile, tablet and desktop.'],
  [PanelsTopLeft, 'Arrange your devices', 'Pick a frame or build a combo with up to six devices. Drag them into place and choose a background.'],
  [Download, 'Export your mockup', 'Choose a size for your portfolio, presentation or social post. Download a PNG, JPEG or WebP at up to 3× resolution.'],
]
const questions = [
  ['Do I need an account?', 'No. You can create and export mockups for free, with no sign-up or watermark.'],
  ['Can I use a private website?', 'Upload screenshots for private or password-protected sites. Screenshots are processed in your browser. URL capture sends the address to external screenshot services, so use it only for public pages.'],
  ['Can I come back to a mockup?', 'Open studio resumes the latest draft saved in this browser. Choosing a layout here keeps your screenshots. You can undo the layout change in the editor. Clearing site data removes the draft.'],
  ['Can I export with a transparent background?', 'Yes. Choose Transparent in the background panel and export as PNG or WebP. JPEG fills transparent areas with white.'],
]

function Wordmark() {
  return <a className="wordmark" href="/" aria-label="WebMockup home">
    <img width="35" height="35" src="/favicon.svg" alt="" />WebMockup<span>Studio</span>
  </a>
}

function Navigation() {
  const [open, setOpen] = useState(false)
  return <header className="home-nav" onKeyDown={event => { if (event.key === 'Escape') setOpen(false) }}>
    <Wordmark />
    <button className="nav-toggle" aria-controls="links" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>
      {open ? <X /> : <Menu />}
    </button>
    <nav id="links" className={open ? 'visible' : ''} aria-label="Main">
      <a href="#examples" onClick={() => setOpen(false)}>Examples</a>
      <a href="#how" onClick={() => setOpen(false)}>How it works</a>
      <a href="#faq" onClick={() => setOpen(false)}>FAQ</a>
    </nav>
    <a className="studio-link" href="/studio">Open studio <ArrowUpRight /></a>
  </header>
}

// Trim the artboard margins in the hero while keeping the editor's relative device positions.
function Mockup({ layout, demo = 'alpine', background, hero = false }) {
  const project = { ...initialProject, layout, demo, background }
  const devices = scene(project)
  let [width, height] = ratios[project.ratio]
  let left = 0, top = 0
  if (hero) {
    left = Math.min(...devices.map(d => d.x - d.w / 2))
    top = Math.min(...devices.map(d => d.y - d.h / 2))
    width = Math.max(...devices.map(d => d.x + d.w / 2)) - left
    height = Math.max(...devices.map(d => d.y + d.h / 2)) - top
  }
  const style = hero ? { aspectRatio: width / height } : backgroundStyle(project)
  return <div className={hero ? 'showcase' : 'example-art'} style={style} aria-hidden="true">
    {devices.map(({ id, x, y, w, h }) => <div key={id} className={'sample ' + models[id].type} style={{
      left: (x - left - w / 2) / width * 100 + '%', top: (y - top - h / 2) / height * 100 + '%',
      width: w / width * 100 + '%', height: h / height * 100 + '%',
    }}>
      <DeviceFrame id={id} demo={demo} finish={project.finish} status={project.status} />
    </div>)}
  </div>
}

function CreateLink({ layout }) {
  return <a className="create-link" href={'/studio?layout=' + layout}>Create mockup <ArrowRight /></a>
}

function Hero({ layout, select }) {
  return <section className="hero">
    <h1>Website mockups, <em>made easy.</em></h1>
    <p>Turn a URL or screenshot into a polished device mockup in seconds.</p>
    <CreateLink layout={layout} />
    <div className="hero-stage" role="img" aria-label={'Travel website on ' + (layouts[layout] ?? models[layout].label)}>
      <Mockup key={layout} layout={layout} hero />
    </div>
    <div className="device-options" role="group" aria-label="Preview a layout">
      {previewLayouts.map(id => {
        const type = groupFor(id)
        const Icon = icons[type]
        const name = type === 'multi' ? 'Multi-device' : groups[type]
        return <button key={id} aria-label={name} title={name} aria-pressed={layout === id} onClick={() => select(id)}>
          <Icon /><span>{name}</span>
        </button>
      })}
    </div>
  </section>
}

export default function Home() {
  const [layout, select] = useState(previewLayouts[0])
  useEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
  }, [])
  return <div className="home">
    <Navigation />
    <main>
      <Hero layout={layout} select={select} />
      <section className="home-section" id="examples">
        <h2>Mockup examples</h2>
        <p>Choose a layout to try it with your own screenshots.</p>
        <div className="home-grid">
          {examples.map(example => <a key={example.demo} className="example" href={'/studio?example=' + example.demo}>
            <Mockup {...example} />
            <h3>{example.title}<ArrowUpRight /></h3>
            <p>{layouts[example.layout] ?? models[example.layout].label}</p>
          </a>)}
        </div>
      </section>
      <section className="home-section" id="how">
        <h2>How it works</h2>
        <div className="home-grid">
          {steps.map(([Icon, title, body], index) => <div className="step" key={title}>
            <Icon /><h3>{index + 1}. {title}</h3>
            <p>{body}</p>
          </div>)}
        </div>
        <CreateLink layout={layout} />
      </section>
      <section className="home-section" id="faq">
        <h2>Frequently asked questions</h2>
        {questions.map(([title, answer]) => <details key={title}>
          <summary>{title}<ChevronDown /></summary><p>{answer}</p>
        </details>)}
      </section>
    </main>
    <footer><Wordmark /><a href="#examples">Examples</a><a href="#how">How it works</a><a href="/studio">Open studio <ArrowUpRight /></a></footer>
  </div>
}
