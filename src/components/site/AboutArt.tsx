import type { CSSProperties } from "react";

/** Source signals, a shared timeline and useful actions in the semantic page palette. */
export function AboutArt({ step }: { step: number }) {
  const rows = [60, 140, 220, 300];
  const at = (i: number) => ({ "--i": i }) as CSSProperties;
  const lines = (x: number, y: number) => <g className="about-art-copy"><path d={`M${x} ${y}h48M${x} ${y + 13}h34`} /></g>;
  const spark = (x: number, y: number, i: number) => <path className="about-art-spark" style={at(i)} d={`M${x} ${y - 17}Q${x + 2} ${y - 2} ${x + 17} ${y}Q${x + 2} ${y + 2} ${x} ${y + 17}Q${x - 2} ${y + 2} ${x - 17} ${y}Q${x - 2} ${y - 2} ${x} ${y - 17}Z`} />;
  return <svg className="about-page-art" viewBox={step === 1 ? "0 40 400 300" : "0 0 400 360"} fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {step === 0 ? <>
      <g className="about-art-connectors" style={at(0)}><path d="M102 68C156 68 148 164 184 180M102 180H184M102 292C156 292 148 196 184 180" /></g>
      {[34, 146, 258].map((y, i) => <rect key={y} className="about-art-surface" style={at(1 + i)} x="34" y={y} width="68" height="68" rx="15" />)}
      <g className="about-art-icon" style={at(4)}><rect x="51" y="55" width="34" height="30" rx="5"/><path d="M51 65h34M59 50v10M77 50v10M59 73h1m8 0h1m8 0h1" />
        <rect x="55" y="167" width="26" height="29" rx="7"/><path d="M61 167v-9h14v9m-14 29v9h14v-9m-7-11-7-6c-6-7 2-12 7-6 5-6 13-1 7 6Z"/>
        <path d="M52 279h32m-32 10h32m-32 10h22"/></g>
      <circle className="about-art-solid" style={at(5)} cx="211" cy="180" r="34"/>{spark(211, 180, 6)}
      <path className="about-art-icon" style={at(7)} d="M245 180h39m-8-7 8 7-8 7"/>
      {[0, 1, 2].map(i => <rect key={i} className="about-art-surface about-art-stack" style={at(8 + i)} x={299 + i * 11} y={151 - i * 12} width="57" height="68" rx="10"/>)}
      <path className="about-art-icon" style={at(11)} d="M312 202v-16h6v16m7 0v-26h6v26m7 0v-36h6v36"/>
    </> : step === 1 ? <>
      <path className="about-art-connectors" style={at(0)} d="M20 191H380M116 191v66q0 24 24 24h15m-8-7 8 7-8 7M290 191v66q0 24-24 24h-15m8-7-8 7 8 7"/>
      {[42, 116, 195, 250, 290, 367].map((x, i) => <circle key={x} className={x === 116 || x === 290 ? "about-art-solid" : "about-art-surface"} style={at(1 + i)} cx={x} cy="191" r="8"/>)}
      <rect className="about-art-surface" style={at(7)} x="60" y="85" width="112" height="70" rx="13"/><rect className="about-art-surface" style={at(8)} x="234" y="85" width="112" height="70" rx="13"/>
      <path className="about-art-icon" style={at(9)} d="m110 155 6 8 6-8m162 0 6 8 6-8M116 163v20m174-20v20M92 105c-18 2-18 29 0 30 8 0 13-4 15-10-13 5-23-6-15-20Z"/>
      <path className="about-art-accent" style={at(10)} d="m262 134-11-10c-13-13 4-26 11-13 7-13 24 0 11 13Z"/>{lines(112, 112)}{lines(286, 112)}
      <rect className="about-art-solid" style={at(11)} x="133" y="256" width="135" height="62" rx="12"/>{spark(159, 287, 12)}{lines(192, 281)}
    </> : <>
      <g className="about-art-connectors" style={at(0)}>{rows.map(y => <path key={y} d={`M113 180C160 180 124 ${y} 174 ${y}H191`}/>)}</g>
      <circle className="about-art-solid" style={at(1)} cx="73" cy="180" r="40"/>{spark(73, 180, 2)}
      {rows.map((y,i) => <g key={y} className="about-art-row" style={at(3 + i)}><rect className="about-art-surface" x="191" y={y - 30} width="177" height="60" rx="12"/>{lines(260, y - 5)}<circle cx="224" cy={y} r="15"/>{i === 0 ? <path d={`M224 ${y-2}v9m0-16v1`}/> : i === 1 ? <path d={`M219 ${y-5}c0-8 12-8 12 0 0 5-7 4-7 10m0 5v1`}/> : i === 2 ? <path d={`m216 ${y} 6 6 11-13`}/> : <path d={`m215 ${y+9} 13-13m-8-7c-5 8 4 17 12 12m-4-10-4 5 5 4 5-4`}/>}</g>)}
    </>}
  </svg>;
}
