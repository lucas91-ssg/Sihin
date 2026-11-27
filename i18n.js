/* Zihin i18n + instrumentos clínicos (TR/EN) */
window.Z=window.Z||{};
Z.lang="tr";
Z.T={
tr:{appName:"Zihin",tag:"Türkiye Ruh Sağlığı Platformu",
 role:"Giriş olarak seçin",clin:"Klinisyen",pat:"Danışan / Hasta",
 dash:"Panel",patients:"Danışanlar",agenda:"Ajanda",reports:"Raporlar",
 home:"Ana Sayfa",mood:"Duygu Günlüğü",ex:"Egzersizler",rem:"Hatırlatıcılar",
 heroT:"Ruh sağlığı bakımında standart, güvenlik ve süreklilik.",heroS:"PHQ-9 ve GAD-7 taraması, otomatik puanlama, kriz protokolü ve boylamsal izlem — klinisyenler için tek platformda.",
 t1:"PHQ-9 & GAD-7",t2:"Kriz Protokolü",t3:"KVKK Uyumlu",t4:"Tanı Koymaz",
 startPhq:"Depresyon Taraması (PHQ-9)",startGad:"Kaygı Taraması (GAD-7)",
 prog:"İlerleme",result:"Sonuç",score:"Puan",severity:"Şiddet",save:"Kaydet ve sonucu gör",
 crisisT:"Acil Destek",crisisD:"Eğer siz veya bir yakınınız kendine ya da başkasına zarar riski altındaysa lütfen hemen arayın:",crisisCall:"112'yi Ara",crisisSafe:"Güvendeyim",crisisNote:"Zihin bir acil durum aracı değildir ve tanı koymaz. Bu ekran bir güvenlik köprüsüdür; lütfen bir ruh sağlığı uzmanına başvurun.",
 crisisFlag:"KRİZ UYARISI: Kendine zarar düşüncesi belirtildi. Klinik değerlendirme önerilir.",
 disc:"Bu araç tanı koymaz; yalnızca tarama ve izlem amaçlıdır. Sonuçları mutlaka bir ruh sağlığı uzmanıyla değerlendirin.",
 consentT:"KVKK Aydınlatma ve Onam",consentBody:"Verileriniz yalnızca bakım sürecinizi yürütmek için işlenir. Bu demo sürümünde tüm veriler yalnızca cihazınızda tutulur, hiçbir sunucuya gönderilmez. Onay vermeden tarama yapılmaz.",consentAccept:"Onaylıyorum",consentDecline:"Şimdi değil",
 addPatient:"Yeni Danışan",name:"Ad Soyad",age:"Yaş",gender:"Cinsiyet",city:"Şehir",phone:"Telefon",
 search:"Ara…",noPat:"Henüz danışan yok.",lastScr:"Son tarama",noScr:"Tarama yok",
 trend:"PHQ-9 Eğilimi",notes:"Klinik Notlar",addNote:"Not Ekle",noteType:"Tür",session:"Seans",clinical:"Klinik",
 appts:"Randevular",addAppt:"Randevu Ekle",date:"Tarih",time:"Saat",type:"Tür",initial:"İlk görüşme",followup:"Kontrol",therapy:"Terapi",status:"Durum",scheduled:"Planlandı",done:"Tamamlandı",cancelled:"İptal",
 repT:"Toplu Sonuç Raporu (Anonim)",repSub:"Hiçbir danışan adı içermez. Yalnızca agregat sonuçlar.",
 basePhq:"Ortalama başlangıç PHQ-9",lastPhq:"Ortalama son PHQ-9",resp:"Yanıt oranı (≥5 puan düşüş)",remis:"Remisyon (PHQ-9 <5)",crisisN:"Kriz bayrağı",scrN:"Toplam tarama",export:"CSV İndir",
 myScr:"Taramalarım",retake:"Yeni tarama",myMood:"Bugün nasıl hissediyorsun?",moodNote:"Not (opsiyonel)",saveMood:"Kaydet",
 breath:"4-7-8 Nefes",breathStart:"Başlat",breathStop:"Durdur",in_:"Nefes al",hold:"Tut",out:"Ver",
 ground:"5-4-3-2-1 Topraklama",psycho:"Psikoeğitim",
 addRem:"Hatırlatıcı Ekle",remText:"Metin",noRem:"Hatırlatıcı yok.",
 logout:"Çıkış",lang:"EN",saved:"Kaydedildi",interp:"Klinik yorum",
 sev:["Minimal","Hafif","Orta","Orta-Ağır","Ağır"],
 opts:["Hiçbir zaman","Birkaç gün","Günlerin yarısından fazlasında","Hemen her gün"]},
en:{appName:"Zihin",tag:"Mental Health Platform for Türkiye",
 role:"Sign in as",clin:"Clinician",pat:"Client / Patient",
 dash:"Dashboard",patients:"Clients",agenda:"Agenda",reports:"Reports",
 home:"Home",mood:"Mood Journal",ex:"Exercises",rem:"Reminders",
 heroT:"Standard, safety and continuity in mental health care.",heroS:"PHQ-9 & GAD-7 screening, automatic scoring, crisis protocol and longitudinal tracking — in one platform for clinicians.",
 t1:"PHQ-9 & GAD-7",t2:"Crisis Protocol",t3:"KVKK-ready",t4:"Does not diagnose",
 startPhq:"Depression Screening (PHQ-9)",startGad:"Anxiety Screening (GAD-7)",
 prog:"Progress",result:"Result",score:"Score",severity:"Severity",save:"Save & view result",
 crisisT:"Emergency Support",crisisD:"If you or someone nearby is at risk of harm to self or others, please call now:",crisisCall:"Call 112",crisisSafe:"I am safe",crisisNote:"Zihin is not an emergency tool and does not diagnose. This screen is a safety bridge; please contact a mental-health professional.",
 crisisFlag:"CRISIS ALERT: self-harm ideation indicated. Clinical assessment recommended.",
 disc:"This tool does not diagnose; it is for screening and monitoring only. Always review results with a mental-health professional.",
 consentT:"KVKK Notice & Consent",consentBody:"Your data is processed only to run your care. In this demo all data stays on your device and is never sent to a server. No screening runs without consent.",consentAccept:"I consent",consentDecline:"Not now",
 addPatient:"New Client",name:"Full name",age:"Age",gender:"Gender",city:"City",phone:"Phone",
 search:"Search…",noPat:"No clients yet.",lastScr:"Last screening",noScr:"No screening",
 trend:"PHQ-9 Trend",notes:"Clinical Notes",addNote:"Add note",noteType:"Type",session:"Session",clinical:"Clinical",
 appts:"Appointments",addAppt:"Add appointment",date:"Date",time:"Time",type:"Type",initial:"Initial",followup:"Follow-up",therapy:"Therapy",status:"Status",scheduled:"Scheduled",done:"Done",cancelled:"Cancelled",
 repT:"Aggregate Outcome Report (Anonymized)",repSub:"Contains no client names. Aggregate results only.",
 basePhq:"Mean baseline PHQ-9",lastPhq:"Mean latest PHQ-9",resp:"Response rate (≥5 pt drop)",remis:"Remission (PHQ-9 <5)",crisisN:"Crisis flags",scrN:"Total screenings",export:"Download CSV",
 myScr:"My Screenings",retake:"New screening",myMood:"How do you feel today?",moodNote:"Note (optional)",saveMood:"Save",
 breath:"4-7-8 Breathing",breathStart:"Start",breathStop:"Stop",in_:"Inhale",hold:"Hold",out:"Exhale",
 ground:"5-4-3-2-1 Grounding",psycho:"Psychoeducation",
 addRem:"Add reminder",remText:"Text",noRem:"No reminders.",
 logout:"Log out",lang:"TR",saved:"Saved",interp:"Clinical interpretation",
 sev:["Minimal","Mild","Moderate","Moderately severe","Severe"],
 opts:["Not at all","Several days","More than half the days","Nearly every day"]}};
Z.t=function(k){var d=Z.T[Z.lang];return d[k]!==undefined?d[k]:Z.T.en[k];};

/* ---- Instrumentos ---- */
Z.PHQ9={tr:["İşlere karşı isteksizlik veya zevk alamama","Kendini mutsuz, depresif veya çaresiz hissetme","Uykuya dalmada, uykuyu sürdürmede güçlük veya aşırı uyuma","Yorgun hissetme veya enerji azlığı","İştahsızlık veya aşırı yeme","Kendini kötü hissetme; başarısızlık veya aileni hayal kırıklığına uğratma duygusu","Odaklanmada güçlük (gazete okuma, TV izleme gibi)","Hareket/konuşmada belirgin yavaşlık veya huzursuzluk/kıpır kıpır olma","Ölü olmanın daha iyi olacağı veya kendine zarar verme düşünceleri"],
en:["Little interest or pleasure in doing things","Feeling down, depressed, or hopeless","Trouble falling/staying asleep, or sleeping too much","Feeling tired or having little energy","Poor appetite or overeating","Feeling bad about yourself — or that you are a failure","Trouble concentrating on things","Moving/speaking slowly, or being fidgety/restless","Thoughts that you would be better off dead, or of hurting yourself"]};
Z.GAD7={tr:["Gergin, kaygılı veya tetikte hissetme","Endişelenmeyi durduramama veya kontrol edememe","Farklı şeyler hakkında aşırı endişelenme","Gevşemede güçlük","Oturmakta zorlanacak kadar huzursuz olma","Kolayca sinirlenme veya alınganlık","Kötü bir şey olacakmış gibi korku hissetme"],
en:["Feeling nervous, anxious, or on edge","Not being able to stop or control worrying","Worrying too much about different things","Trouble relaxing","Being so restless that it's hard to sit still","Becoming easily annoyed or irritable","Feeling afraid as if something awful might happen"]};
Z.INTERP={
phq:{tr:["Belirgin depresif belirti yok; rutin izlem yeterli.","Hafif düzey; psikoedükasyon ve izlem önerilir.","Orta düzey; psikoterapi değerlendirmesi önerilir.","Orta-ağır düzey; psikoterapi + psikiyatri konsültasyonu önerilir.","Ağır düzey; acil psikiyatri değerlendirmesi önerilir."],
en:["No significant depressive symptoms; routine monitoring.","Mild; psychoeducation and monitoring suggested.","Moderate; psychotherapy evaluation suggested.","Moderately severe; psychotherapy + psychiatry consult suggested.","Severe; urgent psychiatric evaluation suggested."]},
gad:{tr:["Belirgin kaygı belirtisi yok.","Hafif kaygı; gevşeme teknikleri ve izlem.","Orta kaygı; psikoterapi değerlendirmesi.","Orta-ağır kaygı; terapi + konsültasyon.","Ağır kaygı; acil değerlendirme."],
en:["No significant anxiety symptoms.","Mild anxiety; relaxation and monitoring.","Moderate anxiety; psychotherapy evaluation.","Moderately severe; therapy + consult.","Severe anxiety; urgent evaluation."]}};
Z.EX={
breath:{tr:"4 saniye nefes al, 7 saniye tut, 8 saniye ver. Parasempatik sistemi aktive eder.",en:"Inhale 4s, hold 7s, exhale 8s. Activates the parasympathetic system."},
ground:{tr:["5 görebildiğin şey","4 dokunabildiğin şey","3 duyabildiğin ses","2 alabildiğin koku","1 tadabildiğin şey"],en:["5 things you see","4 things you touch","3 sounds you hear","2 smells you notice","1 taste you notice"]},
psycho:{tr:[["Depresyon bir zayıflık değildir","Depresyon tedavi edilebilir bir tıbbi durumdur; irade eksikliği değildir."],["Kaygı bedeni korur","Kaygı bir alarm sistemidir; amacı zarar vermek değil korumaktır."],["Uyku ve ruh sağlığı","Düzenli uyku, tarama skorlarını doğrudan iyileştiren en güçlü alışkanlıklardan biridir."]],
en:[["Depression is not weakness","Depression is a treatable medical condition, not a lack of will."],["Anxiety protects","Anxiety is an alarm system; its purpose is protection, not harm."],["Sleep & mental health","Regular sleep is one of the strongest habits that improve screening scores."]]}};
