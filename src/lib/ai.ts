import {callAI} from '../aiClient';
type Analysis={answers?:{question:string;answer:string;hasGap?:boolean}[];gaps:{type:string;description:string}[];score:number;brief:string[]};
export const extractDiagnosticFromProse=(prose:string)=>callAI<Analysis>('fit.extract',{prose});
export const generateAnalysisFromAnswers=(answers:{question:string;answer:string}[])=>callAI<Analysis>('fit.analyze',{answers:answers.map(a=>a.answer)});
