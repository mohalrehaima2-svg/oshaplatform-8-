const R=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{"Content-Type":"application/json","Cache-Control":"no-store"}});
const sha=async t=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t)))].map(x=>x.toString(16).padStart(2,"0")).join("");
const norm=t=>String(t||"").toUpperCase().replace(/[^A-Z2-9]/g,"");
export async function onRequestPost({request,env}){
 const j=await request.json().catch(()=>null)||{};
 const st=await env.DB.prepare("select token_hash from students where id=?").bind(String(j.id||"")).first();
 if(!st||st.token_hash!==await sha(String(j.token||"")))return R({error:"auth"},401);
 const n=x=>Math.max(0,Math.min(1e6,Number(x)|0)),m=(Array.isArray(j.m)?j.m:[]).slice(0,200).map(x=>String(x).slice(0,120));
 let state=j.state&&typeof j.state==="object"?JSON.stringify(j.state):null;if(state&&state.length>80000)state=null;
 await env.DB.prepare("insert into progress(student_id,points,level,units_passed,placement,review_count,days,data,state,updated_at) values(?,?,?,?,?,?,?,?,?,datetime('now')) on conflict(student_id) do update set points=excluded.points,level=excluded.level,units_passed=excluded.units_passed,placement=excluded.placement,review_count=excluded.review_count,days=excluded.days,data=excluded.data,state=coalesce(excluded.state,progress.state),updated_at=excluded.updated_at")
  .bind(j.id,n(j.points),String(j.level||"").slice(0,30),n(j.units_passed),j.placement?String(j.placement).slice(0,10):null,n(j.review_count),n(j.days),JSON.stringify(m),state).run();
 return R({ok:1});
}
