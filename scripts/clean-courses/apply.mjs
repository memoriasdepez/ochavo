// Formato limpio (diciembre de 2026) para Acciones, ETFs y Análisis técnico.
// build-course.mjs aplica estas fuentes como última etapa: los JSON de src/content conservan el
// contenido anterior (y sus pruebas de integridad), y la app recibe la versión limpia.
import {attachCompanyExample} from './stocks/company-examples.mjs';
import {TRACKS,worldNumber} from '../../src/tracks.js';
import {readdir} from 'node:fs/promises';
import {compileExercise,plainCheck,figureCheck} from '../crypto-v3/compile.mjs';
export const CLEAN_REVISION='limpio-2026-12';
export const FOUNDATIONS_REVISION='acciones-inicio-2026-12-13';
export const BUSINESS_REVISION='acciones-negocio-2026-12-15';
export const MARKET_REVISION='acciones-mercado-2026-12-17';
export const VOLUME_REVISION='acciones-volumen-2026-12-17';
export const LUMBRE_REVISION='acciones-lumbre-2026-12-17';
// La edición de texto en 3.1 y 3.3 permite conservar las respuestas en curso.
export const TIME_REVISION='acciones-tiempo-2026-12-17';
function stockRevision(world,id){
  if(world===48)return TIME_REVISION;
  if(world===46)return BUSINESS_REVISION;
  if(world===47 && (id===undefined||id===479))return LUMBRE_REVISION;
  if(world===47 && id===476)return VOLUME_REVISION;
  if(world===47 && [473,474,475].includes(id))return MARKET_REVISION;
  return FOUNDATIONS_REVISION;
}
export const CLEAN_TRACKS=['stocks','etfs','technical'];
const root=new URL('../../',import.meta.url);

export async function loadCleanWorlds(tracks=CLEAN_TRACKS){
  const out=[];
  for(const track of tracks){
    const dir=new URL(`scripts/clean-courses/${track}/`,root);
    const files=(await readdir(dir).catch(()=>[])).filter(f=>/^world-\d+\.mjs$/.test(f));
    for(const f of files)out.push((await import(new URL(f,dir).href)).default);
  }
  return out;
}

/** Compiles one world source into full steps per lesson id; returns {steps:Map, problems}. */
export function compileCleanWorld(src,{strict=false}={}){
  // Al construir solo se exige lo que el motor necesita; check.mjs aplica además las reglas de redacción.
  const problems=[],fail=m=>{if(strict||!/ (explanation|hint) \(/.test(m))problems.push(m);},steps=new Map();
  for(const l of src.lessons){
    const where=`${src.track} · lección ${l.id}`;
    const compiled=l.steps.map((raw,k)=>{
      const sw=where+' · paso '+(k+1);
      figureCheck(raw.figure,sw,fail);
      if(raw.type==='learn'){
        if(!raw.title?.trim()||!raw.body?.trim())fail(sw+' learn needs title and body');
        return {...raw};
      }
      const s=compileExercise(raw,sw,fail);plainCheck(s,sw,fail,false);
      return s;
    });
    if(src.track==='stocks')attachCompanyExample(l.id,compiled);
    steps.set(l.id,compiled);
  }
  return {steps,problems};
}

/** Replaces the steps of every lesson that has a clean source, and marks it for the clean layout. */
export function applyCleanCourses(lessons,worlds,exams,groups){
  const problems=[];
  for(const src of worlds){
    const rewrite=src.track==='stocks'&&src.world>=45&&src.world<=49;
    if(rewrite){
      const {world,group,exam}=src;
      if(!group?.title||!group.sub||src.lessons.length!==10||src.lessons.some((l,i)=>l.id!==10*world+i||!l.title||!l.summary||!l.takeaway)
        ||!Array.isArray(exam)||exam.length!==10||src.examCopy)throw Error('Mundo de iniciación incompleto: '+world);
      if(groups)groups[world]={title:group.title,short:group.short||group.title,sub:group.sub};
      const steps=exam.map((q,i)=>{
        const where='Acciones · examen '+world+' · pregunta '+(i+1);
        const fail=m=>problems.push(m);
        if(q.activity)fail(where+' usa una actividad de práctica');
        const step={...q};
        plainCheck(step,where,fail,true);
        figureCheck(step.figure,where,fail);
        return step;
      });
      exams[world]={id:world,title:src.examTitle||'Examen '+worldNumber(world)+' · '+group.title,summary:group.sub,editorialRevision:stockRevision(world),steps};
    }
    // Las correcciones de redacción del examen no cambian claves ni puntuación.
    if(exams)for(const [i,copy] of Object.entries(src.examCopy||{})){
      const step=exams[src.world]?.steps[i];
      if(!step||Object.keys(copy).some(k=>!['body','title','options','explanation','hint'].includes(k))
         ||(copy.options&&(copy.options.length!==step.options?.length||copy.options.some(o=>typeof o.text!=='string'||Object.keys(o).length!==1)))){
        problems.push('Texto de examen inválido en el mundo '+src.world+', paso '+i);
        continue;
      }
      const {options,...text}=copy;
      Object.assign(step,text);
      if(options)step.options.forEach((option,j)=>{option.text=options[j].text;});
    }
    const {steps,problems:p}=compileCleanWorld(src);problems.push(...p);
    for(const [id,list] of steps){
      const lesson=lessons[id];
      if(!lesson){problems.push(`${src.track}: la lección ${id} no existe`);continue;}
      if(list.length!==lesson.steps.length||list.some((s,i)=>(s.type==='learn')!==(lesson.steps[i].type==='learn')))problems.push(`${src.track} · lección ${id}: los pasos deben conservar su número y su orden (explicación/ejercicio)`);
      const source=src.lessons.find(item=>item.id===id);
      if(rewrite){
        // Retain progress keys and the reward slots, never the previous topic's copy or citations.
        const {title,summary,takeaway}=source;
        const previous=TRACKS[0].lessonIds[TRACKS[0].lessonIds.indexOf(id)-1];
        lessons[id]={id,title,short:source.short||title,subtitle:src.group.title,summary,takeaway,
          minutes:source.minutes||lesson.minutes,prerequisites:previous===undefined?[]:[previous],clean:true,directStart:true,
          story:{scene:title,text:source.hook||summary,hideDuringPractice:true},steps:list,editorialRevision:stockRevision(src.world,id)};
        continue;
      }
      if(source.summaryFromIntro)lesson.summary=list[0].body;
      if(source.storyText&&lesson.story)lesson.story.text=source.storyText;
      lesson.steps=list;lesson.clean=true;lesson.directStart=true;
      // En la lección solo quedan título, texto, gráfico y opciones: la frase de la historia sigue en la ficha del punto.
      if(lesson.story)lesson.story={...lesson.story,hideDuringPractice:true};
      lesson.editorialRevision=(lesson.editorialRevision?lesson.editorialRevision+'+':'')+CLEAN_REVISION;
    }
  }
  if(problems.length)throw Error('Formato limpio: hay problemas:\n - '+problems.join('\n - '));
}
