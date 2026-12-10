const R=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{"Content-Type":"application/json","Cache-Control":"no-store"}});
const sha=async t=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t)))].map(x=>x.toString(16).padStart(2,"0")).join("");
const norm=t=>String(t||"").toUpperCase().replace(/[^A-Z2-9]/g,"");
export async function onRequestPost({request,env}){
 const j=await request.json().catch(()=>null)||{},n=norm(j.rc);
 if(n.length!==12)return R({error:"bad"},400);
 const st=await env.DB.prepare("select id,name,class_code from students where recovery_hash=?").bind(await sha(n)).first();
 if(!st)return R({error:"no"},404);
 const token=crypto.randomUUID()+crypto.randomUUID();
 await env.DB.prepare("update students set token_hash=? where id=?").bind(await sha(token),st.id).run();
 const p=await env.DB.prepare("select state from progress where student_id=?").bind(st.id).first();
 let state=null;try{state=p&&p.state?JSON.parse(p.state):null}catch(e){}
 return R({id:st.id,token,name:st.name,class_code:st.class_code,state});
}
