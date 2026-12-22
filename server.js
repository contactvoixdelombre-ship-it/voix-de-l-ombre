/* VOIX DE L'OMBRE : squelette backend (Node 18+).
   Lancer : cd backend && npm install && node server.js
   Test local sans payer : DEMO_MODE=true node server.js  (puis ouvre http://localhost:3000)

   Variables d'environnement :
     DEMO_MODE            "true" = paiement simulé. Par défaut : false.
     PUBLIC_URL           adresse publique du site (ex. https://voix-ombre.com)
     PRICE                prix en FCFA (défaut 5000)
     WAVE_API_KEY         clé de l'API Wave Checkout
     WAVE_WEBHOOK_SECRET  secret pour vérifier la signature du webhook Wave
*/
const express=require("express"),crypto=require("crypto"),path=require("path");
const {build,valid}=require("./ebook");
const {PORT=3000,PUBLIC_URL="http://localhost:3000",PRICE="5000",WAVE_API_KEY="",WAVE_WEBHOOK_SECRET=""}=process.env;
const DEMO_MODE=process.env.DEMO_MODE==="true"; // false par défaut

// Stockage EN MÉMOIRE = test seulement. En production : une vraie base (SQLite, Postgres, Supabase...).
const sessions=new Map(); // "VO-XXXX" -> { paid:boolean, method:string }
const okSession=s=>/^VO-[A-Z0-9]{4}$/.test(s||"");

const app=express();

/* --- POST /api/webhook : le fournisseur de paiement confirme ici. Corps BRUT requis pour la signature. --- */
app.post("/api/webhook",express.raw({type:"*/*"}),(req,res)=>{
 // Signature Wave : en-tête "Wave-Signature" = "t=<timestamp>,v1=<hmac>". Vérifie le format exact dans la doc Wave.
 const h=String(req.get("wave-signature")||""),t=(h.match(/t=(\d+)/)||[])[1],v1=(h.match(/v1=([a-f0-9]+)/)||[])[1];
 const calc=crypto.createHmac("sha256",WAVE_WEBHOOK_SECRET).update(t+req.body.toString()).digest("hex");
 if(!WAVE_WEBHOOK_SECRET||!t||!v1||v1.length!==calc.length||!crypto.timingSafeEqual(Buffer.from(v1),Buffer.from(calc)))return res.sendStatus(401);
 let ev;try{ev=JSON.parse(req.body.toString())}catch(e){return res.sendStatus(400)}
 const ref=ev.data&&ev.data.client_reference;
 // À faire en prod : vérifier aussi le montant (amount == PRICE) et la devise (XOF).
 if(ev.type==="checkout.session.completed"&&ev.data.payment_status==="succeeded"&&sessions.has(ref))sessions.get(ref).paid=true;
 res.sendStatus(200);
});

app.use(express.json({limit:"50kb"}));
// CORS : seulement utile si le front est sur un autre domaine que le backend.
app.use((req,res,next)=>{res.set({"Access-Control-Allow-Origin":PUBLIC_URL,"Access-Control-Allow-Headers":"Content-Type","Access-Control-Allow-Methods":"GET,POST,OPTIONS"});req.method==="OPTIONS"?res.sendStatus(204):next()});

/* --- POST /api/create-payment {session, method:"wave"|"orange"} --- */
app.post("/api/create-payment",async(req,res)=>{
 const {session,method}=req.body||{};
 if(!okSession(session)||!["wave","orange"].includes(method))return res.status(400).json({error:"Requête invalide."});
 const s=sessions.get(session)||{paid:false};s.method=method;sessions.set(session,s);
 if(DEMO_MODE){s.paid=true;return res.json({demo:true})}
 try{
  if(method==="wave"){
   const r=await fetch("https://api.wave.com/v1/checkout/sessions",{method:"POST",
    headers:{Authorization:"Bearer "+WAVE_API_KEY,"Content-Type":"application/json"},
    body:JSON.stringify({amount:PRICE,currency:"XOF",client_reference:session,
     success_url:PUBLIC_URL+"/?retour=1",error_url:PUBLIC_URL+"/?erreur=1"})});
   const d=await r.json();
   return d.wave_launch_url?res.json({url:d.wave_launch_url}):res.status(502).json({error:"Wave a refusé la demande."});
  }
  // Orange Money : pas d'API publique unique. Passe par l'API Orange de ton pays ou un agrégateur
  // (PayDunya, CinetPay, PayTech...), crée le lien ici, puis fais confirmer via un second webhook.
  return res.status(501).json({error:"Orange Money pas encore branché. Utilise Wave."});
 }catch(e){res.status(502).json({error:"Paiement indisponible."})}
});

/* --- GET /api/session-status?session=VO-XXXX --- */
app.get("/api/session-status",(req,res)=>{
 const s=sessions.get(String(req.query.session||""));
 res.json({paid:DEMO_MODE?!!s:!!(s&&s.paid),demo:DEMO_MODE});
});

/* --- POST /api/generate-ebook {session, a1:[18], a2:[18]} : refuse sans paiement --- */
app.post("/api/generate-ebook",(req,res)=>{
 const {session,a1,a2}=req.body||{},s=sessions.get(session);
 if(!okSession(session)||!(DEMO_MODE?s:s&&s.paid))return res.status(402).json({error:"Paiement non confirmé."});
 
 res.json({html:build(a1,a2)});
});
app.post("/api/webhooks/chariow", (req, res) => {
  const secret = req.headers["x-webhook-secret"];
  if (process.env.CHARIOW_WEBHOOK_SECRET && secret !== process.env.CHARIOW_WEBHOOK_SECRET) {
    return res.status(401).json({ error: "invalid secret" });
  }
  const code = String(req.body?.code || req.body?.metadata?.code || req.body?.session || "").trim();
  if (!code) return res.status(400).json({ error: "code manquant" });

  const prev = sessions.get(code) || { paid: false };
  sessions.set(code, { ...prev, paid: true, paidAt: Date.now() });
  return res.json({ ok: true, code, paid: true });
});
// Sert seulement le front (pas le dossier backend, pas les secrets).
const fs = require("fs");
app.get("/", (req, res) => {
  const rootHtml = path.join(__dirname, "index.html");
  const publicHtml = path.join(__dirname, "public", "index.html");
  if (fs.existsSync(rootHtml)) return res.sendFile(rootHtml);
  if (fs.existsSync(publicHtml)) return res.sendFile(publicHtml);
  return res.status(404).send("index.html introuvable");
});
app.use("/assets", express.static(path.join(__dirname, "public", "assets")));
app.use(express.static(path.join(__dirname, "public")));

app.listen(PORT,()=>console.log("VOIX DE L'OMBRE sur http://localhost:"+PORT+(DEMO_MODE?"  [DEMO_MODE]":"")));
