export const STATUSES = ['Present','Absent','Late'];
export function validDate(s){if(typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false; const d=new Date(s+'T00:00:00Z'); return !Number.isNaN(+d)&&d.toISOString().slice(0,10)===s;}
export function summarize(rows,{minimum=75,countLate=true}={}){const present=rows.filter(r=>r.status==='Present').length,absent=rows.filter(r=>r.status==='Absent').length,late=rows.filter(r=>r.status==='Late').length,total=present+absent+late; const raw=total?(present+(countLate?late:0))*100/total:null;return {present,absent,late,total,percentage:raw===null?null:Math.round(raw*100)/100,eligible:raw===null?null:raw>=minimum,minimum,countLate};}
export function completeRoster(codes,records){return Array.isArray(records)&&records.length===codes.length&&codes.length>0&&new Set(records.map(r=>r?.studentCode)).size===codes.length&&records.every(r=>r&&codes.includes(r.studentCode)&&STATUSES.includes(r.status));}
export function csvCell(value){let s=String(value??'');if(/^[\s\u0000-\u001f]*[=+\-@]/.test(s)||/^[\t\r\n]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"';}
export function validEmail(s){return typeof s==='string'&&s.length<=254&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);}
export function validPassword(s){return typeof s==='string'&&s.length>=8&&Buffer.byteLength(s,'utf8')<=72;}
