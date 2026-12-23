"use client";
import {useEffect,useRef,useState} from "react";
import {projects,skills,type Project} from "./projects";
const filters=["すべて","Webアプリ","Webデザイン"] as const;
type Filter=typeof filters[number];
function Cover({p}:{p:Project}){
 return <div className={"cover "+p.theme} aria-hidden="true">
  <div className="cover-grid"/>
  {p.id==="ai"?<div className="art ai"><div className="orb"><span>✳</span></div><div className="mini"><i/><i/><i/></div></div>:
   p.id==="career"?<div className="art career"><b>?</b><span>↗</span><i/></div>:
   p.id==="salon"?<div className="art salon"><div className="arch"/><div className="arch two"/><span>✦</span></div>:
   p.id==="just"?<div className="art just"><span>01</span><i/><b>✳</b></div>:
   p.id==="haru"?<div className="art haru"><div>🌱</div><span>☀</span><i/></div>:
   <div className="art hal"><div/><span>↗</span><i/></div>}
  <span className="cover-word">{p.name}</span>
 </div>
}
export default function Home(){
 const [filter,setFilter]=useState<Filter>("すべて");
 const [selected,setSelected]=useState<Project|null>(null);
 const dialog=useRef<HTMLDialogElement>(null);
 const opener=useRef<HTMLButtonElement|null>(null);
 useEffect(()=>{const el=dialog.current;if(selected&&el&&!el.open)el.showModal();if(!selected&&el?.open)el.close();},[selected]);
 function close(){setSelected(null);opener.current?.focus()}
 return <>
 <a className="skip" href="#main">本文へ移動</a>
 <header className="header"><a className="brand" href="#top" aria-label="トップ"><span className="brand-mark">r<span>.</span></span><span>RYOYA<br/><small>PORTFOLIO</small></span></a><nav aria-label="メインメニュー"><a href="#works">Works</a><a href="#about">About</a><a href="#skills">Skills</a><a href="#contact">Contact ↗</a></nav></header>
 <main id="main">
  <section id="top" className="hero">
   <div className="hero-copy"><p className="eyebrow"><span className="dot"/> WEB DEVELOPMENT & DESIGN</p><h1>Think<span>.</span><br/>Create<span>.</span><br/><em>Build.</em></h1><p className="hero-sub">技術だけでなく、<br className="mobile-break"/>人にも向き合う。</p><p className="intro">下島 遼也です。Web開発とデザインを学びながら、<br className="desktop-break"/>使う人の課題を解決するアプリを制作しています。</p><a className="primary" href="#works">制作作品を見る <span>↓</span></a></div>
   <div className="hero-visual" aria-label="アートワーク：創造性を表現したカラフルな立体文字"><div className="mesh"/><div className="visual-tag">DESIGN<br/>× CODE</div><div className="ring ring-one"/><div className="ring ring-two"/><div className="shape-cube"><span>✳</span></div><div className="sphere"/><div className="sticker">LET'S<br/>CREATE<span>↗</span></div><div className="visual-bottom">RYOYA SHIMOJIMA <span>✦</span></div></div>
  </section>
  <section id="works" className="section">
   <div className="section-head"><div><p className="section-kicker">制作実績</p><h2>Selected works<span>.</span></h2></div><div className="filters" aria-label="作品カテゴリ">{filters.map(f=><button key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div></div>
   <div className="projects">{projects.filter(p=>filter==="すべて"||p.category===filter).map(p=><article className="project" key={p.id}><button className="project-button" onClick={e=>{opener.current=e.currentTarget;setSelected(p)}} aria-label={p.name+"の詳細を見る"}><Cover p={p}/><div className="project-info"><div><p className="category">{p.category} / {p.subtitle}</p><h3>{p.name}</h3></div><span className="arrow">↗</span></div><p className="description">{p.summary}</p><div className="tags">{p.tools.map(t=><span key={t}>{t}</span>)}</div></button></article>)}</div>
   <p className="note">作品のビジュアルは紹介用のオリジナルカバーです。実際の画面キャプチャではありません。</p>
  </section>
  <section id="about" className="section bento"><div className="about-card"><p className="section-kicker">自己紹介</p><h2>About me<span>.</span></h2><h3>下島 遼也</h3><p>Web開発を学び、React、Next.js、PHP、Pythonなどを使った作品制作に取り組んでいます。技術とデザインの両方から、利用者にとって分かりやすいサービスを考えることを大切にしています。</p><p>開発では、目標を明確にし、問題が起きたら原因を整理して解決する姿勢を意識しています。今後はチームでの開発経験を積み、幅広い技術を身につけたいと考えています。</p>
  <p>飲食店のホールスタッフとしてのアルバイトを通じて、相手の立場に立って考え、状況に応じて行動することの大切さを学びました。</p>
<p>
接客では、基本的な言葉遣いやマナーだけでなく、お客様の食事の進み具合や周囲の状況を把握し、次に必要となるサービスを予測して行動することを意識しています。また、予期せぬトラブルやクレームが発生した際にも、自分の感情に左右されず、何を優先すべきかを考え、冷静に対応することを大切にしています。
この意識でお客様から感謝されることが増えました。</p>
<p>
さらに、質の高いサービスを提供するためには、個人の能力だけでなく、スタッフ同士の情報共有や連携、相談しやすい雰囲気づくりが重要であることも学びました。</p>
<p>
これらの経験は飲食業界だけでなく、IT業界におけるシステム開発やチーム制作にも通じると考えています。利用者のニーズを汲み取ること、問題が発生した際に適切な判断をすること、周囲と協力して目標を達成することは、どの業界でも必要とされる能力です。
</p>
<p>
今後は、技術力の向上はもちろん、アルバイトで培った観察力や対応力、コミュニケーション能力を活かし、利用者やチームメンバーから信頼されるエンジニアを目指していきます！</p></div>
<div className="about-side">

  <div className="quote-card">
    <div className="quote-art">✳</div>

    <h3>
      気づく力を、<br />
      つくる力へ。
    </h3>
  </div>

  <div className="strengths-card">
    <p className="section-kicker">私の強み</p>
    <h3>My strengths.</h3>

    <div className="strength-item">
      <span>01</span>
      <h4>観察力</h4>
      <p>相手の状況やニーズを把握し、先を読んで行動する。</p>
    </div>

    <div className="strength-item">
      <span>02</span>
      <h4>対応力</h4>
      <p>予期せぬ問題にも冷静かつ柔軟に対応する。</p>
    </div>

    <div className="strength-item">
      <span>03</span>
      <h4>チームワーク</h4>
      <p>仲間との情報共有や連携を大切にする。</p>
    </div>

  </div>
</div>
</section>
  <section id="skills" className="section"><div className="section-head"><div><p className="section-kicker">学習・使用経験のある技術</p><h2>My toolkit<span>.</span></h2></div></div><div className="skill-grid">{skills.map((s,i)=><article className={"skill-card skill-"+i} key={s.name}><h3>{s.name}</h3><div className="skill-items">{s.items.map(t=><span key={t}>{t}</span>)}</div></article>)}</div></section>
  <section id="contact" className="contact"><div><p className="section-kicker">お問い合わせ・開発実績</p><h2>Let's connect<span>.</span></h2><p>制作実績やソースコードはGitHubからご覧ください。</p></div><a className="contact-link" href="https://github.com/halshimojima" target="_blank" rel="noreferrer">GitHub <span>↗</span></a></section>
 </main>
 <footer><span>© {new Date().getFullYear()} 下島 遼也</span><a href="#top">Back to top ↑</a></footer>
 <dialog ref={dialog} className="detail" aria-label={selected ? selected.name+" 作品詳細" : "作品詳細"} onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===e.currentTarget)close()}}>
  {selected&&<div className="detail-inner"><button className="close" onClick={close} aria-label="詳細を閉じる">×</button><Cover p={selected}/><p className="category">{selected.category}</p><h2>{selected.name}</h2><p>{selected.summary}</p><h3>制作目的</h3><p>{selected.goal}</p><h3>取り組んだこと</h3><ul>{selected.highlights.map(h=><li key={h}>{h}</li>)}</ul><h3>使用技術</h3><div className="tags">{selected.tools.map(t=><span key={t}>{t}</span>)}</div>{selected.demo && (
  <a
    className="primary detail-link"
    href={selected.demo}
    target="_blank"
    rel="noopener noreferrer"
  >
    作品を見る ↗
  </a>
)}{selected.github&&<a className="primary detail-link" target="_blank" rel="noreferrer" href={selected.github}>ソースコードを見る ↗</a>}</div>}
 </dialog>
 </>
}
