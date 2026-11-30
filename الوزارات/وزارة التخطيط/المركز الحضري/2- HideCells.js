//Write your code here
{

    getsubkathaa(event)  {
        let Values = [
            {
                Selected_Value: "الانبار",
                Showed_Value: [ 
                    "بروانة", "مركز قضاء العبور", "العبور", "البغدادي", "مركز قضاء الحبانية", "الحبانية", "الحقلانية", "مركز قضاء حديثة", "حديثة","مركز قضاء راوة", "راوة", "مركز قضاء الرطبة", "الرطبة",
                    "مركز قضاء الرمادي", "الرمادي", "الصقلاوية", "مركز قضاء العامرية", "العامرية", "مركز قضاء عنه", "عنه", "مركز قضاء الفلوجة", "العبيدي", "الفرات", "الفلوجة", "القائم", "مركز قضاء القائم",
                    "المحمدي", "كبيسة", "مركز قضاء الكرمة", "الكرمة", "النخيب", "مركز قضاء هيت", "هيت", "الوفاء", "الوليد"
                ],
            },
            {
                Selected_Value: "بابل",
                Showed_Value: [ 
                    "أبي غرق", "سوراء", "مركز قضاء الهاشمية", "الهاشمية","الباقر", "مركز قضاء كوثى", "كوثى",  "مركز قضاء الحلة", "الحلة", "الامام", "الاسكندرية", "مركز قضاء الكفل(النخيلة)", "سدة الهندية",
                    "الكفل(النخيلة)", "المدحتية(حمزة الغربي)","مركز قضاء المحاويل",  "المحاويل", "مركز قضاء المسيب", "المسيب", "الابراهيمية", "مركز قضاء القاسم", "القاسم", "النيل", "الشوملي", "الطليعة",
                    "جرف النصر (جرف الصخر)",
                ],
            },
            {
                Selected_Value: "بغداد",
                Showed_Value: [
                    "ابي غريب","مركز قضاء ابي غريب", "بوابة السلام", "العبايجي", "الفحامة", "الفرات", "مركز قضاء الزوراء", "الزوراء","مركز قضاء الكرخ",  "الكرخ", "مركز قضاء فضاء الكاظمية", "فضاء الكاظمية",
                    "الحرية البغدادية", "مركز قضاء سما الكاظمية", "سما الكاظمية", "مركز قضاء الكاظمية", "الكاظمية", "اللطيفية","مركز قضاء المحمودية",  "المحمودية", "المأمون", "المنصور", "المشاهدة",
                    "اليوسفية", "النصر والسلام", "الرشيد", "مركز قضاء الطارمية", "الطارمية",//الكرخ
                    "ابناء الرافدين","الربيع", "مركز قضاء الاعظمية",  "الاعظمية","الزعفرانية",  "الجسر", "الكرادة الشرقية", "مركز قضاء المدائن", "المدائن", "المنورة", "الوحدة","الراشدية الجديدة",
                    "مركز قضاء الراشدية",  "الراشدية", "مركز قضاء الرصافة", "الرصافة", "الصديق الاكبر", "الصدر الاولى", "الصدر الثانية", "مركز قضاء الصدر الاولى", "مركز قضاء الصدر الثانية", "التاجي",
                    "مركز قضاء الزهور", "الزهور", "بغداد الجديدة", "ذات السلاسل", "فلسطين",//الرصافة
                ],
            },
            {
                Selected_Value: "البصرة",
                Showed_Value: [
                    "أبي الخصيب", "مركز قضاء ابي الخصيب", "المصطفى (الزوين)", "الشافي","الدير", "مركز قضاء البصرة", "البصرة", "مركز قضاء الفاو", "الفاو", "مركز قضاء الهارثة", "الهارثة", "الامام الصادق",
                    "مركز قضاء المدينة", "المدينة", "مركز قضاء القرنة", "القرنة", "النشوة", "السيبة", "الثغر", "الشهيد عز الدين سليم", "خور الزبير", "مركز قضاء الزبير","الزبير", "مركز قضاء سفوان",
                    "سفوان", "مركز قضاء شط العرب","شط العرب", "طلحة", "أم قصر", "مركز قضاء الامام الصادق",
                ],
            },
            {
                Selected_Value: "ديالى",
                Showed_Value: [
                    "أبي صيدا", "العبارة(المعبر)","مركز قضاء الخالص", "الخالص", "مركز قضاء المنصورية","المنصورية", "مركز قضاء المقدادية", "المقدادية", "الوجيهية", "السد العظيم", "السعدية", "السلام",
                    "مركز قضاء بلدروز", "بلدروز", "بني سعد", "مركز قضاء بعقوبة", "بعقوبة", "بهرز(اشنونا)", "هبهب", "جبارة", "جديدة الشط", "جيزاني الجول", "محمد سكران", "قزانية", "جلولاء", "كفري", "كنعان",
                    "مركز قضاء خانقين", "خانقين", "مركز قضاء مندلي", "مندلي", "قرة تبة", "سيف سعد",
                ],
            },
            {
                Selected_Value: "ذي قار",
                Showed_Value: [
                    "الدواية", "مركز قضاء الدواية", "مركز قضاء البطحاء", "البطحاء", "الفضيلة", "ميسلون", "مركز قضاء الفجر", "الفجر", "مركز قضاء الفهود", "الفهود", "البوسعد", "مركز قضاء الغراف", "الغراف",
                    "الحمار (المنار)", "مركز قضاء الاصلاح", "الاصلاح", "مركز قضاء الجبايش", "الجبايش", "مركز قضاء الناصرية", "الناصرية", "مركز قضاء النصر", "النصر", "مركز قضاء الرفاعي", "الرفاعي",
                    "امارجي (بني زيد)", "مركز قضاء الشطرة", "الشطرة", "الطار", "أور", "كرمة بني سعد", "مركز قضاء كرمة بني سعيد", "مركز قضاء قلعة سكر", "قلعة سكر", "مركز قضاء سيد دخيل", "سيد دخيل",
                    "مركز قضاء سوق الشيوخ", "سوق الشيوخ", "العكيكة",
                ],
            },
            {
                Selected_Value: "صلاح الدين",
                Showed_Value: [
                    "الدور", "مركز قضاء الدور", "الانصار", "الابراهيمية", "مركز قضاء الدجيل", "الدجيل", "النهرين", "مركز قضاء الضلوعية", "الضلوعية", "السهل الاخضر", "تلول الباج", "مركز قضاء العلم",
                    "العلم", "الإسحاقي", "المعتصم", "مركز قضاء امرلي", "امرلي", "مركز قضاء الشرقاط", "الشرقاط", "الصينية", "الحاتمية", "اشور", "مكحول", "الزوية", "الحجاج", "مركز قضاء بيجي", "بيجي",
                    "مركز قضاء بلد", "بلد", "دجلة", "مركز قضاء سامراء", "سامراء", "الثرثار", "سليمان بيك", "مركز قضاء تكريت", "تكريت", "طوز خورماتو", "مركز قضاءطوز خورماتو", "الشيخ الجميل", "يثرب",
                    "العوجة",
                ],
            },
            {
                Selected_Value: "القادسية",
                Showed_Value: [ 
                    "اكد الدغارة",  "مركز قضاء اكد الدغارة", "مركز قضاء الديوانية",  "الديوانية",  "مركز قضاء عفك", "عفك",  "مركز قضاء آل بدير", "آل بدير",  "البسامية",  "مركز قضاء الحمزة", "الحمزة",
                    "مركز قضاء المهناوية", "المهناوية", "مركز قضاء الشافعية", "الشافعية", "مركز قضاء الشامية",  "الشامية",  "مركز قضاء الشنافية", "الشنافية", "الصلاحية",  "مركز قضاء السنية", "السنية",
                    "مركز قضاء السدير", "السدير", "مركز قضاء غماس (الخورنق)",  "غماس (الخورنق)", "نفر", "مركز قضاء سومر", "سومر",
                ],
            },
            {
                Selected_Value: "كركوك",
                Showed_Value: [
                    "دبس",  "مركز قضاء الدبس", "العباسي",  "مركز قضاء الحويجة", "الحويجة", "الملتقى(ملا عبد الله)", "التون كبري", "الرشاد", "الرياض", "الزاب",  "مركز قضاء داقوق", "داقوق",
                    "مركز قضاء كركوك", "كركوك", "ليلان", "قرة هنجير(الربيع)", "سركران (القدس)", "شوان", "تازة خورماتو",
                    "يايجي",
                ],
            },
            {
                Selected_Value: "كربلاء المقدسة",
                Showed_Value: [
                "عين تمر",  "مركز قضاء عين تمر",  "مركز قضاء الهندية", "الهندية",  "مركز قضاء الحر", "الحر",  "مركز قضاء الحسينية", "الحسينية",  "مركز قضاء الجدول الغربي", "الجدول الغربي",
                "ناحية الخيرات",  "مركز قضاء كربلاء", "كربلاء",
            ],
            },
            {
                Selected_Value: "المثنى",
                Showed_Value: [
                    "الدراجي", "البصية", "مركز قضاء الهلال",  "الهلال", "الكرامة",  "مركز قضاء الخضر", "الخضر", "مركز قضاء المجد",  "المجد",  "مركز قضاء الوركاء", "الوركاء",  "مركز قضاء النجمي",
                    "النجمي", "مركز قضاء الرميثة",  "الرميثة",  "مركز قضاء السلمان", "السلمان",  "مركز قضاء السماوة", "السماوة",  "مركز قضاء السوير", "السوير",
                ],
            },
            {
                Selected_Value: "ميسان",
                Showed_Value: [
                    "العدل",  "مركز قضاء العمارة", "العمارة", "البتراء (البتيرة)",   "مركز قضاء علي الغربي", "علي الغربي", "علي الشرقي", "مركز قضاء الكحلاء",  "الكحلاء", "الخير",
                    "مركز قضاء الميمونة", "الميمونة",  "مركز قضاء المجر الكبير", "المجر الكبير", "المشرح", "العزير", "سيد أحمد الرفاعي", "السلام", "بني هاشم",
                    "كميت",  "مركز قضاء كميت",  "مركز قضاء قلعة صالح", "قلعة صالح",
                ],
            },
            {
                Selected_Value: "النجف الاشرف",
                Showed_Value: [
                    "العباسية", "الحيدرية", "الحيرة", "الحرية",  "مركز قضاء الكوفة", "الكوفة", "مركز قضاء المناذرة",  "المناذرة",  "مركز قضاء المشخاب", "المشخاب", "القادسية",
                    "النور (بانيقيا)",  "الرضوية", "مركز قضاء النجف", "النجف", "الشبكة",
                ],
            },
            {
                Selected_Value: "نينوى",
                Showed_Value: [
                    "العياضية", "مركز قضاء البعاج","البعاج", "مركز قضاء الحضر","الحضر", "الكوير", "مركز قضاء الموصل","الموصل", "المحلبية", "القحطانية", "القيروان", "القيارة", "القوش", "الشمال", "مركز قضاء الشيخان","شيخان", "الشورة",  "التل", "تل عبطة",
                    "الحمدانية (بغديدا)", "مركز قضاء الحمدانية","برطلة", "بعشيقة", "فايدة", "حمام العليل",  "مركز قضاء مخمور","مخمور", "ديبكة","ملاقرة", "نمرود", "قراج", "ربيعة","مركز قضاء سنجار", "سنجار", "مركز قضاء تلعفر","تلعفر", "مركز قضاء تلكيف","تلكيف", "وانة",
                    "زيلكان", "زمار", "الفاروق",
                ],
            },
            {
                Selected_Value: "واسط",
                Showed_Value: [
                    "الخلفاء (دبوني)", "الذهب (زرباطية)", "مركز قضاء الاحرار","الاحرار","مركز قضاء العزيزية", "العزيزية", "سيد الشهداء","البشائر", "مركز قضاء الحي","الحي","مركز قضاء الكوت", "الكوت",
                    "مركز قضاء الموفقية","الموفقية","مركز قضاء النعمانية", "النعمانية", "الشحمية", "مركز قضاء الصويرة","الصويرة", "مركز قضاء الزبيدية","الزبيدية", "مركز قضاء بدرة","بدرة",
                    "جصان", "شيخ سعد", "الحفرية (تاج الدين)", "واسط القديمة","ناحية واسط",
                ],
            },
        ];
        

if (x == ) {
    var element = document.getElementById("95897");
    if (element) {
        element.style.display = "block";
    }
    this.group_of_form[1].fields[1].properties[0].values = minisubcity[0];
}
        else
          if (x == ) {
    var element = document.getElementById("95897");
    if (element) {
        element.style.display = "block";
    }
    this.group_of_form[1].fields[1].properties[0].values = minisubcity[1];
}
      
           else
          if (x == ) {
    var element = document.getElementById("95897");
    if (element) {
        element.style.display = "block";
    }
    this.group_of_form[1].fields[1].properties[0].values = minisubcity[2];
}
           else
          if (x == ) {
    var element = document.getElementById("95897");
    if (element) {
        element.style.display = "block";
    }
    this.group_of_form[1].fields[1].properties[0].values = minisubcity[3];
}
         else
          if (x == ) {
    var element = document.getElementById("95897");
    if (element) {
        element.style.display = "block";
    }
    this.group_of_form[1].fields[1].properties[0].values = minisubcity[4];
}
          else
          if (x == ) {
    var element = document.getElementById("95897");
    if (element) {
        element.style.display = "block";
    }
    this.group_of_form[1].fields[1].properties[0].values = minisubcity[5];
}
     
       else
          if (x == ) {
    var element = document.getElementById("95897");
    if (element) {
        element.style.display = "block";
    }
    this.group_of_form[1].fields[1].properties[0].values = minisubcity[6];
}
      else
          if (x == ) {
    var element = document.getElementById("95897");
    if (element) {
        element.style.display = "block";
    }
    this.group_of_form[1].fields[1].properties[0].values = minisubcity[7];
}
      else
          if (x == ) {
    var element = document.getElementById("95897");
    if (element) {
        element.style.display = "block";
    }
    this.group_of_form[1].fields[1].properties[0].values = minisubcity[8];
}
          else
          if (x == ) {
    var element = document.getElementById("95897");
    if (element) {
        element.style.display = "block";
    }
    this.group_of_form[1].fields[1].properties[0].values = minisubcity[9];
}
        else
          if (x == ) {
    var element = document.getElementById("95897");
    if (element) {
        element.style.display = "block";
    }
    this.group_of_form[1].fields[1].properties[0].values = minisubcity[10];
}
    else
          if (x == ) {
    var element = document.getElementById("95897");
    if (element) {
        element.style.display = "block";
    }
    this.group_of_form[1].fields[1].properties[0].values = minisubcity[11];
}   
   
      else
          if (x == ) {
    var element = document.getElementById("95897");
    if (element) {
        element.style.display = "block";
    }
    this.group_of_form[1].fields[1].properties[0].values = minisubcity[12];
}  
          else
          if (x == ) {
    var element = document.getElementById("95897");
    if (element) {
        element.style.display = "block";
    }
    this.group_of_form[1].fields[1].properties[0].values = minisubcity[13];
}  
         else
          if (x == ) {
    var element = document.getElementById("95897");
    if (element) {
        element.style.display = "block";
    }
    this.group_of_form[1].fields[1].properties[0].values = minisubcity[14];
}  
      },
        
         coordination_Hide(event){
      
               if (event=="نعم") {
          
               document.getElementById("95593").style.display = "block"; //حقل الملاحظة
                document.getElementById("95771").style.display = "block"; //القضاء
                 document.getElementById("95768").style.display = "block";//الناحية
                document.getElementById("95775").style.display = "block"; //التخطيط العمراني
                document.getElementById("95777").style.display = "block"; //البيئة
                 document.getElementById("95778").style.display = "block";//الزراعة
                 document.getElementById("95779").style.display = "block"; //الطرق والجسور
                document.getElementById("95784").style.display = "block"; //الكهرباء
                 document.getElementById("95786").style.display = "block";//الاتصالات 
                 document.getElementById("95787").style.display = "block"; //النفط
                 document.getElementById("95788").style.display = "block"; //الاثار
                 document.getElementById("95790").style.display = "block";//عقارات الدولة
                 document.getElementById("95791").style.display = "block"; //المسح الجيولوجي
                 document.getElementById("95793").style.display = "block"; //الموارد المائية
                 document.getElementById("95795").style.display = "block";//سكان القرية
                  //document.getElementById("94405").style.display = "block";//اخرى تذكر
               }else{
                 document.getElementById("95593").style.display = "none"; //حقل الملاحظة
               document.getElementById("95771").style.display = "none";//القضاء
                 document.getElementById("95768").style.display = "none"; //الناحية
                    document.getElementById("95775").style.display = "none"; //التخطيط العمراني
                 document.getElementById("95777").style.display = "none";//البيئة
                 document.getElementById("95778").style.display = "none"; //الزراعة
                 document.getElementById("95779").style.display = "none"; //الطرق والجسور
                document.getElementById("95784").style.display = "none";//الكهرباء
                 document.getElementById("95786").style.display = "none"; //الاتصالات
                 document.getElementById("95787").style.display = "none"; //النفط
                 document.getElementById("95788").style.display = "none";//الاثار
                 document.getElementById("95790").style.display = "none"; //عقارات الدولة
                  document.getElementById("95791").style.display = "none"; //المسح الجيولوجي
               document.getElementById("95793").style.display = "none";//الموارد المائية
                 document.getElementById("95795").style.display = "none"; //سكان القرية
              //    document.getElementById("94405").style.display = "none"; //اخرى تذكر
               }
           
    },
      
      suggeectlocalion_Hide(event){
      
               if (event=="ضمن القرى المرشحة للتطوير") {
          
               document.getElementById("96937").style.display = "block"; //مقومات التطوير
                document.getElementById("97011").style.display = "block"; //مقومات اخرى
                 document.getElementById("96938").style.display = "block";//اخرى تذكر
                    }
        else{
                 document.getElementById("96937").style.display = "none"; //مقومات التطوير
                document.getElementById("97011").style.display = "none"; //مقومات اخرى
                 document.getElementById("96938").style.display = "none";//اخرى تذكر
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
      
      othertype_Hide(event){
      
               if (event==true) {
          
            
                  document.getElementById("96927").style.display = "block";//اخرى تذكر
               }else{
                 
               document.getElementById("96927").style.display = "none"; //اخرى تذكر
               }
           
    },
      
        othertabea_Hide(event){
      
               if (event==true) {
          
            
                  document.getElementById("96990").style.display = "block";//اخرى تذكر
               }else{
                 
               document.getElementById("96990").style.display = "none"; //اخرى تذكر
               }
           
    },
      
        otheractivity_Hide(event){
      
               if (event==true) {
                    
                  document.getElementById("96952").style.display = "block";//اخرى نشاط
               }else{
                 
               document.getElementById("96952").style.display = "none"; //اخرى نشاط
               }
           
    },
      
     othersuggeectlocalion_Hide(event){
      
               if (event==true) {
          
            
                  document.getElementById("96938").style.display = "block";//اخرى تذكر
               }else{
                 
               document.getElementById("96938").style.display = "none"; //اخرى تذكر
               }
           
    },
      
       otherr_Hide(event){
      
               if (event==true) {
          
            
                  document.getElementById("97025").style.display = "block";//محددات اخرى
               }else{
                 
               document.getElementById("97025").style.display = "none"; //محددات اخرى
               }
           
    },
      
    
      
      
      
      Add_donam(event) {
    const value = this.group_of_form[1].fields[6].properties[0].values;
    this.inputFormField.areatot = value + " دونم";
}

       

}