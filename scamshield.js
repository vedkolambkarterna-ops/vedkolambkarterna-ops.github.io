'use strict';
// Each record pairs translations of the same fictional request and teaching point.
const cases = [
  {risk:true,
    en:['Before we send your contract, please complete VideoIdent with our partner bank. We need it for your employee ID.',
        'Bank verification before a contract','A bank identity check can open an account in your name. Stop and call the employer using a number you find independently.'],
    de:['Bevor wir Ihnen den Vertrag zusenden, führen Sie bitte bei unserer Partnerbank ein VideoIdent-Verfahren durch. Wir brauchen das für Ihren Mitarbeiterausweis.',
        'Bankidentifikation vor dem Vertrag','Mit der Identitätsprüfung kann ein Konto auf Ihren Namen eröffnet werden. Brechen Sie ab und rufen Sie das Unternehmen unter einer selbst recherchierten Nummer an.']},
  {risk:false,
    en:['Could you send us two times that work for a video interview next week, along with your time zone?',
        'A scheduling question','The request is limited to availability. You can suggest times without sharing an ID or bank details. The sender’s identity is still unverified.'],
    de:['Können Sie uns zwei Termine für ein Videointerview nächste Woche und Ihre Zeitzone nennen?',
        'Eine Terminfrage','Gefragt ist nur Ihre Verfügbarkeit. Sie können Termine ohne Ausweis oder Bankdaten vorschlagen. Die Identität des Absenders bleibt ungeprüft.']},
  {risk:true,
    en:['We’ll send a check for your laptop. Deposit it and transfer the unused amount to our equipment supplier.',
        'A check with money to forward','A fake check can appear to clear before the bank reverses it. Do not send money on. If you already deposited it, contact your bank directly.'],
    de:['Wir schicken Ihnen einen Scheck für den Laptop. Lösen Sie ihn ein und überweisen Sie den Restbetrag an unseren Lieferanten.',
        'Ein Scheck mit Rücküberweisung','Die Bank kann die Gutschrift eines gefälschten Schecks rückgängig machen. Überweisen Sie nichts weiter. Falls Sie ihn bereits eingelöst haben, kontaktieren Sie Ihre Bank direkt.']},
  {risk:false,
    en:['We never charge a training fee. To see the role, open our careers page yourself and search for vacancy 417.',
        'A fee mentioned but never requested','The message asks for no payment and lets you look up the role independently. Use the company’s official site. A real vacancy alone cannot authenticate a recruiter.'],
    de:['Wir erheben keine Schulungsgebühren. Öffnen Sie unsere Karriereseite selbst und suchen Sie dort nach der Stelle 417.',
        'Eine Gebühr wird erwähnt, aber nicht verlangt','Niemand fordert Geld. Suchen Sie die Stelle über die offizielle Unternehmensseite. Auch eine echte Anzeige bestätigt allein noch nicht die Identität des Absenders.']},
  {risk:true,
    en:['You made the shortlist. To reserve your first interview, send a photo of your passport in this chat today.',
        'A passport to book an interview','An ID image in chat can be misused. Do not send it. Contact the hiring team through its independently verified website and ask why identification is needed.'],
    de:['Sie sind in der engeren Auswahl. Um sich das erste Gespräch zu sichern, schicken Sie heute ein Foto Ihres Reisepasses in diesen Chat.',
        'Passkopie für einen Gesprächstermin','Eine Ausweiskopie im Chat kann missbraucht werden. Senden Sie sie nicht. Fragen Sie über die offizielle Website des Unternehmens nach, wofür der Nachweis erforderlich ist.']}
];
function shuffle(){
  for(let i=cases.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [cases[i],cases[j]]=[cases[j],cases[i]];
  }
}
shuffle();
const ui={
  en:{title:'Would you trust this job offer?',intro:'Five fictional messages. Decide whether each request raises a red flag.',risk:'Red flag',normal:'No obvious red flag',next:'Next message →',last:'See my results →',again:'Play again',share:'Copy score and link',source:'Source code',counter:'Message',score:'Correct',good:'Correct',bad:'Look again',end:'Your score',tip:'Before sending money or documents, verify the request through a separate channel you trust.',disclaimer:'Practice only. No answer verifies a sender. Your choices stay on this page unless you share your score.',copied:'Copied. Ready to share.',copy:'Select and copy this text',challenge:'Can you spot the warning signs in five recruiter messages?'},
  de:{title:'Würdest du diesem Jobangebot trauen?',intro:'Fünf erfundene Nachrichten. Entscheide, ob die jeweilige Bitte ein Warnsignal enthält.',risk:'Warnsignal',normal:'Kein klares Warnsignal',next:'Nächste Nachricht →',last:'Zur Auswertung →',again:'Noch einmal',share:'Ergebnis und Link kopieren',source:'Quellcode',counter:'Nachricht',score:'Richtig',good:'Richtig',bad:'Schau noch mal hin',end:'Dein Ergebnis',tip:'Bevor du Geld oder Dokumente schickst, prüfe die Anfrage über einen zweiten, vertrauenswürdigen Kontaktweg.',disclaimer:'Übung mit fiktiven Fällen. Keine Antwort bestätigt die Identität des Absenders. Deine Auswahl bleibt auf dieser Seite, bis du dein Ergebnis teilst.',copied:'Kopiert. Jetzt kannst du das Ergebnis teilen.',copy:'Text auswählen und kopieren',challenge:'Erkennst du die Warnsignale in fünf Nachrichten zur Bewerbung?'}
};
const $=id=>document.getElementById(id);
let lang=location.hash==='#de'?'de':'en';
let index=0, answers=[];
const total=()=>answers.filter(Boolean).length;
function render(){
  const t=ui[lang], done=index===cases.length, answered=answers.length>index;
  document.documentElement.lang=lang;
  document.title=t.title+' · ScamShield';
  $('lang').value=lang;
  for(const key of ['title','intro','risk','normal','again','share','source','disclaimer']) $(key).textContent=t[key];
  $('track').replaceChildren(...cases.map((item,i)=>{
    const segment=document.createElement('span');
    segment.className=i<answers.length?(answers[i]?'yes':'no'):i===index?'here':'';
    return segment;
  }));
  $('counter').textContent=done?t.end:t.counter+' '+(index+1)+' / '+cases.length;
  $('score').textContent=done?'':t.score+' · '+total();
  $('options').hidden=done||answered;
  $('why').hidden=$('next').hidden=!answered;
  $('final').hidden=!done;
  $('copyText').textContent='';
  if(done){
    $('question').textContent=total()+' / '+cases.length;
    $('takeaway').textContent=t.tip;
    $('summary').replaceChildren(...cases.map((item,i)=>{
      const li=document.createElement('li');
      li.textContent=(answers[i]?t.good:t.bad)+' — '+item[lang][1]+' · '+(item.risk?t.risk:t.normal);
      return li;
    }));
  }else{
    const item=cases[index];
    $('question').textContent='“'+item[lang][0]+'”';
    if(answered){
      $('why').className=answers[index]?'':'miss';
      $('verdict').textContent=(answers[index]?t.good:t.bad)+' · '+(item.risk?t.risk:t.normal);
      $('reason').textContent=item[lang][2];
      $('next').textContent=index===cases.length-1?t.last:t.next;
    }
  }
  $('card').hidden=false;
}
function choose(risk){
  if(index>=cases.length||answers.length!==index)return;
  answers.push(cases[index].risk===risk);
  render();
  $('next').focus();
}
$('risk').onclick=()=>choose(true);
$('normal').onclick=()=>choose(false);
$('next').onclick=()=>{
  if(answers.length!==index+1)return;
  index++;
  render();
  $('question').focus();
};
$('again').onclick=()=>{index=0;answers=[];shuffle();render();$('question').focus()};
$('lang').onchange=()=>{
  lang=$('lang').value;
  history.replaceState(null,'','#'+lang);
  render();
};
$('share').onclick=async()=>{
  const t=ui[lang];
  const text='ScamShield · '+total()+'/'+cases.length+' — '+t.challenge+' https://vedkolambkarterna-ops.github.io/scamshield.html#'+lang;
  try{
    await navigator.clipboard.writeText(text);
    $('copyText').textContent=t.copied;
  }catch{
    $('copyText').textContent=t.copy+'\n'+text;
  }
};
render();
