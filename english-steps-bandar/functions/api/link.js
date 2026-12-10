const R=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{"Content-Type":"application/json","Cache-Control":"no-store"}});
const sha=async t=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t)))].map(x=>x.toString(16).padStart(2,"0")).join("");
const norm=t=>String(t||"").toUpperCase().replace(/[^A-Z2-9]/g,"");
export async function onRequestPost({request,env}){
 const j=await request.json().catch(()=>null)||{};
 const name=String(j.name||"").trim().slice(0,80),code=String(j.code||"").trim().toUpperCase().slice(0,30);
 if(!name||!code)return R({error:"bad"},400);
 if(!(await env.DB.prepare("select code from classes where code=?").bind(code).first()))return R({error:"no class"},404);
 const id=crypto.randomUUID(),token=crypto.randomUUID()+crypto.randomUUID();
 const A="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",rc=[...crypto.getRandomValues(new Uint8Array(12))].map(x=>A[x%32]).join("").match(/.{4}/g).join("-");
 await env.DB.prepare("insert into students(id,name,class_code,token_hash,recovery_hash) values(?,?,?,?,?)").bind(id,name,code,await sha(token),await sha(norm(rc))).run();
 return R({id,token,rc});
}
