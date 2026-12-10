const R=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{"Content-Type":"application/json","Cache-Control":"no-store"}});
const sha=async t=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t)))].map(x=>x.toString(16).padStart(2,"0")).join("");
const same=async(a,b)=>{const[x,y]=await Promise.all([sha(a),sha(b)]);let d=0;for(let i=0;i<x.length;i++)d|=x.charCodeAt(i)^y.charCodeAt(i);return d===0};
export async function onRequestGet({request,env}){
 if(!env.TEACHER_KEY||!(await same(request.headers.get("Authorization")||"","Bearer "+env.TEACHER_KEY)))return R({error:"auth"},401);
 const classes=(await env.DB.prepare("select code from classes order by code").all()).results;
 const rows=(await env.DB.prepare("select s.id,s.name,s.class_code,p.points,p.level,p.units_passed,p.placement,p.review_count,p.days,p.data,p.updated_at from students s left join progress p on p.student_id=s.id order by s.name").all()).results;
 return R({classes,rows});
}
