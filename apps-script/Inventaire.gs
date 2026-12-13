// ARCHIMEDE - inventaire en lecture seule. Aucun envoi, déplacement ou déclencheur.
function archConfig(rows){
  const cfg=[], ids=new Set();
  for(const row of rows){
    if(row.every(x=>String(x).trim()===""))continue;
    const [role,entity,id]=row.map(x=>String(x).trim());
    if(!["SOURCE","REFERENCE","EXCLU"].includes(role)||!entity||!/^[A-Za-z0-9_-]{15,}$/.test(id)||ids.has(id))throw Error("Configuration invalide ou ID répété.");
    ids.add(id);cfg.push({role,entity,id});
  }
  if(!cfg.some(x=>x.role==="SOURCE")||!cfg.some(x=>x.role==="REFERENCE")||!cfg.some(x=>x.role==="EXCLU"))throw Error("Définir SOURCE, REFERENCE et EXCLU avant exécution.");
  return cfg;
}

function archProposer(rows){
  const refs=new Map(), sources=new Map();
  const validHash=r=>/^[a-f0-9]{64}$/i.test(String(r[7]))&&/^\d+$/.test(String(r[6]));
  const key=r=>String(r[7]).toLowerCase()+"|"+r[6]+"|"+r[5];
  for(const r of rows){
    if(r[5]==="application/vnd.google-apps.folder"||r[5]==="application/vnd.google-apps.shortcut")continue;
    if(r[0]==="REFERENCE"&&validHash(r)){
      if(!refs.has(key(r)))refs.set(key(r),new Map());
      refs.get(key(r)).set(r[3],r);
    }
    if(r[0]==="SOURCE")sources.set(r[3],r);
  }
  return [...sources.values()].map(r=>{
    const candidates=validHash(r)?[...(refs.get(key(r))||new Map()).values()].filter(x=>x[3]!==r[3]):[];
    const status=!validHash(r)?"SANS_SHA256":!candidates.length?"CONTENU_A_ANALYSER":candidates.length>1?"PLUSIEURS_REFERENCES":r[1]===candidates[0][1]&&r[1]!=="MIXTE"?"DOUBLON_CANDIDAT":"DOUBLON_ENTITE_A_VERIFIER";
    return [r[3],r[4],r[1],status,candidates.map(x=>x[3]).join(" | "),candidates.map(x=>x[4]).join(" | "),candidates.map(x=>x[1]).join(" | "),r[7],r[2]];
  });
}

function archTexte(x){const s=String(x??"");return /^\s*[=+\-@]/.test(s)?"'"+s:s;}

function archOnglet(ss,name,headers){
  let s=ss.getSheetByName(name);
  if(!s){s=ss.insertSheet(name);s.getRange(1,1,1,headers.length).setValues([headers]);s.setFrozenRows(1);}
  else if(JSON.stringify(s.getRange(1,1,1,headers.length).getDisplayValues()[0])!==JSON.stringify(headers))throw Error("En-têtes inattendus : "+name);
  return s;
}

function archLignes(s,n){return s.getLastRow()<2?[]:s.getRange(2,1,s.getLastRow()-1,n).getDisplayValues();}

function archEcrire(s,rows,n){
  if(!rows.length)return;
  const start=s.getLastRow()+1,end=start+rows.length-1;
  if(end>s.getMaxRows())s.insertRowsAfter(s.getMaxRows(),end-s.getMaxRows());
  s.getRange(start,1,rows.length,n).setNumberFormat("@").setValues(rows.map(r=>r.map(archTexte)));
}

function archPrive(id){
  const m=Drive.Files.get(id,{fields:"id,mimeType,driveId,shared,permissions(type,role),trashed",supportsAllDrives:true});
  if(m.trashed||m.driveId||m.shared!==false||m.permissions?.length!==1||m.permissions[0].type!=="user"||m.permissions[0].role!=="owner")throw Error("Le tableau doit être privé, dans Mon Drive, avec un propriétaire unique.");
}

function archVerifierDossier(id,excluded){
  let current=id,seen=new Set();
  while(current){
    if(excluded.has(current)||seen.has(current))throw Error("Dossier exclu ou boucle : vérifier la configuration.");
    seen.add(current);
    const m=Drive.Files.get(current,{fields:"id,mimeType,parents,trashed",supportsAllDrives:true});
    if(m.trashed||m.mimeType!=="application/vnd.google-apps.folder")throw Error("Cible non valide.");
    if((m.parents||[]).length>1)throw Error("Parents multiples : contrôle manuel.");
    current=(m.parents||[])[0];
  }
}

function archimedeInitialiser(){
  const ss=SpreadsheetApp.getActiveSpreadsheet();if(!ss)throw Error("Lier ce script à un tableau privé.");
  archPrive(ss.getId());
  archOnglet(ss,"ARCH_CFG",["ROLE","ENTITE","ID_DOSSIER"]);
  archOnglet(ss,"ARCH_ETAT",["ID_DOSSIER","STATUT","PAGE_TOKEN","PAGES"]);
  archOnglet(ss,"ARCH_INVENTAIRE",["ROLE","ENTITE_DECLAREE","ID_DOSSIER","ID_FICHIER","NOM","MIME","OCTETS","SHA256","MODIFIE","DRIVE_ID"]);
  archOnglet(ss,"ARCH_CANDIDATS",["ID_SOURCE","NOM_SOURCE","ENTITE_SOURCE","STATUT","IDS_REFERENCES","NOMS_REFERENCES","ENTITES_REFERENCES","SHA256","ID_DOSSIER_SOURCE"]);
}

function archimedeInventorier(){
  const lock=LockService.getScriptLock();if(!lock.tryLock(1000))throw Error("Inventaire déjà en cours.");
  try{
    const ss=SpreadsheetApp.getActiveSpreadsheet();archPrive(ss.getId());archimedeInitialiser();
    const cfg=archConfig(archLignes(ss.getSheetByName("ARCH_CFG"),3));
    const excluded=new Set(cfg.filter(x=>x.role==="EXCLU").map(x=>x.id)), active=cfg.filter(x=>x.role!=="EXCLU");
    const props=PropertiesService.getScriptProperties(), fingerprint=JSON.stringify(cfg);
    const old=props.getProperty("ARCH_CFG_LOCK");
    if(old&&old!==fingerprint)throw Error("Configuration modifiée. Utiliser un nouveau tableau pour un nouveau périmètre.");
    const etat=ss.getSheetByName("ARCH_ETAT"), inv=ss.getSheetByName("ARCH_INVENTAIRE");
    if(!old){if(etat.getLastRow()>1||inv.getLastRow()>1)throw Error("État existant non associé : ne pas écraser.");props.setProperty("ARCH_CFG_LOCK",fingerprint);}
    let states=archLignes(etat,4);
    if(!states.length){archEcrire(etat,active.map(x=>[x.id,"A_FAIRE","",0]),4);states=archLignes(etat,4);}
    if(states.length!==active.length||states.some((r,i)=>r[0]!==active[i].id))throw Error("État incohérent.");
    const seen=new Set(archLignes(inv,10).map(r=>r[2]+"|"+r[3]));
    const deadline=Date.now()+210000;
    for(let i=0;i<active.length;i++){
      const c=active[i];if(states[i][1]==="TERMINE")continue;
      archVerifierDossier(c.id,excluded);
      let token=states[i][2], pages=Number(states[i][3])||0;
      do{
        if(Date.now()>deadline)return "PAUSE — relancer archimedeInventorier";
        const opts={q:"'"+c.id+"' in parents and trashed = false",fields:"nextPageToken,incompleteSearch,files(id,name,mimeType,size,sha256Checksum,modifiedTime,driveId)",pageSize:500,supportsAllDrives:true,includeItemsFromAllDrives:true};
        if(token)opts.pageToken=token;
        const page=Drive.Files.list(opts);
        if(page.incompleteSearch)throw Error("Recherche incomplète : aucun avancement validé pour cette page.");
        const batch=[];
        for(const f of page.files||[]){
          if(!f.id||seen.has(c.id+"|"+f.id))continue;
          batch.push([c.role,c.entity,c.id,f.id,f.name||"",f.mimeType||"",f.size||"",f.sha256Checksum||"",f.modifiedTime||"",f.driveId||""]);
          seen.add(c.id+"|"+f.id);
        }
        archEcrire(inv,batch,10);SpreadsheetApp.flush();
        token=page.nextPageToken||"";pages++;
        etat.getRange(i+2,1,1,4).setNumberFormat("@").setValues([[c.id,token?"EN_COURS":"TERMINE",archTexte(token),String(pages)]]);
        SpreadsheetApp.flush();
      }while(token);
    }
    return "INVENTAIRE TERMINE — lancer archimedeComparer";
  }finally{lock.releaseLock();}
}

function archimedeComparer(){
  const lock=LockService.getScriptLock();if(!lock.tryLock(1000))throw Error("Traitement déjà en cours.");
  try{
    const ss=SpreadsheetApp.getActiveSpreadsheet();archPrive(ss.getId());
    const cfg=archConfig(archLignes(ss.getSheetByName("ARCH_CFG"),3));
    if(PropertiesService.getScriptProperties().getProperty("ARCH_CFG_LOCK")!==JSON.stringify(cfg))throw Error("Configuration non validée.");
    const states=archLignes(ss.getSheetByName("ARCH_ETAT"),4);
    if(states.length!==cfg.filter(x=>x.role!=="EXCLU").length||states.some(r=>r[1]!=="TERMINE"))throw Error("Terminer l'inventaire avant comparaison.");
    const out=ss.getSheetByName("ARCH_CANDIDATS");
    if(out.getLastRow()>1)throw Error("Rapport déjà produit : ne pas écraser les validations.");
    const rows=archProposer(archLignes(ss.getSheetByName("ARCH_INVENTAIRE"),10));
    archEcrire(out,rows,9);SpreadsheetApp.flush();
    return rows.length+" documents sources analysés par métadonnées. Aucune action Drive.";
  }finally{lock.releaseLock();}
}
