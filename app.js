/* A center's own page sets data-center on <html>. Then only that center is shown. */
const ONLY=document.documentElement.dataset.center||'';
const BASE=document.currentScript?.src?new URL('.',document.currentScript.src).href:'';
const photo=n=>window.IMG?.[n]||BASE+'photos/'+n+'.webp';
/* ---------- words: [English, Burmese] ---------- */
const T={
ann:['Retreat reservations','တရားစခန်း စာရင်းပေးရန်'],lk:['Retreat','တရားစခန်း'],wel:['Three days of meditation and Dhamma talks. New to meditation or coming back, you are welcome.','ယောဂီသစ် ဖြစ်စေ၊ ယောဂီဟောင်း ဖြစ်စေ ကြိုဆိုပါသည်။'],wh:['Who can join','ဝင်ရောက်နိုင်သူ'],n1:['Retreats','တရားစခန်းများ'],n2:['How to apply','စာရင်းပေးပုံ'],n3:['My place','ကျွန်ုပ်၏စာရင်း'],heroH:['Three quiet days in the forest','တောရိပ်အေးအေး တရားသုံးရက်'],heroB:['See all dates','ရက်များ အားလုံး ကြည့်ရန်'],s1m:['Every retreat here is open to both new and old yogis.','စခန်းတိုင်းကို ယောဂီသစ်၊ ယောဂီဟောင်း အားလုံး ဝင်ရောက်နိုင်ပါသည်။'],again:['Can join','ဝင်နိုင်'],phS:['Photos: {c} on Facebook, used here for this proposal only.','ဓာတ်ပုံများ - {c} Facebook စာမျက်နှာမှ။ ဤအဆိုပြုချက်အတွက်သာ အသုံးပြုထားပါသည်။'],nx:['Next open retreat','စာရင်းပေးနိုင်သော နောက်စခန်း'],
up:['Dates','တရားစခန်း ရက်များ'],upP:['Each retreat is 3 days. It opens the evening before at 7:30 pm and closes on the last day at 3:00 pm.','စခန်းတစ်ကြိမ်လျှင် ၃ ရက်။ ရှေ့တစ်ရက် ည ၇း၃၀ ဖွင့်၍ နောက်ဆုံးရက် ညနေ ၃း၀၀ သိမ်းပါသည်။'],how:['How to apply','စာရင်းပေးပုံ'],
s1:['Choose a retreat','စခန်းရွေးပါ'],s1p:['18 Mile holds some retreats for new yogis and some for old yogis. The list says which.','စာရင်းတွင် ယောဂီသစ် သို့မဟုတ် ယောဂီဟောင်းစခန်းကို ဖော်ပြထားပါသည်။'],s2:['Enter your ID','မှတ်ပုံတင်ဖြည့်ပါ'],s2p:['We look up the retreats you have attended and tell you if you can join this one.','ဝင်ခဲ့ဖူးသော စခန်းများကို စစ်ပြီး ဤစခန်း ဝင်နိုင်၊ မဝင်နိုင် ပြောပါမည်။'],s3:['Fill in your details','အချက်အလက် ဖြည့်ပါ'],s3p:['Name, father’s name, age and phone. The office announces the admitted list about a week or two before.','အမည်၊ အဖအမည်၊ အသက်၊ ဖုန်း။ ဝင်ခွင့်ရသူစာရင်းကို ရုံးခန်းမှ ကြေညာပါမည်။'],
g1:['ID','မှတ်ပုံတင်'],g2:['Check','စစ်ဆေးခြင်း'],g3:['Details','အချက်အလက်'],by:['Design proposal','ဒီဇိုင်းအဆိုပြုချက်'],
brand:['Yogi register','ယောဂီစာရင်း'],yogi:['Yogi','ယောဂီ'],office:['Office','ရုံးခန်း'],center:['Center','ဓမ္မစင်တာ'],
note:['Concept demo, not an official site. All people are invented. Demo date 25 Dec 2026.','စမ်းသပ်နမူနာသာ ဖြစ်ပါသည်။ စင်တာများ၏ တရားဝင်ဝဘ်ဆိုက် မဟုတ်ပါ။ ပြထားသော ယောဂီများသည် နမူနာများသာ ဖြစ်ပါသည်။ နမူနာရက်စွဲ - ၂၅.၁၂.၂၀၂၆'],
h1:['Reserve a place at a retreat','တရားစခန်း စာရင်းပေးရန်'],
hp:['You need your ID card number. If you have joined the last retreats, the form will tell you which date you can take next.','မှတ်ပုံတင်နံပါတ် လိုပါသည်။ ပြီးခဲ့သော စခန်းများ ဝင်ထားပါက နောက်ဝင်နိုင်မည့်ရက်ကို ပြပါမည်။'],
old:['Old yogis','ယောဂီဟောင်း'],new:['New yogis','ယောဂီသစ်'],all:['All yogis','ယောဂီအားလုံး'],
apply:['Apply','စာရင်းပေးရန်'],closed:['Applications closed','စာရင်းပိတ်ပြီး'],
opens:['Opens {a}, 7:30 pm. Closes {b}, 3:00 pm.','{a} ည ၇း၃၀ နာရီ စတင်ဖွင့်လှစ်၍ {b} ညနေ ၃း၀၀ နာရီ သိမ်းပါမည်။'],
opens2:['3 days. Admitted list on {c}.','၃ ရက်တာ။ ဝင်ခွင့်ရသူစာရင်း {c} တွင် ကြေညာပါမည်။'],
listOn:['Admitted list on {c}.','ဝင်ခွင့်ရသူစာရင်း {c} တွင် ကြေညာပါမည်။'],
places:['{n} places','{n} ဦး လက်ခံမည်'],
mine:['Already applied?','စာရင်းပေးပြီးပါသလား'],mineP:['Check your status, see your past retreats or cancel so someone else can have the place.','အခြေအနေ ကြည့်ရန်၊ ဝင်ခဲ့ဖူးသော စခန်းများ ကြည့်ရန် သို့မဟုတ် မလာနိုင်ပါက ပယ်ဖျက်ရန်။'],mineB:['Check my status','ကျွန်ုပ်၏စာရင်း ကြည့်ရန်'],
ruleH:['No {n} retreats in a row','{n} ကြိမ်ဆက်တိုက် ဝင်ခွင့်မရှိပါ'],
ruleP:['You can’t join {n} retreats{s} in a row. Sit one out and you can apply again. Places are limited, and this gives others a turn.','နေရာအကန့်အသတ်ရှိသဖြင့် {n} ကြိမ်ဆက်တိုက် ဝင်ရောက်ခွင့် မရှိပါ{s}။ တစ်ကြိမ် နားပြီးပါက ပြန်လည် ဝင်ရောက်နိုင်ပါသည်။'],
ruleS:[' of the same kind',' (အမျိုးအစားတူ စခန်းများ)'],
back:['All retreats','စခန်းအားလုံး'],
idH:['First, your ID number','ဦးစွာ မှတ်ပုံတင်နံပါတ် ဖြည့်ပါ'],idP:['We use it only to find your past retreats. Myanmar or English numerals both work.','ဝင်ခဲ့ဖူးသော စခန်းများကို ရှာရန်သာ အသုံးပြုပါသည်။ မြန်မာ သို့မဟုတ် အင်္ဂလိပ်ဂဏန်း နှစ်မျိုးလုံး ရပါသည်။'],
st:['State','တိုင်း/ပြည်နယ်'],twn:['Township','မြို့နယ်'],ty:['Type','အမျိုးအစား'],num:['Number','နံပါတ်'],
other:['I have a passport or monastic ID instead','နိုင်ငံကူးလက်မှတ် သို့မဟုတ် သာသနာဝင်မှတ်ပုံတင် အသုံးပြုမည်'],otherN:['Passport or monastic ID number','နိုင်ငံကူးလက်မှတ် / သာသနာဝင်မှတ်ပုံတင် နံပါတ်'],
check:['Continue','ဆက်လုပ်ရန်'],try:['Try a sample yogi','နမူနာယောဂီဖြင့် စမ်းကြည့်ရန်'],
restH:['Please rest this time','ဤတစ်ကြိမ် နားပေးပါရန်'],
restP:['This would be retreat number {n} in a row for you. The center asks everyone to rest before that, so that others can have a place.','ဤစခန်းသည် သင့်အတွက် {n} ကြိမ်မြောက် ဆက်တိုက် ဖြစ်ပါမည်။ အခြားယောဂီများ နေရာရစေရန် တစ်ကြိမ် နားပေးပါရန် မေတ္တာရပ်ခံအပ်ပါသည်။'],
nextP:['You can join the {n} retreat, {d}.','{n} ကြိမ်မြောက် တရားစခန်း ({d}) ကို ဝင်ရောက်နိုင်ပါသည်။'],nextB:['Apply for that one','ထိုစခန်းသို့ စာရင်းပေးရန်'],
noneP:['No later retreat is open yet. Please check again after the next announcement.','နောက်ထပ် စခန်း မကြေညာရသေးပါ။ နောက်တစ်ကြိမ် ကြေညာချက်ကို စောင့်ကြည့်ပေးပါ။'],
kindH:['This retreat is for {k}','ဤစခန်းသည် {k}များအတွက် ဖြစ်ပါသည်'],kindOld:['We found no completed retreat under this ID. Please start with a new yogi retreat.','ဤနံပါတ်ဖြင့် ဝင်ခဲ့ဖူးသော စခန်း မတွေ့ပါ။ ယောဂီသစ်စခန်းဖြင့် စတင်ပေးပါ။'],kindNew:['You have already completed a retreat here, so you are now an old yogi.','ဤနေရာတွင် စခန်းဝင်ဖူးပြီး ဖြစ်သဖြင့် ယောဂီဟောင်း ဖြစ်ပါသည်။'],
dupH:['You have already applied','စာရင်းပေးပြီး ဖြစ်ပါသည်'],dupP:['Your application for this retreat is safe. There is no need to send it again.','ဤစခန်းအတွက် သင့်စာရင်းကို လက်ခံရရှိပြီး ဖြစ်ပါသည်။ ထပ်မံ ပေးရန် မလိုပါ။'],
okH:['You can join this retreat','ဤစခန်းကို ဝင်ရောက်နိုင်ပါသည်'],okLast:['This will be number {n} in a row, so please plan to rest for the one after it.','ဤစခန်းသည် {n} ကြိမ်မြောက် ဆက်တိုက် ဖြစ်သဖြင့် နောက်တစ်ကြိမ်တွင် နားပေးပါရန်။'],
formH:['Your details','ကိုယ်ရေးအချက်အလက်'],name:['Name, without U, Daw, Ko or Ma','အမည် (ဦး/ဒေါ်/ကို/မ မထည့်ပါနှင့်)'],father:["Father's name",'အဖအမည်'],age:['Age','အသက်'],phone:['Phone (Viber if possible)','ဖုန်း (Viber ရှိလျှင် ပိုကောင်းပါသည်)'],
g:['Seating','နေရာ'],m:['Male','ကျား'],f:['Female','မ'],as:['Joining as','ဝင်ရောက်မည့်ပုံစံ'],lay:['Lay yogi','လူဝတ်ကြောင်'],monk:['Monk','ရဟန်း'],novice:['Novice','ကိုရင်'],nun:['Nun','သီလရှင်'],
bus:['I need the ferry bus to the center','ဖယ်ရီကား စီးလိုပါသည်'],agree:['I will stay for the whole retreat and follow the center’s rules','စခန်းပြီးဆုံးသည်အထိ နေထိုင်ပြီး စည်းကမ်းများကို လိုက်နာပါမည်'],
send:['Send application','စာရင်းပေးသွင်းမည်'],e_name:['Please fill in the name','အမည် ဖြည့်ပါ'],e_father:['Please fill in the father’s name','အဖအမည် ဖြည့်ပါ'],e_age:['Please fill in the age in numbers','အသက်ကို ဂဏန်းဖြင့် ဖြည့်ပါ'],e_phone:['Please fill in a phone number','ဖုန်းနံပါတ် ဖြည့်ပါ'],e_agree:['Please tick this to continue','ဆက်လုပ်ရန် အမှန်ခြစ်ပေးပါ'],e_twn:['Please fill in the township','မြို့နယ် ဖြည့်ပါ'],e_nn:['The number has 6 digits','ဂဏန်း ၆ လုံး ဖြည့်ပါ'],e_oid:['Please fill in the full number','နံပါတ် ပြည့်စုံစွာ ဖြည့်ပါ'],
doneH:['Application received','စာရင်း လက်ခံရရှိပါပြီ'],doneP:['Reference {r}. The admitted list is announced on {c}. You can check your status here with the same ID.','ကိုးကားနံပါတ် {r}။ ဝင်ခွင့်ရသူစာရင်းကို {c} တွင် ကြေညာပါမည်။ မှတ်ပုံတင်နံပါတ်ဖြင့် အခြေအနေ ပြန်ကြည့်နိုင်ပါသည်။'],
statH:['Your retreats','သင့်တရားစခန်းများ'],none:['No record under this ID yet.','ဤနံပါတ်ဖြင့် မှတ်တမ်း မရှိသေးပါ။'],cancel:['Cancel my place','ပယ်ဖျက်ရန်'],
attended:['Attended','ဝင်ရောက်ပြီး'],noshow:['Did not come','မလာရောက်ပါ'],pending:['Waiting for review','စိစစ်ဆဲ'],admitted:['Admitted','ဝင်ခွင့်ရ'],waitlist:['Waiting list','အရန်စာရင်း'],declined:['Not admitted','ဝင်ခွင့်မရ'],cancelled:['Cancelled','ပယ်ဖျက်ပြီး'],
rest:['Rest','နားရန်'],thisone:['This one','ဤစခန်း'],skipped:['Not joined','မဝင်ခဲ့ပါ'],
tApps:['Applications','စာရင်းများ'],tArr:['Attendance','တက်ရောက်မှု'],tYogi:['Yogi history','ယောဂီမှတ်တမ်း'],tRule:['Rules','စည်းမျဉ်း'],
retreat:['Retreat','တရားစခန်း'],applied:['applied','စာရင်းပေးသူ'],adm:['admitted of {n} places','ဝင်ခွင့်ရ (နေရာ {n})'],held:['held by a rule','စည်းမျဉ်းကြောင့် ဆိုင်းငံ့'],clear:['ready to admit','ဝင်ခွင့်ပေးရန် အသင့်'],
admAll:['Admit all {n} ready','အသင့်ဖြစ်သူ {n} ဦးလုံး ဝင်ခွင့်ပေးရန်'],imp:['Bring in Google Form answers','Google Form စာရင်း ထည့်ရန်'],pub:['Admitted list for Telegram and Viber','Telegram / Viber အတွက် စာရင်း'],
sHeld:['Needs a decision','ဆုံးဖြတ်ရန် လိုအပ်'],sReady:['Ready to admit','ဝင်ခွင့်ပေးရန် အသင့်'],sDone:['Decided','ဆုံးဖြတ်ပြီး'],empty:['No applications yet. They appear here as soon as someone applies.','စာရင်း မရှိသေးပါ။ စာရင်းပေးသည်နှင့် ဤနေရာတွင် ပေါ်လာပါမည်။'],
fStreak:['{n} in a row','{n} ကြိမ်ဆက်တိုက်'],fDup:['Applied twice','ထပ်နေသော စာရင်း'],fKind:['Wrong yogi type','ယောဂီအမျိုးအစား မကိုက်ညီ'],fLook:['Same name and father as another ID. Check in person.','အခြားမှတ်ပုံတင်နှင့် အမည်၊ အဖအမည် တူနေသည်။ စစ်ဆေးပါ။'],fOk:['No problem found','ပြဿနာ မတွေ့ပါ'],
admit:['Admit','ဝင်ခွင့်ပေး'],wait:['Waitlist','အရန်'],decl:['Decline','ငြင်းပယ်'],rmv:['Remove copy','ထပ်နေသည်ကို ဖယ်ရန်'],undo:['Undo','ပြန်ပြင်'],exc:['Allow once','ခြွင်းချက်ပေး'],
excH:['Allow {p} this once','{p} ကို ခြွင်းချက်ပေးရန်'],excP:['The rule stays on for everyone else. The reason is kept in this yogi’s history.','အခြားသူများအတွက် စည်းမျဉ်း မပြောင်းပါ။ အကြောင်းပြချက်ကို မှတ်တမ်းတွင် သိမ်းထားပါမည်။'],why:['Reason','အကြောင်းပြချက်'],whyD:['Approved by the Sayadaw','ဆရာတော် ခွင့်ပြုထားသည်'],save:['Save','သိမ်းရန်'],close:['Close','ပိတ်ရန်'],excBy:['Exception: {w}','ခြွင်းချက် - {w}'],
impP:['Copy the answer rows from your form’s spreadsheet and paste them here. Columns: name, father’s name, ID, phone.','Form ၏ Spreadsheet မှ စာကြောင်းများကို ကူး၍ ဤနေရာတွင် ထည့်ပါ။ ကော်လံများ - အမည်၊ အဖအမည်၊ မှတ်ပုံတင်၊ ဖုန်း။'],impT:['Rows','စာကြောင်းများ'],impS:['Fill with sample rows','နမူနာ ဖြည့်ရန်'],impB:['Check and add','စစ်ဆေး၍ ထည့်ရန်'],impR:['{a} added. {b} held by a rule. {c} rows could not be read.','{a} ဦး ထည့်ပြီး။ {b} ဦး ဆိုင်းငံ့ထား။ {c} ကြောင်း ဖတ်မရပါ။'],
copy:['Copy text','စာသား ကူးရန်'],copied:['Copied','ကူးပြီးပါပြီ'],copyNo:['Could not copy. Select the text and copy it by hand.','ကူးမရပါ။ စာသားကို ရွေး၍ ကိုယ်တိုင် ကူးပါ။'],pubNone:['No one is admitted yet.','ဝင်ခွင့်ရသူ မရှိသေးပါ။'],pubHead:['Admitted yogis','ဝင်ခွင့်ရသော ယောဂီစာရင်း'],
arrP:['Only yogis marked as attended count toward the repeat rule, so someone who could not come is not blocked next time.','တက်ရောက်သူများကိုသာ ဆက်တိုက်အကြိမ်တွင် ရေတွက်သဖြင့် မလာနိုင်ခဲ့သူသည် နောက်တစ်ကြိမ် အပိတ်မခံရပါ။'],came:['Came','လာ'],didnt:['Did not come','မလာ'],arrNone:['No admitted yogis for this retreat yet.','ဤစခန်းအတွက် ဝင်ခွင့်ရသူ မရှိသေးပါ။'],
find:['Search by name or ID number','အမည် သို့မဟုတ် မှတ်ပုံတင်ဖြင့် ရှာရန်'],srch:['Search','ရှာရန်'],times:['{n} attended','{n} ကြိမ် ဝင်ပြီး'],findNone:['No yogi matches that.','ကိုက်ညီသူ မတွေ့ပါ။'],
r1:['Stop a yogi when it would be their','ယောဂီကို ဆိုင်းငံ့မည့် အကြိမ်'],inrow:['{n} in a row','{n} ကြိမ်ဆက်တိုက်'],
r2:['Count “in a row” across','“ဆက်တိုက်” ရေတွက်ပုံ'],scT:['Retreats of the same kind','အမျိုးအစားတူ စခန်းများ'],scA:['Every retreat','စခန်းတိုင်း'],
r3:['A yogi counts as new until they have attended','ယောဂီသစ်ဟု သတ်မှတ်မည့် အကြိမ်'],rn:['{n} retreat(s)','{n} ကြိမ် ဝင်ပြီးသည်အထိ'],
r4:['Also count retreats a yogi has applied for but not yet attended','စာရင်းပေးထားပြီး မဝင်ရသေးသော စခန်းများကိုလည်း ရေတွက်မည်'],yes:['Yes','ဟုတ်'],no:['No','မဟုတ်'],
impact:['With these rules, {n} of {m} open applications for the {r} retreat are held as repeat visits.','ဤစည်းမျဉ်းအရ {r} ကြိမ်မြောက်စခန်း၏ စာရင်း {m} ခုအနက် {n} ခုကို ဆက်တိုက်ဝင်မှုကြောင့် ဆိုင်းငံ့ထားပါသည်။'],
reset:['Reset the demo','နမူနာကို မူလအတိုင်း ပြန်ထားရန်'],footmile:['Retreats 78 to 82 use the dates the center announced. Later retreats, places and people are samples. Changes stay in this browser.','စခန်း ၇၈ မှ ၈၂ အထိသည် ကြေညာထားသော ရက်များ ဖြစ်ပါသည်။ ကျန်ရက်များ၊ နေရာအရေအတွက်နှင့် ယောဂီများသည် နမူနာများသာ ဖြစ်ပါသည်။ ပြောင်းလဲမှုများကို ဤ browser တွင်သာ သိမ်းပါသည်။'],
footmrauk:['All dates, times, places and people are samples. Changes stay in this browser.','ရက်များ၊ အချိန်များ၊ နေရာအရေအတွက်နှင့် ယောဂီများသည် နမူနာများသာ ဖြစ်ပါသည်။ ပြောင်းလဲမှုများကို ဤ browser တွင်သာ သိမ်းပါသည်။'],
pA:['Came to the last two','ပြီးခဲ့သော နှစ်ကြိမ် ဝင်ခဲ့သူ'],pB:['Came to the last one','ပြီးခဲ့သော တစ်ကြိမ် ဝင်ခဲ့သူ'],pC:['Came before, then rested','ယခင်က ဝင်ဖူး၍ နားခဲ့သူ'],pD:['First time','ပထမဆုံးအကြိမ်'],pE:['Already applied','စာရင်းပေးပြီးသူ'],
s:['Saved','သိမ်းပြီးပါပြီ'],full:['All places are taken. Move someone first, or use the waiting list.','နေရာပြည့်ပါပြီ။ အရန်စာရင်းကို အသုံးပြုပါ။']};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const L=()=>U.lang==='my'?1:0;
const mm=s=>L()?String(s).replace(/\d/g,d=>'၀၁၂၃၄၅၆၇၈၉'[d]):String(s);
const t=(k,v)=>{let s=T[k][L()];for(const x in v||{})s=s.split('{'+x+'}').join(v[x]);return s};
const ord=n=>L()?mm(n):n+(n%100>10&&n%100<14?'th':['th','st','nd','rd'][n%10]||'th');
const MO=[['Jan','ဇန်နဝါရီ'],['Feb','ဖေဖော်ဝါရီ'],['Mar','မတ်'],['Apr','ဧပြီ'],['May','မေ'],['Jun','ဇွန်'],['Jul','ဇူလိုင်'],['Aug','ဩဂုတ်'],['Sep','စက်တင်ဘာ'],['Oct','အောက်တိုဘာ'],['Nov','နိုဝင်ဘာ'],['Dec','ဒီဇင်ဘာ']];
const pd=s=>s.split('-').map(Number);
const day=s=>{const[y,m,d]=pd(s);return L()?`${MO[m-1][1]} ${mm(d)} ရက်`:`${d} ${MO[m-1][0]}`};
const range=r=>{const[y,m,d]=pd(r.start),e=pd(r.end)[2];return L()?`${mm(y)} ${MO[m-1][1]} ${mm(d)}–${mm(e)} ရက်`:`${d}–${e} ${MO[m-1][0]} ${y}`};
const shift=(s,n)=>{const[y,m,d]=pd(s);return new Date(Date.UTC(y,m-1,d+n)).toISOString().slice(0,10)};

/* ---------- ID numbers: one person, one key, however it is typed ---------- */
const TW=[['BAHANA','ဗဟန'],['MAGADA','မဂဒ'],['THAGAKA','သဃက'],['KAMAYA','ကမရ'],['LAMANA','လမန'],['PAKHANA','ပခန'],['SATANA','စတန'],['MAOUNA','မဥန'],['MAHAMA','မဟမ']];
const TYP=[['N','နိုင်'],['E','ဧည့်'],['P','ပြု']];
const digits=s=>String(s??'').replace(/[၀-၉]/g,c=>c.charCodeAt(0)-0x1040);
const makeId=(st,tw,ty,n)=>{st=+digits(st);n=digits(n).replace(/\D/g,'');tw=String(tw).replace(/\s/g,'').toUpperCase();const f=TW.find(x=>x.includes(tw));if(f)tw=f[0];const y=TYP.find(x=>x.includes(String(ty).trim().toUpperCase())||x.includes(String(ty).trim()));return st>=1&&st<=14&&tw&&y&&n.length===6?`${st}/${tw}(${y[0]})${n}`:null};
const readId=s=>{s=digits(s).replace(/\s/g,'');const m=s.match(/^(\d{1,2})\/([^()]+)\(([^()]+)\)(\d{6})$/);if(m)return makeId(m[1],m[2],m[3].replace(/^NAING$/i,'N'),m[4]);s=s.toUpperCase();return /^[A-Z0-9-]{5,}$/.test(s)?'ID:'+s:null};
const showId=k=>{if(k.startsWith('ID:'))return k.slice(3);const m=k.match(/^(\d+)\/(.+)\((.)\)(\d+)$/);if(!m)return k;const w=TW.find(x=>x[0]===m[2]);return L()?mm(m[1])+'/'+(w?w[1]:m[2])+'('+TYP.find(x=>x[0]===m[3])[1]+')'+mm(m[4]):k};

/* ---------- the rule ---------- */
const HOLD=['attended','admitted','pending','waitlist'];
const track=(C,r)=>C.retreats.filter(x=>C.rules.scope==='all'||x.kind===r.kind).sort((a,b)=>a.start<b.start?-1:1);
const counts=(C,p,rid,skip)=>C.regs.some(g=>g.p===p&&g.r===rid&&g.id!==skip&&(g.status==='attended'||(C.rules.future&&['admitted','pending'].includes(g.status))));
const past=(C,p)=>C.regs.filter(g=>g.p===p&&g.status==='attended').length;
/* How many in a row would this retreat make, looking both backward and forward? */
function run(C,p,r,skip){const q=track(C,r),i=q.findIndex(x=>x.id===r.id);let n=1;for(let j=i-1;j>=0&&counts(C,p,q[j].id,skip);j--)n++;for(let j=i+1;j<q.length&&counts(C,p,q[j].id,skip);j++)n++;return n}
function judge(C,p,r,reg){
  const skip=reg?.id,same=C.regs.filter(g=>g.p===p&&g.r===r.id&&HOLD.includes(g.status)&&g.id!==skip);
  const n=run(C,p,r,skip);
  if(reg?.why)return{code:'ok',n};
  if(same.some(g=>!reg||g.id<reg.id))return{code:'dup',n,reg:same[0]};
  const c=past(C,p);
  if(r.kind==='old'&&c<C.rules.newMax||r.kind==='new'&&c>=C.rules.newMax)return{code:'kind',n};
  if(n>=C.rules.limit)return{code:'streak',n};
  return{code:'ok',n}}
const nextFor=(C,p,r)=>[...C.retreats].sort((a,b)=>a.start<b.start?-1:1).find(x=>!x.closed&&x.start>TODAY&&(!r||x.id!==r.id)&&judge(C,p,x).code==='ok'&&(!r||x.start>r.start||judge(C,p,r).code==='kind'));
const lookalike=(C,p)=>{const a=C.people[p];if(!a?.name)return false;const k=(n,f)=>(n+'|'+f).replace(/\s/g,'').toLowerCase(),ks=x=>[[x.name,x.father],[x.my,x.fmy]].filter(y=>y[0]&&y[1]).map(y=>k(...y)),mine=ks(a);return Object.entries(C.people).some(([q,b])=>q!==p&&ks(b).some(y=>mine.includes(y)))};

/* ---------- sample data ---------- */
const TODAY='2026-12-25',KEY='yogi-register-v1';
function seed(){
  const N=[['Aung Min Thu','အောင်မင်းသူ','Kyaw Thein','ကျော်သိန်း','m'],['Thida Aye','သီတာအေး','Maung Maung','မောင်မောင်','f'],['Zaw Lin','ဇော်လင်း','Hla Tun','လှထွန်း','m'],['Khin Mar Wai','ခင်မာဝေ','Than Oo','သန်းဦး','f'],['Myo Set','မျိုးဆက်','Win Naing','ဝင်းနိုင်','m'],['Nilar Soe','နီလာစိုး','Tin Soe','တင်စိုး','f'],['Htet Naung','ထက်နောင်','Aye Ko','အေးကို','m'],['San San Yi','စန်းစန်းရီ','Ba Thaung','ဘသောင်း','f'],['Kyaw Swe','ကျော်ဆွေ','Mya Than','မြသန်း','m'],['Ei Phyu','အိဖြူ','Soe Win','စိုးဝင်း','f'],['Tun Tun Oo','ထွန်းထွန်းဦး','Khin Maung','ခင်မောင်','m'],['May Thu','မေသူ','Sein Win','စိန်ဝင်း','f'],['Phyo Wai','ဖြိုးဝေ','Nyunt Shwe','ညွန့်ရွှေ','m'],['Hnin Yu','နှင်းယု','Tun Aung','ထွန်းအောင်','f']];
  const mk=(retreats,rules,plan)=>{const C={retreats,rules,people:{},regs:[]};let id=1;
    N.forEach((x,i)=>{const k=`${i%3?12:i%2?7:11}/${i%3?TW[i%5][0]:i%2?'PAKHANA':'SATANA'}(N)${String(i+1).padStart(6,'0')}`;C.people[k]={name:x[0],my:x[1],father:x[2],fmy:x[3],g:x[4],phone:'09 000 000 '+String(i+1).padStart(3,'0'),as:'lay',age:28+i*3}});
    const ks=Object.keys(C.people);plan.forEach(([r,i,status,via])=>C.regs.push({id:id++,r,p:ks[i],status,via:via||'web',bus:i%3===0}));C.seq=id;return C};
  const R=(id,no,kind,start,cap,closed)=>({id,no,kind,start,end:shift(start,2),cap,closed:!!closed,list:shift(start,id==='82'?-14:-7)});
  return{mile:mk([R('78',78,'old','2026-11-06',120,1),R('79',79,'new','2026-11-20',120,1),R('80',80,'new','2026-12-04',120,1),R('81',81,'old','2026-12-18',120,1),R('82',82,'new','2027-01-08',120,1),R('83',83,'old','2027-01-22',120),R('84',84,'new','2027-02-05',120),R('85',85,'old','2027-02-19',120)],
      {limit:2,scope:'track',newMax:1,future:true},
      [['78',0,'attended'],['81',0,'attended'],['81',1,'attended'],['78',2,'attended'],['78',4,'attended'],['81',4,'attended'],['79',5,'attended'],['80',6,'attended'],['78',7,'attended'],['81',7,'noshow'],['79',8,'attended'],['80',9,'attended'],['81',10,'attended'],
       ['82',11,'admitted'],['82',12,'admitted'],['82',13,'waitlist'],['83',4,'pending','phone'],['83',5,'pending'],['83',5,'pending'],['83',6,'pending'],['83',7,'pending'],['83',8,'pending'],['83',10,'pending','phone'],['83',12,'pending','phone']]),
    mrauk:mk([R('1',1,'all','2026-10-16',80,1),R('2',2,'all','2026-11-13',80,1),R('3',3,'all','2026-12-11',80,1),R('4',4,'all','2027-01-15',80),R('5',5,'all','2027-02-12',80),R('6',6,'all','2027-03-12',80)],
      {limit:3,scope:'all',newMax:1,future:true},
      [['2',0,'attended'],['3',0,'attended'],['3',1,'attended'],['1',2,'attended'],['2',4,'attended'],['3',4,'attended'],['1',5,'attended'],['3',6,'attended'],['1',7,'attended'],['2',7,'attended'],['3',7,'noshow'],
       ['4',4,'pending','phone'],['4',5,'pending'],['4',5,'pending'],['4',6,'pending'],['4',7,'pending'],['4',9,'pending'],['4',12,'pending']])}}
const CN={mile:{s:['18 Mile Forest','၁၈ မိုင်တောရ'],n:['18 Mile Forest Dhamma Center','၁၈ မိုင်တောရ'],a:['Yangon–Mandalay Expressway, Hlegu','ရန်ကုန်-မန္တလေး အမြန်လမ်း၊ လှည်းကူး']},mrauk:{s:['Mrauk-U Dhamma Center','မြောက်ဦးဓမ္မစင်တာ'],n:['Mrauk-U Dhamma Center (Rakkhapura Buddhist University)','မြောက်ဦးဓမ္မစင်တာ (ရက္ခပူရဗုဒ္ဓတက္ကသိုလ်)'],a:['10th Mile, Yangon–Bago Road','၁၀ မိုင်၊ ရန်ကုန်-ပဲခူးလမ်း']}};
/* photos come from each center's own Facebook page; [file name, English caption, Burmese caption] */
const PH={mile:{h:['Come and sit with us for three days in the forest','တောရိပ်အောက်တွင် သုံးရက်တာ တရားအားထုတ်ရန် ဖိတ်ခေါ်ပါသည်'],fb:'18 Mile Forest',a:['mile-monk','Seated in meditation at the foot of a tree','သစ်ပင်ရင်း၌ တရားထိုင်နေပုံ'],b:['mile-talk','Dhamma talk at retreat 81, 20 December 2026','၈၁ ကြိမ်မြောက် တရားစခန်း၊ ၂၀.၁၂.၂၀၂၆'],c:['mile-hall','Evening sitting at retreat 81','၈၁ ကြိမ်မြောက် တရားစခန်း၊ ညပိုင်း'],d:['mile-walk','The line of monks on the center’s road','တောရလမ်းပေါ်မှ သံဃာတော်များ']},
mrauk:{h:['Come and sit with us at <span style="white-space:nowrap">Mrauk-U</span> Dhamma Center','မြောက်ဦးဓမ္မစင်တာတွင် တရားအားထုတ်ရန် ဖိတ်ခေါ်ပါသည်'],fb:'Rakkhapura Buddhist University - Yangon',a:['rbu-hall','Monks paying respects in the hall, October 2026','ခန်းမအတွင်း သံဃာတော်များ'],b:['rbu-study','Monks at a study session','စာသင်ခန်းရှိ သံဃာတော်များ'],c:['rbu-building','The university building at 10th Mile','၁၀ မိုင်ရှိ တက္ကသိုလ် အဆောက်အအုံ'],d:['rbu-library','The library','စာကြည့်တိုက်']}};
const pic=(k,c)=>{const p=PH[U.c][k];return `<figure class="${c}"><img src="${photo(p[0])}" alt="${p[1+L()]}" ${k==='a'?'fetchpriority="high"':'loading="lazy"'}>${k==='a'?'':`<figcaption>${p[1+L()]}</figcaption>`}</figure>`};
const U={lang:'my',c:ONLY||'mile',view:'home',tab:'apps',r:null,p:null,oret:{mile:'83',mrauk:'4'},aret:{mile:'81',mrauk:'3'},id:{},q:''};
let S;
try{const x=JSON.parse(localStorage.getItem(KEY));S=x.S;if(x.chose)U.lang=U.chose=x.chose;if(!ONLY&&CN[x.c])U.c=x.c;if(!S.mile||!S.mrauk)throw 0}catch{S=seed()}
let other;try{other=JSON.parse(localStorage.getItem(KEY)).c}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({S,chose:U.chose,c:ONLY?other:U.c}))}catch{}};
const C=()=>S[U.c],ret=id=>C().retreats.find(r=>r.id===id);
const pname=p=>{const x=C().people[p]||{};return esc(L()&&x.my||x.name||showId(p))},pfather=p=>{const x=C().people[p]||{};return esc(L()&&x.fmy||x.father||'')};

/* ---------- history strip ---------- */
const cell=(k,h,w)=>`<div class="${k}"><b>${h}</b>${w}</div>`;
function trail(p,r,code){const q=track(C(),r),i=q.findIndex(x=>x.id===r.id);return `<div class="trail">${q.slice(Math.max(0,i-2),i+2).map(x=>{const g=C().regs.find(g=>g.p===p&&g.r===x.id&&HOLD.includes(g.status));let k='skip',w='skipped';
  if(g&&g.status==='attended'){k='attended';w='attended'}else if(g){k='booked';w=g.status}else if(x.id===r.id){k=code==='streak'?'stop':'ok';w=code==='streak'?'rest':'thisone'}
  else if(x.start>r.start){if(code!=='streak')return'';k='ok';w=null}
  return cell(k,ord(x.no),w?t(w):day(x.start))}).join('')}</div>`}

/* ---------- screens ---------- */
const kindTag=r=>`<span class="tag">${t(r.kind)}</span>`;
const nth=r=>L()?`(${mm(r.no)}) ကြိမ်မြောက်`:ord(r.no)+' retreat';
const lock=()=>`<button class="brand" data-a="home">${CN[U.c].s[L()]}<small>${t('ann')}</small></button>`;
function topbar(){const seg=(a,x)=>`<button data-a="role" data-v="${a}" aria-pressed="${(U.view==='office')===(a==='office')}">${t(x)}</button>`,nl=(v,k)=>`<button class="nl" data-a="jump" data-v="${v}">${t(k)}</button>`;
  return `<div class="demo"><div class="in"><p>${t('note')}</p>${ONLY?'':`<select id="csel" aria-label="${t('center')}">${Object.keys(CN).map(k=>`<option value="${k}" ${k===U.c?'selected':''}>${CN[k].s[L()]}</option>`).join('')}</select>`}<div class="seg">${seg('home','yogi')}${seg('office','office')}</div></div></div>
  <header class="nav"><div class="in">${lock()}${U.view==='office'?'':nl('list','n1')+nl('how','n2')+`<button class="nl" data-a="status">${t('n3')}</button>`}<button data-a="lang" lang="${L()?'en':'my'}">${L()?'English':'မြန်မာ'}</button></div></header>`}
const ruleLine=()=>t('ruleP',{n:mm(C().rules.limit),s:C().rules.scope==='track'?t('ruleS'):''});
function home(){const rs=C().retreats.filter(r=>r.start>TODAY).sort((a,b)=>a.start<b.start?-1:1),x=rs.find(r=>!r.closed),n=C().rules.limit;
  return `<section class="hero"><div class="txt"><h1>${PH[U.c].h[L()]}</h1><p>${t('wel')}</p><div><p class="meta">${t('nx')}</p><p class="when">${range(x)}</p><p>${nth(x)}, ${t(x.kind).toLowerCase()}</p></div><button class="gold" data-a="pick" data-v="${x.id}">${t('apply')}</button><button class="link" data-a="jump" data-v="list">${t('heroB')}</button></div>${pic('a','')}</section><main class="in">
  <section id="list"><h2>${t('up')}</h2><p class="meta" style="margin-top:4px">${t('upP')}</p><div class="dates">${rs.map(r=>`<article class="${r.closed?'shut':''}"><div><strong>${range(r)}</strong>${nth(r)}</div><div>${kindTag(r)}<br><span class="meta">${t('places',{n:mm(r.cap)})}</span></div><p class="meta">${t('listOn',{c:day(r.list)})}</p>${r.closed?`<span>${t('closed')}</span>`:`<button data-a="pick" data-v="${r.id}">${t('apply')}</button>`}</article>`).join('')}</div></section>
  <section class="sec pair">${pic('c','')}${pic('d','')}</section>
  <section class="sec half" id="how">${pic('b','tall')}<div><h2>${t('how')}</h2><ol class="how">${[1,2,3].map(i=>`<li><b>${t('s'+i)}</b>${U.c==='mrauk'&&i===1?t('s1m'):t('s'+i+'p')}</li>`).join('')}</ol><h2>${t('ruleH',{n:mm(n)})}</h2><p style="margin:10px 0 16px">${ruleLine()}</p><div class="trail">${Array.from({length:n+1},(_,i)=>i<n-1?cell('attended',mm(i+1),t('attended')):i===n-1?cell('stop',mm(n),t('rest')):cell('ok',mm(1),t('again'))).join('')}</div></div></section>
  <section class="sec box row" style="justify-content:space-between;gap:18px 40px"><div style="flex:1 1 320px"><h2>${t('mine')}</h2><p style="margin-top:6px">${t('mineP')}</p></div><button data-a="status">${t('mineB')}</button></section></main>`}
const prog=n=>`<ol class="prog">${['g1','g2','g3'].map((k,i)=>`<li class="${i<n?'on':''}">${t(k)}</li>`).join('')}</ol>`;
function idForm(){const d=U.id,ps=Object.keys(C().people),pend=C().regs.find(g=>g.status==='pending'&&g.r===(U.r||U.oret[U.c])&&judge(C(),g.p,ret(g.r),g).code==='ok');
  const s=[[0,'pA'],[1,'pB'],[2,'pC'],[3,'pD'],[pend?ps.indexOf(pend.p):-1,'pE']].filter(x=>x[0]>=0);
  return `<form id="idf" class="stack" novalidate><h2>${t('idH')}</h2><p class="meta">${t('idP')}</p>
  ${d.other?`<label for="oid">${t('otherN')}<input id="oid" autocomplete="off" value="${esc(d.oid)}"></label>`:`<div class="idg"><label for="st">${t('st')}<select id="st">${Array.from({length:14},(_,i)=>`<option value="${i+1}" ${(+d.st||12)===i+1?'selected':''}>${mm(i+1)}/</option>`).join('')}</select></label><label for="twn">${t('twn')}<input id="twn" list="tw" autocomplete="off" value="${esc(d.tw)}" placeholder="${L()?'ဗဟန':'BAHANA'}"></label><label for="ty">${t('ty')}<select id="ty">${TYP.map(x=>`<option value="${x[0]}" ${d.ty===x[0]?'selected':''}>(${x[L()]})</option>`).join('')}</select></label><label for="nn">${t('num')}<input id="nn" inputmode="numeric" autocomplete="off" value="${esc(d.n)}" placeholder="${mm('000000')}"></label></div>`}
  <label class="chk" for="oth"><input type="checkbox" id="oth" ${d.other?'checked':''}><span>${t('other')}</span></label><button class="go">${t('check')}</button></form>
  <div class="box" style="margin-top:22px"><h3>${t('try')}</h3><div class="opt">${s.map(([i,k])=>`<button data-a="sample" data-v="${esc(ps[i])}">${t(k)}</button>`).join('')}</div></div>`}
const backB=`<button class="link" data-a="home">`;
const rhead=r=>`<div class="row"><h1>${nth(r)}</h1>${kindTag(r)}</div><p>${range(r)}. ${t('opens',{a:day(shift(r.start,-1)),b:day(r.end)})}</p>`;
function checkV(){const r=ret(U.r);return `<main class="in"><div class="narrow stack">${backB}${t('back')}</button>${rhead(r)}${prog(1)}<div class="paper">${idForm()}</div></div></main>`}
function resultV(){const r=ret(U.r),p=U.p,j=judge(C(),p,r),nx=j.code==='ok'||j.code==='dup'?null:nextFor(C(),p,r);
  const nxt=`<p><strong>${nx?t('nextP',{n:ord(nx.no),d:range(nx)}):t('noneP')}</strong></p>${nx?`<button class="go" data-a="go" data-v="${nx.id}">${t('nextB')}</button>`:''}`;
  const known=C().people[p]?.name?`<p class="meta">${pname(p)} · ${esc(showId(p))}</p>`:`<p class="meta">${esc(showId(p))}</p>`;let b;
  if(j.code==='streak')b=`<section class="res no2 stack"><h2>${t('restH')}</h2>${known}${trail(p,r,'streak')}<p>${t('restP',{n:mm(j.n)})}</p>${nxt}</section>`;
  else if(j.code==='kind')b=`<section class="res warn stack"><h2>${t('kindH',{k:t(r.kind).toLowerCase()})}</h2>${known}<p>${t(r.kind==='old'?'kindOld':'kindNew')}</p>${nxt}</section>`;
  else if(j.code==='dup')b=`<section class="res warn stack"><h2>${t('dupH')}</h2>${known}<p>${t('dupP')}</p><p><span class="tag">${t(j.reg.status)}</span></p><button data-a="seeStatus">${t('mineB')}</button></section>`;
  else{const x=U.draft||{},f=(k,a='')=>`<label for="f-${k}">${t(k)}<input id="f-${k}" value="${esc(x[k])}" ${a}></label>`,o=(k,vs)=>`<label for="f-${k}">${t(k)}<select id="f-${k}">${vs.map(v=>`<option value="${v}" ${x[k]===v?'selected':''}>${t(v)}</option>`).join('')}</select></label>`;
    b=`<section class="res ${j.n===C().rules.limit-1&&j.n>1?'warn':'ok'} stack"><h2>${t('okH')}</h2>${known}${r.kind==='new'?'':trail(p,r,'ok')}${j.n===C().rules.limit-1&&j.n>1?`<p>${t('okLast',{n:mm(j.n)})}</p>`:''}</section>
    <form id="apf" class="stack paper" novalidate><h2>${t('formH')}</h2><div class="fg">${f('name','autocomplete="off"')}${f('father','autocomplete="off"')}${f('age','inputmode="numeric"')}${f('phone','type="tel"')}${o('g',['m','f'])}${o('as',['lay','monk','novice','nun'])}</div>
    <div><label class="chk" for="f-bus"><input type="checkbox" id="f-bus" ${x.bus?'checked':''}><span>${t('bus')}</span></label><label class="chk" for="f-agree"><input type="checkbox" id="f-agree" ${x.agree?'checked':''}><span>${t('agree')}</span></label></div><button class="go">${t('send')}</button></form>`}
  return `<main class="in"><div class="narrow stack">${backB}${t('back')}</button>${rhead(r)}${prog(j.code==='ok'?3:2)}${b}</div></main>`}
const ref=g=>(U.c==='mile'?'M':'R')+g.r+'-'+String(g.id).padStart(3,'0');
function doneV(){const g=C().regs.find(x=>x.id===U.reg),r=ret(g.r);return `<main class="in"><div class="narrow stack">${rhead(r)}<section class="res ok stack"><h2>${t('doneH')}</h2><p>${pname(g.p)} · ${esc(showId(g.p))}</p><p>${t('doneP',{r:'<strong>'+ref(g)+'</strong>',c:day(r.list)})}</p><div class="row"><button data-a="seeStatus">${t('mineB')}</button><button data-a="home">${t('back')}</button></div></section></div></main>`}
function hist(p,own){const gs=C().regs.filter(g=>g.p===p).sort((a,b)=>ret(b.r).start<ret(a.r).start?-1:1);return gs.length?`<ul class="apps">${gs.map(g=>{const r=ret(g.r),fut=r.start>TODAY;return `<li><div><strong>${nth(r)}</strong><div class="sm">${range(r)}</div></div><div>${t(g.status)}${g.why?`<div class="sm">${esc(t('excBy',{w:g.why}))}</div>`:''}</div><div class="row">${own&&fut&&HOLD.includes(g.status)?`<button data-a="cancel" data-v="${g.id}">${t('cancel')}</button>`:''}</div></li>`}).join('')}</ul>`:`<p>${t('none')}</p>`}
function statusV(){return `<main class="in"><div class="narrow stack">${backB}${t('back')}</button><h1>${t('statH')}</h1>${U.p?`<p>${pname(U.p)} · ${esc(showId(U.p))}</p><div class="paper">${hist(U.p,true)}</div>`:`<div class="paper">${idForm()}</div>`}</div></main>`}

const rsel=(id,v,f)=>`<label for="${id}">${t('retreat')}<select id="${id}">${C().retreats.filter(f).map(r=>`<option value="${r.id}" ${r.id===v?'selected':''}>${nth(r)}, ${range(r)}, ${t(r.kind)}</option>`).join('')}</select></label>`;
function sorted(){const r=ret(U.oret[U.c]),gs=C().regs.filter(g=>g.r===r.id&&!['attended','noshow','cancelled'].includes(g.status)).map(g=>({g,j:judge(C(),g.p,r,g),look:lookalike(C(),g.p)}));
  const pend=gs.filter(x=>x.g.status==='pending');return{r,gs,held:pend.filter(x=>x.j.code!=='ok'||x.look),ready:pend.filter(x=>x.j.code==='ok'&&!x.look),done:gs.filter(x=>x.g.status!=='pending'),adm:gs.filter(x=>x.g.status==='admitted').length}}
function came(p,r){const q=track(C(),r),i=q.findIndex(x=>x.id===r.id),xs=q.slice(Math.max(0,i-3),i).filter(x=>counts(C(),p,x.id));return xs.length?' ('+xs.map(x=>ord(x.no)).join(', ')+')':''}
function appRow({g,j,look},r){const flag=j.code==='streak'?`<span class="tag stop">${t('fStreak',{n:mm(j.n)})}</span>`:j.code==='dup'?`<span class="tag new2">${t('fDup')}</span>`:j.code==='kind'?`<span class="tag new2">${t('fKind')}</span>`:look?'':g.why?`<span class="sm">${esc(t('excBy',{w:g.why}))}</span>`:`<span class="sm">${t('fOk')}</span>`;
  const b=(a,k,c='')=>`<button class="${c}" data-a="set" data-s="${a}" data-v="${g.id}">${t(k)}</button>`;
  return `<li><div><strong>${pname(g.p)}</strong><div class="sm">${esc(showId(g.p))}${pfather(g.p)?'<br>'+t('father')+': '+pfather(g.p):''}</div></div><div><div>${t('times',{n:mm(past(C(),g.p))})}${came(g.p,r)}</div>${flag}${look?`<div class="sm">${t('fLook')}</div>`:''}</div><div class="row">${g.status!=='pending'?`<span class="tag ${g.status==='admitted'?'':'off'}">${t(g.status)}</span>${b('pending','undo')}`:(j.code==='ok'?b('admitted','admit','go')+b('waitlist','wait'):j.code==='dup'?'':`<button data-a="exc" data-v="${g.id}">${t('exc')}</button>`)+b('declined',j.code==='dup'?'rmv':'decl')}</div></li>`}
function officeV(){const tabs=[['apps','tApps'],['arr','tArr'],['yogi','tYogi'],['rule','tRule']];let b;
  if(U.tab==='apps'){const s=sorted(),sec=(k,xs)=>xs.length?`<h2 style="margin:26px 0 10px">${t(k)} (${mm(xs.length)})</h2><ul class="apps">${xs.map(x=>appRow(x,s.r)).join('')}</ul>`:'';
    b=`<div class="row" style="align-items:end"><div style="flex:1 1 320px">${rsel('osel',s.r.id,r=>r.start>TODAY)}</div><button data-a="imp">${t('imp')}</button><button data-a="pub">${t('pub')}</button></div>
    <div class="figs"><div><b>${mm(s.gs.length)}</b>${t('applied')}</div><div class="hot"><b>${mm(s.held.length)}</b>${t('held')}</div><div><b>${mm(s.ready.length)}</b>${t('clear')}</div><div><b>${mm(s.adm)}</b>${t('adm',{n:mm(s.r.cap)})}</div></div>
    ${s.ready.length?`<button class="go" data-a="admAll">${t('admAll',{n:mm(s.ready.length)})}</button>`:''}${s.gs.length?sec('sHeld',s.held)+sec('sReady',s.ready)+sec('sDone',s.done):`<p>${t('empty')}</p>`}`}
  else if(U.tab==='arr'){const id=U.aret[U.c],gs=C().regs.filter(g=>g.r===id&&['admitted','attended','noshow'].includes(g.status));
    b=`${rsel('asel',id,()=>true)}<p style="margin-block:14px;max-width:44em">${t('arrP')}</p>${gs.length?`<ul class="apps">${gs.map(g=>`<li><div><strong>${pname(g.p)}</strong><div class="sm">${esc(showId(g.p))}</div></div><div>${t(g.status)}</div><div class="row opt" style="margin:0"><button data-a="set" data-s="attended" data-v="${g.id}" aria-pressed="${g.status==='attended'}">${t('came')}</button><button data-a="set" data-s="noshow" data-v="${g.id}" aria-pressed="${g.status==='noshow'}">${t('didnt')}</button></div></li>`).join('')}</ul>`:`<p>${t('arrNone')}</p>`}`}
  else if(U.tab==='yogi'){const q=digits(U.q).toLowerCase().trim(),ps=Object.keys(C().people).filter(p=>{const x=C().people[p];return !q||[x.name,x.my,p,digits(showId(p))].some(s=>String(s||'').toLowerCase().includes(q))});
    b=`<form id="qf" class="row" style="align-items:end"><label for="q" style="flex:1 1 260px">${t('find')}<input id="q" value="${esc(U.q)}"></label><button class="go">${t('srch')}</button></form><div class="two" style="margin-top:20px"><div>${ps.length?`<ul class="apps">${ps.map(p=>`<li style="grid-template-columns:minmax(0,1fr) auto"><button class="link" style="text-align:start" data-a="who" data-v="${esc(p)}">${pname(p)}</button><span class="sm">${t('times',{n:mm(past(C(),p))})}</span></li>`).join('')}</ul>`:t('findNone')}</div>${(U.who=C().people[U.who]?U.who:ps[0])?`<section class="box stack"><h2>${pname(U.who)}</h2><p class="meta">${esc(showId(U.who))}<br>${t('father')}: ${pfather(U.who)}<br>${esc(C().people[U.who].phone)}</p>${hist(U.who)}</section>`:''}</div>`}
  else{const R=C().rules,o=(k,v,w)=>`<button data-a="rule" data-k="${k}" data-v="${v}" aria-pressed="${String(R[k])===String(v)}">${w}</button>`,s=sorted(),pend=[...s.held,...s.ready];
    b=`<div class="narrow" style="margin-left:0"><div class="rule"><h3>${t('r1')}</h3><div class="opt">${[2,3,4].map(n=>o('limit',n,t('inrow',{n:ord(n)}))).join('')}</div></div>
    <div class="rule"><h3>${t('r2')}</h3><div class="opt">${o('scope','track',t('scT'))}${o('scope','all',t('scA'))}</div></div><div class="rule"><h3>${t('r3')}</h3><div class="opt">${[1,2,3].map(n=>o('newMax',n,L()?t('rn',{n:mm(n)}):n+(n>1?' retreats':' retreat'))).join('')}</div></div>
    <div class="rule"><h3>${t('r4')}</h3><div class="opt">${o('future',true,t('yes'))}${o('future',false,t('no'))}</div></div><section class="box" style="margin-top:22px"><p>${ruleLine()}</p><p style="margin-top:10px"><strong>${t('impact',{n:mm(pend.filter(x=>x.j.code==='streak').length),m:mm(pend.length),r:ord(s.r.no)})}</strong></p></section></div>`}
  return `<main class="in"><h1 style="font-size:30px">${CN[U.c].n[L()]}</h1><p class="meta" style="margin-bottom:12px">${CN[U.c].a[L()]}</p><nav class="tabs">${tabs.map(([k,w])=>`<button data-a="tab" data-v="${k}" aria-pressed="${U.tab===k}">${t(w)}</button>`).join('')}</nav>${b}</main>`}
function render(up){document.documentElement.lang=U.lang;document.body.dataset.c=U.c;document.title=CN[U.c].s[L()]+' | '+t('ann');$('app').innerHTML=topbar()+({home,check:checkV,result:resultV,done:doneV,status:statusV,office:officeV})[U.view]()+`<footer><div class="in"><div>${lock()}<p style="margin-top:12px">${CN[U.c].a[L()]}</p></div><div><p>${t('by')}. ${t('foot'+U.c)}</p><p style="margin-top:8px">${t('phS',{c:PH[U.c].fb})}</p><button class="link" data-a="reset">${t('reset')}</button></div></div></footer>`;save();if(up)scrollTo(0,0)}
const $=i=>document.getElementById(i);
/* each screen is one step in the browser's history, so Back goes back one step */
const here=()=>({view:U.view,c:U.c,r:U.r,p:U.p,reg:U.reg,tab:U.tab});
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const hist2=(f,s,y)=>{try{history[f+'State']({yogi:s,y},'')}catch{}};
let at;const step=()=>{const n=here();if(same(n,at))return;hist2('replace',at,scrollY);hist2('push',n,0);at=n};
const go=(v,x)=>{Object.assign(U,{view:v},x);step();render(true)};
const fits=x=>x&&CN[x.c]&&(!ONLY||x.c===ONLY)&&['home','check','result','done','status','office'].includes(x.view)&&(!['check','result'].includes(x.view)||S[x.c].retreats.some(r=>r.id===x.r))&&(x.view!=='result'||x.p)&&(x.view!=='done'||S[x.c].regs.some(g=>g.id===x.reg));
const show=x=>{if(!fits(x))x={view:'home',c:U.c,r:null,p:null,tab:U.tab};Object.assign(U,x);if(U.view==='result'&&U.dp!==U.p)fill(U.p);at=here()};
addEventListener('popstate',e=>{if(!e.state?.yogi)return;grab();if($('dlg').open)$('dlg').close();show(e.state.yogi);render();scrollTo(0,e.state.y||0)});
let tt;const toast=s=>{$('toast').textContent=s;clearTimeout(tt);tt=setTimeout(()=>$('toast').textContent='',3500)};
const grab=()=>{const d=U.id;if($('oid'))d.oid=$('oid').value;if($('twn')){d.st=$('st').value;d.tw=$('twn').value;d.ty=$('ty').value;d.n=$('nn').value}if($('apf')){const x=U.draft||={};['name','father','age','phone','g','as'].forEach(k=>x[k]=$('f-'+k).value);x.bus=$('f-bus').checked;x.agree=$('f-agree').checked}};
/* mark the fields that still need an answer and take the person to the first one */
const okay=i=>{const e=$(i);e.removeAttribute('aria-invalid');e.removeAttribute('aria-describedby');$('e-'+i)?.remove()};
const flag=bad=>{document.querySelectorAll('[aria-invalid]').forEach(e=>okay(e.id));if(!bad.length)return false;
  bad.forEach(([i,k])=>{const e=$(i),m=document.createElement('span');m.className='ferr';m.id='e-'+i;m.textContent=t('e_'+k);e.setAttribute('aria-invalid','true');e.setAttribute('aria-describedby',m.id);e.closest('label').append(m)});
  const e=$(bad[0][0]);e.focus({preventScroll:true});e.closest('label').scrollIntoView({block:'center'});return true};
const fill=p=>{const x=C().people[p];U.dp=p;U.draft=x?.name?{name:L()&&x.my||x.name,father:L()&&x.fmy||x.father,age:x.age,phone:x.phone,g:x.g,as:x.as}:{}};
const useP=p=>{fill(p);go(U.view==='status'?'status':'result',{p})};
const dlg=h=>{$('dlg').innerHTML=h;if(!$('dlg').open)$('dlg').showModal()};
const add=(r,p,via,x)=>{const g={id:C().seq++,r,p,status:'pending',via,...x};C().regs.push(g);return g};
const A={
  jump:v=>{if(U.view!=='home')go('home',{r:null,p:null});$(v).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})},
  home:()=>go('home',{r:null,p:null}),role:v=>v==='office'?go('office'):go('home',{r:null,p:null}),lang:()=>{grab();U.lang=U.chose=L()?'en':'my';render()},
  pick:v=>go('check',{r:v,p:null,id:{}}),go:v=>go('result',{r:v}),status:()=>go('status',{p:null,r:null,id:{}}),seeStatus:()=>go('status'),sample:v=>useP(v),
  cancel:v=>{C().regs.find(g=>g.id==v).status='cancelled';toast(t('cancelled'));render()},
  tab:v=>{U.tab=v;step();render()},who:v=>{U.who=v;render()},rule:(v,e)=>{const k=e.dataset.k;C().rules[k]=k==='scope'?v:JSON.parse(v);render()},
  set:(v,e)=>{const g=C().regs.find(g=>g.id==v),s=e.dataset.s,r=ret(g.r);if(s==='admitted'&&C().regs.filter(x=>x.r===g.r&&x.status==='admitted').length>=r.cap)return toast(t('full'));if(s==='pending')delete g.why;g.status=s;render()},
  admAll:()=>{const s=sorted();s.ready.slice(0,Math.max(0,s.r.cap-s.adm)).forEach(x=>x.g.status='admitted');render();toast(t('s'))},
  exc:v=>{const g=C().regs.find(g=>g.id==v);dlg(`<form id="exf" class="stack" data-v="${g.id}"><h2>${t('excH',{p:pname(g.p)})}</h2><p>${t('excP')}</p><label for="why">${t('why')}<input id="why" value="${t('whyD')}"></label><div class="row"><button class="go">${t('save')}</button><button type="button" data-a="shut">${t('close')}</button></div></form>`)},
  shut:()=>$('dlg').close(),
  imp:()=>dlg(`<form id="imf" class="stack"><h2>${t('imp')}</h2><p>${t('impP')}</p><label for="rows">${t('impT')}<textarea id="rows" rows="7"></textarea></label><div class="row"><button class="go">${t('impB')}</button><button type="button" data-a="impS">${t('impS')}</button><button type="button" data-a="shut">${t('close')}</button></div></form>`),
  impS:()=>{const ps=Object.keys(C().people),l=U.lang;U.lang='my';const line=i=>{const x=C().people[ps[i]];return[x.my,x.fmy,showId(ps[i]),mm(x.phone)].join('\t')};const s=[line(0),line(2),line(9),line(2)];U.lang=l;s.push(['အောင်မင်းသူ','ကျော်သိန်း','၁၂/ကမရ(နိုင်)၀၀၀၀၉၉','၀၉ ၀၀၀ ၀၀၀ ၀၉၉'].join('\t'));$('rows').value=s.join('\n')},
  pub:()=>{const s=sorted(),a=s.gs.filter(x=>x.g.status==='admitted');dlg(`<div class="stack"><h2>${t('pub')}</h2>${a.length?`<pre id="ptxt">${CN[U.c].n[L()]}\n${nth(s.r)}, ${range(s.r)}\n${t('pubHead')} (${mm(a.length)})\n\n${a.map((x,i)=>`${mm(i+1)}. ${pname(x.g.p)} (${t('father')}: ${pfather(x.g.p)})`).join('\n')}</pre>`:`<p>${t('pubNone')}</p>`}<div class="row">${a.length?`<button class="go" data-a="copy">${t('copy')}</button>`:''}<button data-a="shut">${t('close')}</button></div></div>`)},
  copy:async()=>{try{await navigator.clipboard.writeText($('ptxt').textContent);A.shut();toast(t('copied'))}catch{A.shut();toast(t('copyNo'))}},
  reset:()=>{S=seed();Object.assign(U,{oret:{mile:'83',mrauk:'4'},aret:{mile:'81',mrauk:'3'},q:'',id:{},draft:null,dp:null});go(U.view==='office'?'office':'home',{p:null});toast(t('s'))}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)A[b.dataset.a](b.dataset.v,b)});
document.addEventListener('input',e=>{if(e.target.getAttribute('aria-invalid'))okay(e.target.id)});
document.addEventListener('change',e=>{const i=e.target.id,v=e.target.value;if(i==='csel'){U.c=v;U.who=null;go(U.view==='office'?'office':'home',{p:null,r:null})}else if(i==='osel'){U.oret[U.c]=v;render()}else if(i==='asel'){U.aret[U.c]=v;render()}else if(i==='oth'){grab();U.id.other=e.target.checked;render()}});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target.id;
  if(f==='idf'){grab();const d=U.id,k=d.other?readId(d.oid||''):makeId(d.st,d.tw,d.ty,d.n);if(!k){const n=digits(d.n).replace(/\D/g,'').length===6;return flag(d.other?[['oid','oid']]:[...(d.tw.trim()?[]:[['twn','twn']]),...(n?[]:[['nn','nn']])])}useP(k)}
  if(f==='apf'){grab();const x=U.draft,j=judge(C(),U.p,ret(U.r));if(j.code!=='ok')return render(true);const yrs=+digits(x.age);if(flag([[!x.name.trim(),'name'],[!x.father.trim(),'father'],[!(yrs>=1&&yrs<=120),'age'],[digits(x.phone).replace(/\D/g,'').length<7,'phone'],[!x.agree,'agree']].filter(y=>y[0]).map(y=>['f-'+y[1],y[1]])))return;
    const o=C().people[U.p]||{},same=o.my===x.name;C().people[U.p]={...o,name:same?o.name:x.name.trim(),my:same?o.my:x.name===o.name?o.my:'',father:o.fmy===x.father?o.father:x.father.trim(),fmy:o.fmy===x.father||o.father===x.father?o.fmy:'',age:digits(x.age),phone:x.phone,g:x.g,as:x.as};
    const g=add(U.r,U.p,'web',{bus:x.bus});U.draft=null;U.dp=null;go('done',{reg:g.id})}
  if(f==='qf'){U.q=$('q').value;U.who=null;render()}
  if(f==='exf'){const g=C().regs.find(g=>g.id==e.target.dataset.v);g.why=$('why').value.trim()||t('whyD');A.shut();render();toast(t('s'))}
  if(f==='imf'){let a=0,c=0;const ids=[];$('rows').value.split('\n').filter(l=>l.trim()).forEach(l=>{const q=l.split(l.includes('\t')?'\t':',').map(s=>s.trim()),k=q[0]&&readId(q[2]||'');if(!k){c++;return}
      if(!C().people[k])C().people[k]={name:q[0],father:q[1],phone:q[3]||'',g:'',as:'lay'};ids.push(add(U.oret[U.c],k,'form').id);a++});
    const held=sorted().held.filter(x=>ids.includes(x.g.id)).length;A.shut();render();toast(t('impR',{a:mm(a),b:mm(held),c:mm(c)}))}
});
$('tw').innerHTML=TW.map(x=>`<option value="${x[1]}">${x[0]}</option><option value="${x[0]}">${x[1]}</option>`).join('');
const boot=d=>{if(d?.U)Object.assign(U,d.U);if(ONLY)U.c=ONLY;try{history.scrollRestoration='manual'}catch{}const h=history.state;show(d?.U?here():h?.yogi);hist2('replace',at,h?.y||0);render();if(h?.y)scrollTo(0,h.y)};
addEventListener('pagehide',()=>hist2('replace',at,scrollY));
window.claude?.hot?.snapshot?.(()=>{grab();return{U:JSON.parse(JSON.stringify(U))}});
if(window.claude?.hot?.ready)window.claude.hot.ready(boot);else boot(window.claude?.hot?.data);
