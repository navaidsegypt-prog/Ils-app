// الصق الكود ده في Google Sheet: Extensions > Apps Script
const PW = 'غيّر_كلمة_السر_دي';   // نفس كلمة السر اللي هتكتبها في التطبيق
const H = ['id','ts','user','E','N','belt','ap','state','h','dev','dist','ang','note'];
function sh_(){const ss=SpreadsheetApp.getActiveSpreadsheet();let s=ss.getSheetByName('Log')||ss.insertSheet('Log');if(s.getLastRow()===0)s.appendRow(H);return s;}
function out_(o){return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);}
function doPost(e){
  try{
    const d=JSON.parse(e.postData.contents);
    if(d.pw!==PW)return out_({ok:false,err:'pw'});
    const s=sh_(),n=s.getLastRow();
    const ids=new Set(n>1?s.getRange(2,1,n-1,1).getValues().map(r=>String(r[0])):[]);
    const rows=d.rows.filter(r=>!ids.has(String(r.id))).map(r=>H.map(k=>r[k]===undefined?'':r[k]));
    if(rows.length)s.getRange(n+1,1,rows.length,H.length).setValues(rows);
    return out_({ok:true,added:rows.length});
  }catch(x){return out_({ok:false,err:String(x)});}
}
function doGet(e){
  if((e.parameter.pw||'')!==PW)return out_({ok:false,err:'pw'});
  const s=sh_(),n=s.getLastRow();
  const v=n>1?s.getRange(2,1,n-1,H.length).getValues():[];
  return out_({ok:true,rows:v.map(r=>{const o={};H.forEach((k,i)=>o[k]=r[i]);return o;})});
}
