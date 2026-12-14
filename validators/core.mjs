export const SERVICES = ["BUSINESS_WEBSITE","PROFESSIONAL_WEBSITE","BUSINESS_CARD","CARD_WEBSITE_BUNDLE"];
export const WEBSITE_STATUS = ["NOT_FOUND","SOCIAL_ONLY","ACTIVE","OUTDATED","BROKEN","UNDER_CONSTRUCTION","UNKNOWN"];
export const STATES = ["DISCOVERED","RESEARCHED","QUALIFIED","DRAFTED","APPROVED","CONTACTED","REPLIED","NEGOTIATION","WON","CLOSED","REJECTED","BOUNCED","UNSUBSCRIBED","FOLLOW_UP_DUE","SEND_UNKNOWN","DORMANT"];
const weights=[30,25,15,15,15];
export function score(values) {
 if (!Array.isArray(values)||values.length!==5||values.some(v=>v!==null&&(!Number.isFinite(v)||v<0||v>100))) throw Error("Invalid scoring input");
 return Math.round(values.reduce((s,v,i)=>s+(v??0)*weights[i]/100,0));
}
export function tier(n){if(!Number.isFinite(n)||n<0||n>100)throw Error("Invalid score");return n>=85?"A":n>=70?"B":n>=50?"C":"D";}
export function canonicalContact(v){return typeof v==="string"?v.trim().toLowerCase():"";}
export function duplicate(a,b){return Boolean(a.prospect_id&&a.prospect_id===b.prospect_id || canonicalContact(a.business_email)&&canonicalContact(a.business_email)===canonicalContact(b.business_email));}
const edges={DISCOVERED:["RESEARCHED","REJECTED"],RESEARCHED:["QUALIFIED","REJECTED","DORMANT"],QUALIFIED:["DRAFTED","REJECTED"],DRAFTED:["APPROVED","REJECTED"],APPROVED:["DRAFTED","CONTACTED","SEND_UNKNOWN"],SEND_UNKNOWN:["CONTACTED","CLOSED"],CONTACTED:["REPLIED","FOLLOW_UP_DUE","BOUNCED","UNSUBSCRIBED","CLOSED"],FOLLOW_UP_DUE:["DRAFTED","REPLIED","CLOSED"],REPLIED:["NEGOTIATION","CLOSED","UNSUBSCRIBED"],NEGOTIATION:["WON","CLOSED","UNSUBSCRIBED"],DORMANT:["RESEARCHED"]};
export function transition(from,to,{confirmed=false}={}){return Boolean(edges[from]?.includes(to)&&(to!=="CONTACTED"||confirmed===true));}
export function eligibility(p){return Boolean(p&&p.suppressed===false&&p.contact_status==="VERIFIED"&&canonicalContact(p.business_email)&&/^https?:\/\//i.test(p.contact_source??"")&&p.evidence?.length&&p.evidence.every(e=>/^https?:\/\//i.test(e.source_url??"")&&e.finding&&Number.isFinite(Date.parse(e.observed_at))));}
export function sameMessage(a,b){return Boolean(a&&b&&["prospect_id","draft_id","from","to","subject","body"].every(k=>typeof a[k]==="string"&&a[k].length>0&&a[k]===b[k]));}
export function sendGate({prospect,message,approval,now,privateLedger,verifiedSender,channelEligible,userAuthorized,suppressionChecked,sendKeyReserved,priorUnknown,followupCount=0,replyPending=false}){
 if(!eligibility(prospect)||prospect.pipeline_status!=="APPROVED"||!privateLedger||!verifiedSender||!channelEligible||!userAuthorized||!suppressionChecked||!sendKeyReserved||priorUnknown||replyPending||!Number.isInteger(followupCount)||followupCount<0||followupCount>1)return false;
 if(!approval?.approved_by||!Number.isFinite(Date.parse(now))||!(Date.parse(approval.expires_at)>Date.parse(now)))return false;
 return sameMessage(message,approval.message)&&message.prospect_id===prospect.prospect_id&&canonicalContact(message.to)===canonicalContact(prospect.business_email);
}
export function followupAllowed({suppressed,reply,bounce,count,businessDays}){return suppressed===false&&reply===false&&bounce===false&&count===0&&Number.isInteger(businessDays)&&businessDays>=5&&businessDays<=7;}
export function rate(n,d){if(!Number.isInteger(n)||!Number.isInteger(d)||n<0||d<0||n>d)throw Error("Invalid counts");return d===0?null:n/d;}
