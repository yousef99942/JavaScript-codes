//Write your code here
{
First_Hide(event){
      
               if (event== true) {
          
            document.getElementById("94326").style.display = "block"; //اظهار حقل تذكر
        }else{
            document.getElementById("94326").style.display = "none"; //اخفاء حقل تذكر
        }
    },
      
      
      Second_Hide(event){
      
               if (event== true) {
          
            document.getElementById("94328").style.display = "block"; //اظهار حقل تذكر للعمرانية
               }else{
                 document.getElementById("94328").style.display = "none"; //    للعمرانية اخفاء حقل تذكر
        }
    },
      
     
      conttype_Hide(event){
      
               if (event== true) {
          
            document.getElementById("96353").style.display = "block"; //اظهار حقل تذكر
        }else{
            document.getElementById("96353").style.display = "none"; //اخفاء حقل تذكر
        }
    },
          
         Third_Hide(event){
      
               if (event=="نعم") {
         
               document.getElementById("94363").style.display = "block"; //حقل الملاحظة
             document.getElementById("94789").style.display = "block"; //القضاء
             //  document.getElementById("94115").style.display = "block"; //القضاء
                 document.getElementById("94378").style.display = "block";//الناحية
                document.getElementById("94384").style.display = "block"; //التخطيط العمراني
                document.getElementById("94386").style.display = "block"; //البيئة
                 document.getElementById("94390").style.display = "block";//الزراعة
                 document.getElementById("94395").style.display = "block"; //الطرق والجسور
                document.getElementById("94396").style.display = "block"; //الكهرباء
                 document.getElementById("94397").style.display = "block";//الاتصالات 
                 document.getElementById("94399").style.display = "block"; //النفط
                 document.getElementById("94400").style.display = "block"; //الاثار
                 document.getElementById("94401").style.display = "block";//عقارات الدولة
                 document.getElementById("94402").style.display = "block"; //المسح الجيولوجي
                 document.getElementById("94403").style.display = "block"; //الموارد المائية
                 document.getElementById("94404").style.display = "block";//سكان القرية
                  document.getElementById("94405").style.display = "block";//اخرى تذكر
               }else{
                 document.getElementById("94363").style.display = "none"; //حقل الملاحظة
               document.getElementById("94789").style.display = "none";//القضاء
                 document.getElementById("94378").style.display = "none"; //الناحية
                    document.getElementById("94384").style.display = "none"; //التخطيط العمراني
                 document.getElementById("94386").style.display = "none";//البيئة
                 document.getElementById("94390").style.display = "none"; //الزراعة
                 document.getElementById("94395").style.display = "none"; //الطرق والجسور
                document.getElementById("94396").style.display = "none";//الكهرباء
                 document.getElementById("94397").style.display = "none"; //الاتصالات
                 document.getElementById("94399").style.display = "none"; //النفط
                 document.getElementById("94400").style.display = "none";//الاثار
                 document.getElementById("94401").style.display = "none"; //عقارات الدولة
                  document.getElementById("94402").style.display = "none"; //المسح الجيولوجي
               document.getElementById("94403").style.display = "none";//الموارد المائية
                 document.getElementById("94404").style.display = "none"; //سكان القرية
                  document.getElementById("94405").style.display = "none"; //اخرى تذكر
               }
           
    },
      
        fourth_Hide(event){
      
               if (event== "لايوجد") {
            document.getElementById("94257").style.display = "none"; //اخفاء حقل ماهي الأثار البيئية المتوقعة لموقع القرية المقترح تذكر
             document.getElementById("94258").style.display = "none"; //اخفاء حقل"- ماهي المعالجات البيئية المقترحة تذكر"

                   document.getElementById("96387").style.display = "none"; //اخفاء حقل"وجود دراسة للأثر البيئي للمشروع"

                   document.getElementById("94262").style.display = "none"; //اخفاء حقل "- أبـــرز تـــوصيــاتـــه:"
        }else{
           document.getElementById("94257").style.display = "block"; //اظهار حقل ماهي الأثار البيئية المتوقعة لموقع القرية المقترح تذكر
        document.getElementById("94258").style.display = "block"; //اظهار حقل تماهي المعالجات البيئية المقترحة تذكر
           document.getElementById("96387").style.display = "block"; //اظهار حقل وجود دراسة للأثر البيئي للمشروع
           document.getElementById("94262").style.display = "block"; //اظهار حقل أبـــرز تـــوصيــاتـــه
        }
    },
         getsubkathaa(event)  {
      var x = event;
var minisubcity = [
  [  "العبور",  "الحبانية", "حديثة",  "راوة", "الرطبة",  "الرمادي", "العامرية","عنه",  "الفلوجة", "القائم", "الكرمة","هيت"],
    [  "أالهاشمية","كوثى", "الحلة","الكفل(النخيلة)", "المحاويل", "المسيب",  "القاسم"],
   [  "ابي غريب","الزوراء", "الكرخ",  "فضاء الكاظمية", "سما الكاظمية", "الكاظمية", "المحمودية",  "الطارمية",//الكرخ
                    "الاعظمية","المدائن", "الراشدية","الرصافة",  "الصدر الاولى", "الصدر الثانية",  "الزهور", //الرصافة
                ],
  [
                    "أبي الخصيب","الدير","البصرة", "الفاو","الهارثة", "المدينة", "القرنة", "الزبير", "سفوان", "شط العرب", "الامام الصادق",
                ],
   [
                    "أالخالص", "المنصورية", "بلدروز", "بعقوبة",  "المقدادية", "كفري",  "خانقين", "مندلي",
                ],
  [ "الدواية","البطحاء", "الفجر","الفهود","الغراف",  "الاصلاح", "الجبايش", "الناصرية", "النصر","الرفاعي","الشطرة", "كرمة بني سعد","قلعة سكر","سيد دخيل", "سوق الشيوخ", 
                ],
   [ "الضلوعية", "العلم",   "امرلي",   "الدجيل", "الشرقاط",  "الدور",   "طوزخورماتو",  "بيجي", "بلد",  "سامراء",   "تكريت",
                ],
   [  "اكد الدغارة",   "الديوانية",   "عفك",  "آل بدير",    "الحمزة",   "المهناوية", "الشافعية",  "الشامية",   "الشنافية", "السنية",  "السدير",   "غماس (الخورنق)", "سومر",
                ],
   [  "داقوق",   "الحويجة", "كركوك ","الدبس",
                ],
   ["عين تمر",   "الهندية",   "الحر",   "الحسينية",  "الجدول الغربي",  "كربلاء",],
   [  "الهلال",  "الخضر",   "المجد", "الوركاء",  "النجمي",  "الرميثة",  "السلمان",  "السماوة", "السوير",   ],
  [    "الكحلاء",   "الميمونة",  "المجر الكبير", "علي الغربي", "العمارة ", "كميت", "قلعة صالح",
                ],
   [ "المشخاب", "المناذرة", "النجف", "الكوفة",  ],
  [ "مخمور", "البعاج","الحضر", "شيخان",  "تلعفر", "سنجار","تلكيف", "الحمدانية", "الموصل",
                ],
  [  "الاحرار", "العزيزية", "الحي", "الكوت", "الموفقية","النعمانية", "الصويرة", "الزبيدية", "بدرة",
                                 ]
                  ];
        
var minisubcity2 = [
  [  "بروانة","مركز قضاء العبور", "البغدادي", "مركز قضاء الحبانية",  "الحقلانية", "مركز قضاء حديثة","مركز قضاء راوة",  "مركز قضاء الرطبة", "مركز قضاء الرمادي",  "الصقلاوية", "مركز قضاء العامرية", "مركز قضاء عنه", "مركز قضاء الفلوجة", "العبيدي", "الفرات",   "مركز قضاء القائم", "المحمدي", "كبيسة", "مركز قضاء الكرمة",  "النخيب", "مركز قضاء هيت","الوفاء", "الوليد"],
    [  "أبي غرق", "سوراء", "مركز قضاء الهاشمية", "الباقر", "مركز قضاء كوثى",  "مركز قضاء الحلة",  "الامام", "الاسكندرية", "مركز قضاء الكفل(النخيلة)", "المدحتية(حمزة الغربي)","مركز قضاء المحاويل",  "مركز قضاء المسيب", "الابراهيمية", "مركز قضاء القاسم", "النيل", "الشوملي", "الطليعة",
                    "جرف النصر (جرف الصخر)", "سدة الهندية"],
   [  "مركز قضاء ابي غريب", "بوابة السلام", "العبايجي", "الفحامة", "الفرات", "مركز قضاء الزوراء", "مركز قضاء الكرخ",  "مركز قضاء فضاء الكاظمية", "الحرية البغدادية", "مركز قضاء سما الكاظمية",  "مركز قضاء الكاظمية", "اللطيفية","مركز قضاء المحمودية",  "المأمون", "المنصور", "المشاهدة", "اليوسفية", "النصر والسلام",
                    "الرشيد", "مركز قضاء الطارمية", //الكرخ
                    "ابناء الرافدين","الربيع", "مركز قضاء الاعظمية",  "الزعفرانية",  "الجسر", "الكرادة الشرقية", "مركز قضاء المدائن",  "المنورة", "الوحدة","الراشدية الجديدة", "مركز قضاء الراشدية",  "مركز قضاء الرصافة", "الصديق الاكبر","مركز قضاء الصدر الاولى", "مركز قضاء الصدر الثانية", "التاجي", "مركز قضاء الزهور", "بغداد الجديدة", "ذات السلاسل", "فلسطين",//الرصافة
                ],
  [
                    "مركز قضاء ابي الخصيب", "المصطفى (الزوين)","الشافي","مركز قضاء البصرة","مركز قضاء الفاو", "مركز قضاء الهارثة", "مركز قضاء المدينة","مركز قضاء القرنة","النشوة", "السيبة", "الثغر", "الشهيد عز الدين سليم", "خور الزبير","مركز قضاء الزبير", "مركز قضاء سفوان", "مركز قضاء شط العرب", "طلحة", "أم قصر", "مركز قضاء الامام الصادق",                ],
   [
                    "أبي صيدا", "العبارة(المعبر)","مركز قضاء الخالص", "مركز قضاء المنصورية","مركز قضاء المقدادية", "الوجيهية", "السد العظيم", "السعدية", "السلام", "مركز قضاء بلدروز","بني سعد", "مركز قضاء بعقوبة","بهرز(اشنونا)", "هبهب",
                    "جبارة", "جديدة الشط","جيزاني الجول","محمد سكران","قزانية","جلولاء", "كنعان", "مركز قضاء خانقين","مركز قضاء مندلي",  "قرة تبة", "سيف سعد",
                ],
  [ "مركز قضاء الدواية","مركز قضاء البطحاء","الفضيلة","ميسلون", "مركز قضاء الفجر","مركز قضاء الفهود", "البوسعد","مركز قضاء الغراف", "الحمار (المنار)", "مركز قضاء الاصلاح", "مركز قضاء الجبايش","مركز قضاء الناصرية","مركز قضاء النصر", "مركز قضاء الرفاعي","امارجي (بني زيد)","مركز قضاء الشطرة", "الطار", "أور",
                    "مركز قضاء كرمة بني سعيد","مركز قضاء قلعة سكر", "مركز قضاء سيد دخيل","مركز قضاء سوق الشيوخ", "العكيكة",
                ],
   [ "مركز قضاء الدور",   "الانصار", "الابراهيمية", "مركز قضاء الدجيل", "النهرين",  "مركز قضاء الضلوعية", "السهل الاخضر",  "تلول الباج",  "مركز قضاء العلم", "الإسحاقي", "المعتصم",  "مركز قضاء امرلي", "مركز قضاء الشرقاط", "الصينية",  "الحاتمية",   "اشور", "مكحول", "الزوية",   "الحجاج",  "مركز قضاء بيجي", "مركز قضاء بلد", "دجلة",  "مركز قضاء سامراء",  "الثرثار", "سليمان بيك", "مركز قضاء تكريت", 
                    "مركز قضاءطوز خورماتو",  "الشيخ الجميل",  "يثرب", "العوجة",
                ],
   [  "امركز قضاء اكد الدغارة", "مركز قضاء الديوانية",  "مركز قضاء عفك",  "مركز قضاء آل بدير", "البسامية",  "مركز قضاء الحمزة","مركز قضاء المهناوية","مركز قضاء الشافعية", "مركز قضاء الشامية", "مركز قضاء الشنافية", "الصلاحية",  "مركز قضاء السنية", "مركز قضاء السدير", "مركز قضاء غماس (الخورنق)", "نفر", "مركز قضاء سومر",                 ],
   [ "مركز قضاء الدبس", "العباسي",  "مركز قضاء الحويجة",  "الملتقى(ملا عبد الله)", "التون كبري", "الرشاد", "الرياض", "الزاب",  "مركز قضاء داقوق", "مركز قضاء كركوك", "ليلان", "قرة هنجير(الربيع)", "سركران (القدس)", "شوان", "تازة خورماتو",
                    "يايجي",
                ],
   ["مركز قضاء عين تمر",  "مركز قضاء الهندية", "مركز قضاء الحر", "مركز قضاء الحسينية", "مركز قضاء الجدول الغربي", "ناحية الخيرات",  "مركز قضاء كربلاء", ],
   ["الدراجي", "البصية", "مركز قضاء الهلال",  "الهلال", "الكرامة",  "مركز قضاء الخضر", "الخضر", "مركز قضاء المجد",  "المجد",  "مركز قضاء الوركاء", "الوركاء",  "مركز قضاء النجمي", "النجمي", "مركز قضاء الرميثة",  "الرميثة",  "مركز قضاء السلمان", "السلمان",  "مركز قضاء السماوة", "السماوة",  "مركز قضاء السوير", "السوير",],
  [  "العدل",  "مركز قضاء العمارة", "العمارة", "البتراء (البتيرة)",   "مركز قضاء علي الغربي", "علي الغربي", "علي الشرقي", "مركز قضاء الكحلاء",  "الكحلاء", "الخير",  "مركز قضاء الميمونة", "الميمونة",  "مركز قضاء المجر الكبير", "المجر الكبير", "المشرح", "العزير", "سيد أحمد الرفاعي", "السلام", "بني هاشم",
                    "كميت",  "مركز قضاء كميت",  "مركز قضاء قلعة صالح", "قلعة صالح",
                ],
   ["العباسية", "الحيدرية", "الحيرة", "الحرية",  "مركز قضاء الكوفة", "مركز قضاء المناذرة", "مركز قضاء المشخاب", "القادسية",   "النور (بانيقيا)",  "الرضوية", "مركز قضاء النجف", "الشبكة",],
  [ "العياضية", "مركز قضاء البعاج", "مركز قضاء الحضر","الكوير", "مركز قضاء الموصل","المحلبية", "القحطانية", "القيروان", "القيارة", "القوش", "الشمال", "مركز قضاء الشيخان","الشورة",  "التل", "تل عبطة",
                    "مركز قضاء الحمدانية","برطلة", "بعشيقة", "فايدة", "حمام العليل",  "مركز قضاء مخمور","ديبكة","ملاقرة", "نمرود", "قراج", "ربيعة","مركز قضاء سنجار", "مركز قضاء تلعفر", "مركز قضاء تلكيف","وانة",
                    "زيلكان", "زمار", "الفاروق",
                ],
  [ "الخلفاء (دبوني)", "الذهب (زرباطية)", "مركز قضاء الاحرار","مركز قضاء العزيزية", "سيد الشهداء","البشائر", "مركز قضاء الحي","مركز قضاء الكوت", "مركز قضاء الموفقية","مركز قضاء النعمانية", "الشحمية", "مركز قضاء الصويرة", "مركز قضاء الزبيدية","مركز قضاء بدرة","جصان", "شيخ سعد", "الحفرية (تاج الدين)", "واسط القديمة","ناحية واسط",
                ]
                  ];
          var element2= document.getElementById("97967");   
              var element = document.getElementById("94115");
if (x == "الانبار") {
 
    if (element) {        element.style.display = "block";   
    this.group_of_form[1].fields[1].properties[0].values = minisubcity[0]; }
  
 if (element2) {        element2.style.display = "block";   
 this.group_of_form[1].fields[2].properties[0].values = minisubcity2[0]; }
}
           
        else
          if (x == "بابل") {
       if (element) {        element.style.display = "block";
       this.group_of_form[1].fields[1].properties[0].values = minisubcity[1]; }
       
    if (element2) {        element2.style.display = "block";
     this.group_of_form[1].fields[2].properties[0].values = minisubcity2[1];   }
}
      
           else
          if (x == "بغداد") {
      if (element) {        //element.style.display = "block";
    this.group_of_form[1].fields[1].properties[0].values = minisubcity[2];}
                      // var element2 = document.getElementById("96448");
             // var element2 = document.getElementById("97740");
       if (element2) {       // element2.style.display = "block";  
      this.group_of_form[1].fields[2].properties[0].values = minisubcity2[2];  }
}
           else
          if (x == "البصرة") {
 //   var element = document.getElementById("94115");
    if (element) {
        element.style.display = "block";
    }
    this.group_of_form[1].fields[1].properties[0].values = minisubcity[3];
            
       if (element2) {        element2.style.display = "block";  
   this.group_of_form[1].fields[2].properties[0].values = minisubcity2[3];  }
}
         else
          if (x == "ديالى") {
    if (element) {  element.style.display = "block";
    this.group_of_form[1].fields[1].properties[0].values = minisubcity[4];  }
            
       if (element2) {     element2.style.display = "block";   
    this.group_of_form[1].fields[2].properties[0].values = minisubcity2[4]; }
}
          else
          if (x == "ذي قار") {
  //  var element = document.getElementById("94115");
    if (element) {  element.style.display = "block";
    this.group_of_form[1].fields[1].properties[0].values = minisubcity[5];}
   
    if (element2) {        element2.style.display = "block";
   this.group_of_form[1].fields[2].properties[0].values = minisubcity2[5];}
}
     
       else
          if (x == "صلاح الدين") {
   // var element = document.getElementById("94115");
    if (element) {
        element.style.display = "block";
    }
    this.group_of_form[1].fields[1].properties[0].values = minisubcity[6];
      
    if (element2) {        element2.style.display = "block";   
   this.group_of_form[1].fields[2].properties[0].values = minisubcity2[6]; }
}
      else
          if (x == "القادسية") {
    //var element = document.getElementById("94115");
    if (element) {
        element.style.display = "block";
    }
    this.group_of_form[1].fields[1].properties[0].values = minisubcity[7];
            
       if (element2) {    element2.style.display = "block";   
   this.group_of_form[1].fields[2].properties[0].values = minisubcity2[7];}
}
      else
          if (x == "كركوك") {
    //var element = document.getElementById("94115");
    if (element) {
        element.style.display = "block";
    }
    this.group_of_form[1].fields[1].properties[0].values = minisubcity[8];
   
    if (element2) {        element2.style.display = "block";  
    this.group_of_form[1].fields[2].properties[0].values = minisubcity2[8];  }
}
          else
          if (x == "كربلاء المقدسة") {
   // var element = document.getElementById("94115");
    if (element) {
        element.style.display = "block";
    }
    this.group_of_form[1].fields[1].properties[0].values = minisubcity[9];
     
    if (element2) {        element2.style.display = "block";   
    this.group_of_form[1].fields[2].properties[0].values = minisubcity2[9]; }
}
        else
          if (x == "المثنى") {
   // var element = document.getElementById("94115");
    if (element) {
        element.style.display = "block";
    }
    this.group_of_form[1].fields[1].properties[0].values = minisubcity[10];
    
    if (element2) {        element2.style.display = "block";  
    this.group_of_form[1].fields[2].properties[0].values = minisubcity2[10];  }
}
    else
          if (x == "ميسان") {
   // var element = document.getElementById("94115");
    if (element) {
        element.style.display = "block";
    }
    this.group_of_form[1].fields[1].properties[0].values = minisubcity[11];
     
   if (element2) {        element2.style.display = "block";  
   this.group_of_form[1].fields[2].properties[0].values = minisubcity2[11];  }
}   
   
      else
          if (x == "النجف الاشرف") {
    //var element = document.getElementById("94115");
    if (element) { element.style.display = "block";
      this.group_of_form[1].fields[1].properties[0].values = minisubcity[12];  }
   
    if (element2) {        element2.style.display = "block";   
   this.group_of_form[1].fields[2].properties[0].values = minisubcity2[12];}
}  
          else
          if (x == "نينوى") {
//    var element = document.getElementById("94115");
    if (element) { element.style.display = "block";
      this.group_of_form[1].fields[1].properties[0].values = minisubcity[13];  }
       
   if (element2) {        element2.style.display = "block";    }
   this.group_of_form[1].fields[2].properties[0].values = minisubcity2[13];}
}  
         else
          if (x == "واسط") {
   // var element = document.getElementById("94115");
    if (element) {
        element.style.display = "block";
    }
    this.group_of_form[1].fields[1].properties[0].values = minisubcity[14];
    
    if (element2) { element2.style.display = "block";
      this.group_of_form[1].fields[2].properties[0].values = minisubcity2[14]; }
          }

 
      },
          type_hide(event){
      
               if (event=="وزارة المالية") {
          
                   document.getElementById("97987").style.display = "none";
             
                    }
        else{
            document.getElementById("97987").style.display = "block";
                
                      }
           
    },
    

       
}