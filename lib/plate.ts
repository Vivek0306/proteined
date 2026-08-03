export const BOWL_BLUE = '#26339C';
export const BOWL_DARK = '#1A2478';
export const BOWL_LIGHT = '#3A48B4';

const shadow = (cx = 140, cy = 164, rx = 74, ry = 9) =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#1B2036" opacity=".10"/>`;

const bowl = () => `
  ${shadow()}
  <path d="M74 104h132c0 32-27 57-66 57s-66-25-66-57z" fill="${BOWL_BLUE}"/>
  <path d="M74 104h132c0 7-1.4 13.6-4 19.6H78c-2.6-6-4-12.6-4-19.6z" fill="${BOWL_DARK}"/>
  <path d="M84 108h112c-1.6 24-22 42-56 42s-54.4-18-56-42z" fill="${BOWL_LIGHT}" opacity=".45"/>
  <ellipse cx="140" cy="104" rx="66" ry="7.6" fill="${BOWL_DARK}"/>
  <path d="M112 158h56c-8.4 2.8-17.6 4.2-28 4.2s-19.6-1.4-28-4.2z" fill="${BOWL_DARK}"/>`;

const board = () => `
  ${shadow(140, 158, 78, 8)}
  <rect x="60" y="112" width="160" height="14" rx="7" fill="#C9A878"/>
  <rect x="60" y="112" width="160" height="6" rx="3" fill="#DCBF92"/>
  <circle cx="212" cy="119" r="2.6" fill="#B08F60"/>`;

const mound = (fill: string) => `<path d="M84 102c0-17 25-29 56-29s56 12 56 29z" fill="${fill}"/>`;

function fillet(col: string, dark: string) {
  return `<path d="M-23-9c4-4 12-6 23-6s19 2 23 6c3 4 3 11 0 15-4 5-12 7-23 7s-19-2-23-7c-3-4-3-11 0-15z" fill="${col}"/>
  <g stroke="${dark}" stroke-width="2.2" stroke-linecap="round" opacity=".75"><path d="M-14-6l4 12M-2-7l4 13M10-6l4 12"/></g>
  <path d="M-23-6c4-3 12-5 23-5 6 0 12 1 16 2-8 1-30 4-39 3z" fill="#fff" opacity=".16"/>`;
}

function cubes(top: string, side: string) {
  return `<g stroke="${side}" stroke-width="1.2">
    <rect x="-20" y="-6" width="13" height="13" rx="2.6" fill="${top}"/>
    <rect x="-5" y="-2" width="12" height="12" rx="2.6" fill="${top}"/>
    <rect x="8" y="-7" width="12" height="12" rx="2.6" fill="${top}"/></g>
    <g fill="${side}" opacity=".55"><rect x="-18" y="-4" width="9" height="2.6" rx="1.3"/><rect x="10" y="-5" width="8" height="2.6" rx="1.3"/></g>`;
}

type StFn = (col?: string) => string;

const riceWhiteFn: StFn = () => bowl().replace('<ellipse cx="140" cy="104" rx="66"',
    mound('#F8F5EC') + `
    <g fill="#EBE3D0">
      <ellipse cx="112" cy="92" rx="6" ry="3.4" transform="rotate(-18 112 92)"/>
      <ellipse cx="140" cy="84" rx="6" ry="3.4" transform="rotate(9 140 84)"/>
      <ellipse cx="168" cy="92" rx="6" ry="3.4" transform="rotate(20 168 92)"/>
      <ellipse cx="126" cy="98" rx="5.4" ry="3" transform="rotate(-8 126 98)"/>
      <ellipse cx="156" cy="99" rx="5.4" ry="3" transform="rotate(14 156 99)"/>
    </g>
    <ellipse cx="140" cy="104" rx="66"`);

const riceBrownFn: StFn = () => bowl().replace('<ellipse cx="140" cy="104" rx="66"',
    mound('#D9C4A0') + `
    <g fill="#C3AB84">
      <ellipse cx="114" cy="92" rx="6" ry="3.4" transform="rotate(-16 114 92)"/>
      <ellipse cx="140" cy="84" rx="6" ry="3.4"/>
      <ellipse cx="166" cy="92" rx="6" ry="3.4" transform="rotate(18 166 92)"/>
      <ellipse cx="128" cy="99" rx="5.4" ry="3"/>
      <ellipse cx="154" cy="99" rx="5.4" ry="3"/>
    </g>
    <ellipse cx="140" cy="104" rx="66"`);

const noodlesFn: StFn = () => bowl().replace('<ellipse cx="140" cy="104" rx="66"',
    mound('#E8C96A') + `
    <g stroke="#F0DA92" stroke-width="3.4" fill="none" stroke-linecap="round">
      <path d="M96 96c10-9 22-5 30-12 9 8 20 2 27 9"/>
      <path d="M154 92c9-9 21-4 28-11"/>
      <path d="M100 86c11-8 22-3 31-10 7 7 18 1 25 8"/>
      <path d="M108 101c10-7 21-3 28-9 7 7 17 1 24 7"/>
    </g>
    <ellipse cx="140" cy="104" rx="66"`);

const oatsFn: StFn = () => bowl().replace('<ellipse cx="140" cy="104" rx="66"',
    mound('#E7D6B0') + `
    <g fill="#D5C193">
      <ellipse cx="116" cy="92" rx="5.6" ry="3.2" transform="rotate(-18 116 92)"/>
      <ellipse cx="140" cy="86" rx="5.6" ry="3.2" transform="rotate(12 140 86)"/>
      <ellipse cx="164" cy="93" rx="5.6" ry="3.2" transform="rotate(-14 164 93)"/>
      <ellipse cx="128" cy="99" rx="5" ry="2.9"/><ellipse cx="152" cy="99" rx="5" ry="2.9"/>
    </g>
    <ellipse cx="140" cy="104" rx="66"`);

const greensBaseFn: StFn = () => bowl().replace('<ellipse cx="140" cy="104" rx="66"',
    mound('#7FA855') + `
    <g fill="#95BC66">
      <path d="M100 98c8-12 18-14 24-10-5 9-14 13-24 10z"/>
      <path d="M180 98c-8-12-18-14-24-10 5 9 14 13 24 10z"/>
      <path d="M128 88c6-11 16-13 22-9-4 9-13 12-22 9z"/>
    </g>
    <ellipse cx="140" cy="104" rx="66"`);

const bunFn: StFn = () => board() + `
  <path d="M96 112h88c4 0 7-3 7-7 0-5-6-9-16-9h-70c-10 0-16 4-16 9 0 4 3 7 7 7z" fill="#DFA75E"/>
  <path d="M96 112h88c4 0 7-3 7-7H89c0 4 3 7 7 7z" fill="#CB9049"/>
  <path d="M92 96c0-3 8-6 20-6h56c12 0 20 3 20 6z" fill="#F0DFC0"/>`;

const breadFn: StFn = () => board() + `
  <g transform="rotate(-5 118 104)"><path d="M92 112h52c3 0 5-2 5-5V96c0-3-2-5-5-5H92c-3 0-5 2-5 5v11c0 3 2 5 5 5z" fill="#EBD5A8"/>
  <path d="M92 91h52c3 0 5 2 5 5H87c0-3 2-5 5-5z" fill="#F5EBD2"/></g>
  <g transform="rotate(5 168 104)"><path d="M142 112h50c3 0 5-2 5-5V96c0-3-2-5-5-5h-50c-3 0-5 2-5 5v11c0 3 2 5 5 5z" fill="#E7CE9E"/>
  <path d="M142 91h50c3 0 5 2 5 5h-60c0-3 2-5 5-5z" fill="#F2E6C8"/></g>`;

const tortillaFn: StFn = () => board() + `
  <ellipse cx="140" cy="102" rx="58" ry="16" fill="#EBD3A0"/>
  <ellipse cx="140" cy="99" rx="58" ry="16" fill="#F4E6C6"/>
  <g fill="#E0C48C"><circle cx="116" cy="97" r="2.6"/><circle cx="150" cy="94" r="2.2"/><circle cx="168" cy="101" r="2.4"/><circle cx="128" cy="104" r="2"/></g>`;

const filletTandooriFn: StFn = () => fillet('#B8482F', '#8F3320');
const filletPeriFn: StFn = () => fillet('#C4552B', '#98401F');
const filletTawookFn: StFn = () => fillet('#D18B3C', '#A96A26');
const filletGochuFn: StFn = () => fillet('#A93A2C', '#7F2A1F');

const fishFn: StFn = () => `<path d="M-24-8c5-4 13-6 20-6 9 0 17 4 21 9l7-6-1 11 1 11-7-6c-4 5-12 9-21 9-7 0-15-2-20-6-3-4-3-12 0-16z" fill="#E6C9B4"/>
  <g stroke="#CFAA92" stroke-width="1.6" fill="none"><path d="M-14-4h22M-14 2h22M-14 8h20"/></g>
  <circle cx="-17" cy="-1" r="1.6" fill="#8A6A52"/>`;

const prawnsFn: StFn = () => `<g fill="#E88B6A" stroke="#C96C4C" stroke-width="1.4">
  <path d="M-18 4c-4-8 1-16 9-17 7-1 12 4 11 9-1 4-5 5-7 2"/>
  <path d="M2 8c-4-8 1-16 9-17 7-1 12 4 11 9-1 4-5 5-7 2"/></g>`;

const popcornFn: StFn = () => `<g fill="#D8A24E" stroke="#B8832F" stroke-width="1.2">
  <path d="M-20-4c-3-6 2-11 8-10 5-6 14-3 14 4 4 4 1 11-5 11-5 4-13 2-14-3-2 0-3-1-3-2z"/>
  <path d="M4 2c-3-6 2-11 8-10 5-5 13-2 13 4 4 4 1 10-5 10-5 4-12 2-13-2-2 0-3-1-3-2z"/></g>
  <g fill="#EFC479" opacity=".55"><circle cx="-14" cy="-6" r="2.4"/><circle cx="10" cy="0" r="2.2"/></g>`;

const eggWhiteFn: StFn = () => `<g fill="#FCFAF4" stroke="#E5DFD0" stroke-width="1.3">
  <ellipse cx="-11" cy="0" rx="12" ry="8.4"/><ellipse cx="10" cy="3" rx="11" ry="7.8"/></g>`;

const eggWholeFn: StFn = () => `<path d="M-20 2c-4-8 2-14 9-13 3-6 12-7 16-2 7-1 12 5 10 11-2 6-10 8-18 8-9 0-15-1-17-4z" fill="#FCFAF4"/>
  <circle cx="0" cy="-1" r="7" fill="#EFB43C"/><circle cx="-2" cy="-3" r="2.4" fill="#F7CC6E"/>`;

const paneerFn: StFn = () => cubes('#FBF8F0', '#E7E0CE');
const tofuFn: StFn = () => cubes('#F5EDD4', '#E0D5B4');

const soyaFn: StFn = () => `<g fill="#B98B5A" stroke="#9A7045" stroke-width="1.2">
  <ellipse cx="-14" cy="-3" rx="7.4" ry="6"/><ellipse cx="2" cy="2" rx="7" ry="5.6"/><ellipse cx="15" cy="-4" rx="6.6" ry="5.4"/></g>
  <g fill="#CDA478" opacity=".7"><circle cx="-15" cy="-4" r="1.8"/><circle cx="1" cy="1" r="1.6"/></g>`;

const rajmaFn: StFn = () => `<g fill="#8C3A2E" stroke="#6E2A20" stroke-width="1.1">
  <path d="M-18-2c0-4 4-7 8-6 5 1 6 7 3 10-4 3-11 1-11-4z"/>
  <path d="M-2 4c0-4 4-7 8-6 5 1 6 7 3 10-4 3-11 1-11-4z"/>
  <path d="M10-4c0-4 4-7 8-6 5 1 6 7 3 10-4 3-11 1-11-4z"/></g>`;

const chickpeasFn: StFn = () => `<g fill="#D9B778" stroke="#B99553" stroke-width="1.1">
  <circle cx="-15" cy="-1" r="6.4"/><circle cx="0" cy="3" r="6"/><circle cx="14" cy="-2" r="5.8"/></g>
  <g fill="#EBD2A2" opacity=".8"><circle cx="-17" cy="-3" r="1.8"/><circle cx="-2" cy="1" r="1.6"/></g>`;

const scoopFn: StFn = () => `<path d="M-16 4c0-9 7-15 16-15s16 6 16 15z" fill="#FBF6EA"/>
  <path d="M-16 4h32c0 3-7 5-16 5S-16 7-16 4z" fill="#EDE4CE"/>
  <g fill="#FFF" opacity=".9"><circle cx="-6" cy="-6" r="1.7"/><circle cx="6" cy="-8" r="1.4"/><circle cx="1" cy="-3" r="1.2"/></g>`;

const lettuceFn: StFn = () => `<g fill="#7FA855"><path d="M-18 4c-2-9 5-16 13-15 6 1 9 7 6 12-4 6-16 8-19 3z"/>
  <path d="M2 6c-1-8 6-14 13-13 6 1 8 6 5 11-3 5-16 7-18 2z"/></g>
  <g fill="#95BC66" opacity=".85"><path d="M-14 0c3-4 8-5 11-3-3 4-8 5-11 3z"/><path d="M6 2c3-4 8-5 11-3-3 4-8 5-11 3z"/></g>`;

const tomcukeFn: StFn = () => `<circle cx="-11" cy="0" r="9" fill="#C94B36"/><circle cx="-11" cy="0" r="5.6" fill="#E0705A"/>
  <g stroke="#C94B36" stroke-width="1.2"><path d="M-11-5v10M-16 0h10"/></g>
  <circle cx="10" cy="2" r="8.4" fill="#BFD79A"/><circle cx="10" cy="2" r="5.2" fill="#DCEBC0"/>
  <g fill="#A9C57E"><circle cx="10" cy="2" r="1.6"/></g>`;

const slawFn: StFn = () => `<g stroke="#E8EBD8" stroke-width="3" fill="none" stroke-linecap="round">
  <path d="M-20 2c8-6 16-2 22-6"/><path d="M-14 8c8-6 18-3 24-7"/><path d="M-4-4c8-5 16-1 22-5"/></g>
  <g stroke="#C98BA8" stroke-width="2.2" fill="none" stroke-linecap="round"><path d="M-8 5c7-4 14-1 19-4"/></g>`;

const capsicumFn: StFn = () => `<g fill="none" stroke-width="4.4">
  <ellipse cx="-11" cy="0" rx="8" ry="6" stroke="#5C8C3E"/>
  <ellipse cx="11" cy="2" rx="7.4" ry="5.6" stroke="#D06A2C"/></g>`;

const mushroomFn: StFn = () => `<g><path d="M-20-1c0-7 6-12 12-12s12 5 12 12z" fill="#C8A279"/><rect x="-11" y="-1" width="6" height="8" rx="2.4" fill="#E0C6A4"/>
  <path d="M2 4c0-6 5-10 10-10s10 4 10 10z" fill="#B8906A"/><rect x="9" y="4" width="5" height="6" rx="2" fill="#D6BB98"/></g>`;

const spinachFn: StFn = () => `<g fill="#3F6B33"><path d="M-18 6c-3-10 4-17 12-16 4 1 5 6 2 10-4 5-12 9-14 6z"/>
  <path d="M0 8c-3-10 4-17 12-16 4 1 5 6 2 10-4 5-12 9-14 6z"/></g>
  <g stroke="#5C8C43" stroke-width="1.1"><path d="M-8 0l-6 6M10 2l-6 6"/></g>`;

const kimchiFn: StFn = () => `<g stroke="#B8412A" stroke-width="3.2" fill="none" stroke-linecap="round">
  <path d="M-18 2c8-6 16-2 22-6"/><path d="M-12 8c8-6 18-3 24-7"/></g>
  <g stroke="#D96A45" stroke-width="2.4" fill="none" stroke-linecap="round"><path d="M-6-4c7-4 14 0 19-4"/></g>`;

const pickleFn: StFn = () => `<g fill="none" stroke="#C97BA0" stroke-width="3.4"><ellipse cx="-11" cy="0" rx="7.6" ry="5.4"/></g>
  <g fill="#6E9B4A"><ellipse cx="9" cy="2" rx="6.4" ry="4.4"/><ellipse cx="9" cy="2" rx="3.4" ry="2.2" fill="#A8C97E"/></g>`;

const salsaFn: StFn = () => `<g fill="#EFC24E"><circle cx="-16" cy="-2" r="3.4"/><circle cx="-8" cy="3" r="3"/><circle cx="2" cy="-3" r="3.2"/><circle cx="12" cy="2" r="3"/></g>
  <g fill="#8C3A2E"><circle cx="-4" cy="-6" r="3"/><circle cx="8" cy="-5" r="2.8"/><circle cx="18" cy="-1" r="2.6"/></g>`;

const sweetpotFn: StFn = () => `<g fill="#D9832F" stroke="#B8681F" stroke-width="1.1">
  <rect x="-19" y="-6" width="12" height="12" rx="2.6"/><rect x="-4" y="-2" width="11" height="11" rx="2.6"/><rect x="9" y="-7" width="11" height="11" rx="2.6"/></g>
  <g fill="#EBA05A" opacity=".7"><rect x="-17" y="-4" width="8" height="3" rx="1.5"/><rect x="11" y="-5" width="7" height="3" rx="1.5"/></g>`;

const drizzleFn: StFn = (col: string = '#fff') => `<path d="M-30 0c8-8 14 8 22 0s14 8 22 0s14 8 18 2" fill="none" stroke="${col}" stroke-width="4.4" stroke-linecap="round" opacity=".95"/>
  <circle cx="26" cy="6" r="2.6" fill="${col}"/><circle cx="-26" cy="5" r="2.2" fill="${col}"/>`;

const cheeseFn: StFn = () => `<g transform="rotate(-12)"><rect x="-15" y="-11" width="30" height="22" rx="3" fill="#F0B531"/>
  <rect x="-15" y="-11" width="30" height="7" rx="3" fill="#F6C95F"/>
  <g fill="#E0A121"><circle cx="-6" cy="2" r="2.2"/><circle cx="6" cy="-2" r="1.8"/></g></g>`;

const fetaFn: StFn = () => `<g fill="#FBF9F3" stroke="#E4DECE" stroke-width="1.1">
  <rect x="-16" y="-4" width="9" height="8" rx="1.8" transform="rotate(-12 -11 0)"/>
  <rect x="-3" y="-6" width="8" height="7" rx="1.8" transform="rotate(9 1 -2)"/>
  <rect x="8" y="-2" width="8" height="7" rx="1.8" transform="rotate(-6 12 1)"/></g>`;

const avocadoFn: StFn = () => `<g><path d="M-14 8c-5-8-2-19 6-22 7-3 13 3 12 11-1 7-13 16-18 11z" fill="#7FA855"/>
  <path d="M-11 5c-4-6-1-14 5-16 5-2 9 2 8 8-1 5-9 11-13 8z" fill="#C8D98F"/>
  <ellipse cx="-3" cy="-2" rx="4" ry="5" fill="#8A6A3C"/></g>`;

const almondFn: StFn = () => `<g fill="#D9B78C" stroke="#B8955F" stroke-width="1.1">
  <ellipse cx="-8" cy="0" rx="6" ry="9" transform="rotate(-20 -8 0)"/>
  <ellipse cx="7" cy="2" rx="5.6" ry="8.4" transform="rotate(16 7 2)"/></g>`;

const walnutFn: StFn = () => `<g fill="#B08355" stroke="#8A6238" stroke-width="1.1">
  <ellipse cx="-8" cy="0" rx="8" ry="7"/><ellipse cx="8" cy="2" rx="7.4" ry="6.4"/></g>
  <g stroke="#8A6238" stroke-width="1" fill="none"><path d="M-8-6v12M-14 0h12M8-4v12M2 2h12"/></g>`;

const pbutterFn: StFn = () => `<path d="M-16 4c0-8 7-13 16-13s16 5 16 13c0 3-7 5-16 5s-16-2-16-5z" fill="#B77F3E"/>
  <path d="M-11 0c4-4 9-5 14-3-4 4-10 5-14 3z" fill="#D19E5C" opacity=".8"/>`;

const seedsFn: StFn = () => `<g fill="#7C9A4E" stroke="#5F7A38" stroke-width="1">
  <ellipse cx="-14" cy="-2" rx="4.4" ry="6" transform="rotate(-24 -14 -2)"/>
  <ellipse cx="-2" cy="3" rx="4.2" ry="5.8" transform="rotate(12 -2 3)"/>
  <ellipse cx="10" cy="-3" rx="4.2" ry="5.8" transform="rotate(-8 10 -3)"/></g>`;

const pomegranateFn: StFn = () => `<g fill="#B02A45"><circle cx="-14" cy="-2" r="3.4"/><circle cx="-5" cy="3" r="3.2"/><circle cx="4" cy="-3" r="3.4"/><circle cx="13" cy="2" r="3"/><circle cx="19" cy="-4" r="2.6"/></g>
  <g fill="#D9556A" opacity=".8"><circle cx="-15" cy="-3" r="1.2"/><circle cx="3" cy="-4" r="1.2"/></g>`;

const bananaFn: StFn = () => `<g fill="#F2DE9A" stroke="#D9C070" stroke-width="1.2">
  <circle cx="-10" cy="0" r="8"/><circle cx="6" cy="4" r="7.4"/></g>
  <g fill="#FBF3D2"><circle cx="-10" cy="0" r="4.6"/><circle cx="6" cy="4" r="4.2"/></g>`;

const mangoFn: StFn = () => `<g><path d="M-16 8c-4-9 1-19 10-21 8-2 12 5 10 13-2 7-16 14-20 8z" fill="#EFA430"/>
  <path d="M-12 5c-3-6 1-13 7-15 5-1 8 4 6 9-2 5-11 10-13 6z" fill="#F7C463"/></g>`;

const coconutFn: StFn = () => `<g fill="#FBF9F3" stroke="#E2DCCC" stroke-width="1.1">
  <path d="M-16-2c6-4 12-4 16 0-5 4-12 4-16 0z"/><path d="M-4 4c6-4 12-4 16 0-5 4-12 4-16 0z"/><path d="M2-6c6-4 12-4 16 0-5 4-12 4-16 0z"/></g>`;

const oilshineFn: StFn = () => `<g fill="#E8C05A" opacity=".92"><ellipse cx="-10" cy="0" rx="4.6" ry="3"/><ellipse cx="3" cy="3" rx="3.6" ry="2.4"/><ellipse cx="12" cy="-2" rx="3" ry="2"/></g>
  <g fill="#FBEBB8" opacity=".9"><ellipse cx="-11" cy="-1" rx="1.8" ry="1.1"/></g>`;

export const ST: Record<string, StFn> = {
  riceWhite: riceWhiteFn,
  riceBrown: riceBrownFn,
  noodles: noodlesFn,
  oats: oatsFn,
  greensBase: greensBaseFn,
  bun: bunFn,
  bread: breadFn,
  tortilla: tortillaFn,
  filletTandoori: filletTandooriFn,
  filletPeri: filletPeriFn,
  filletTawook: filletTawookFn,
  filletGochu: filletGochuFn,
  fish: fishFn,
  prawns: prawnsFn,
  popcorn: popcornFn,
  eggWhite: eggWhiteFn,
  eggWhole: eggWholeFn,
  paneer: paneerFn,
  tofu: tofuFn,
  soya: soyaFn,
  rajma: rajmaFn,
  chickpeas: chickpeasFn,
  scoop: scoopFn,
  lettuce: lettuceFn,
  tomcuke: tomcukeFn,
  slaw: slawFn,
  capsicum: capsicumFn,
  mushroom: mushroomFn,
  spinach: spinachFn,
  kimchi: kimchiFn,
  pickle: pickleFn,
  salsa: salsaFn,
  sweetpot: sweetpotFn,
  drizzle: drizzleFn,
  cheese: cheeseFn,
  feta: fetaFn,
  avocado: avocadoFn,
  almond: almondFn,
  walnut: walnutFn,
  pbutter: pbutterFn,
  seeds: seedsFn,
  pomegranate: pomegranateFn,
  banana: bananaFn,
  mango: mangoFn,
  coconut: coconutFn,
  oilshine: oilshineFn,
};

export const BASE_IDS = ['riceWhite', 'riceBrown', 'noodles', 'oats', 'greensBase', 'bun', 'bread', 'tortilla'];
export const SIDE_STICKERS = ['banana', 'mango', 'avocado'];
export const SLOTS: Record<string, [number, number][]> = {
  protein: [[140, 80], [115, 86], [165, 86], [127, 71], [153, 71]],
  veg: [[108, 79], [172, 79], [140, 67], [120, 91], [160, 91]],
  sauce: [[140, 73], [140, 64], [140, 82]],
  top: [[124, 62], [157, 60], [106, 68], [174, 66], [140, 54]],
  side: [[38, 146], [242, 146], [42, 116], [238, 116]],
};
