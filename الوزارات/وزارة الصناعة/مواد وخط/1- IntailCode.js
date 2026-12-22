{
     /////////////////////////////////////////////////////////////////////////////Arabic
    function Arabic_Only(Fields_ID) {
        for (var i = 0; i < Fields_ID.length; i++) {
        const input = document.getElementById(Fields_ID[i]);
        input.addEventListener("keydown", (e) => {
            const ctrl = e.ctrlKey || e.metaKey;
            if (ctrl || e.key.length > 1) return; // السماح بالاختصارات والأسهم

            // الأحرف العربية + الهمزة + المسافة
            if (!/^[\u0600-\u06FF\s]$/.test(e.key)) {
            e.preventDefault(); // منع أي شيء غير عربي
            }
        });
        }
    }
    var Fields_ID = [
        "87934", //الحقل الاولى ID
        "13083", //الحقل الاسم الاول ID
        "89312", //الحقل الاسم الثاني ID
        "89313", //الحقل الاسم الثالث ID
        "89314", //الحقل الاسم الرابع ID

    ];
    Arabic_Only(Fields_ID);
    //////////////////////////////////////////////////////////////////////////////EnglishNumbers
    function English_Numbers_Only(Fields_ID) {
    for (var i = 0; i < Fields_ID.length; i++) {
        const input = document.getElementById(Fields_ID[i]);
        if (!input) continue;

        input.addEventListener("keydown", (e) => {
        const ctrl = e.ctrlKey || e.metaKey;
        if (ctrl || e.key.length > 1) return;

        // الإنجليزية + الأرقام + المسافة (بدون رموز أو لغات أخرى)
        const regex = /^[a-zA-Z0-9\s]$/;
        if (!regex.test(e.key)) {
            e.preventDefault();
        }
        });

        // حماية من اللصق والسحب
        input.addEventListener("input", () => {
        input.value = input.value.replace(/[^a-zA-Z0-9\s]/g, "");
        });
    }
    }

    //* ID يتم إضافة الـ الخاص بالحقول داخل المصفوفة
    var Fields_ID = [
    "93785", //* ID الحقل الأول
    ];

    //! استدعاء الدالة لتطبيق القيد على الحقول المحددة
    English_Numbers_Only(Fields_ID);
    ////////////////////////////////////////////////////////////////////////////// NumbersOnly
        function Numbers_Only(Fields_ID) {
        for (var i = 0; i < Fields_ID.length; i++) {
        const input = document.getElementById(Fields_ID[i]);

        input.addEventListener("keydown", (e) => {
            const ctrl = e.ctrlKey || e.metaKey;
            if (ctrl || e.key.length > 1) return; // السماح بالاختصارات والأسهم

            // أرقام فقط
            const allowedRegex = /^[0-9]$/;

            if (!allowedRegex.test(e.key)) {
            e.preventDefault();
            }
        });
        }
    }

    //الخاص بالحقول داخل المصفوفة IDيتم اضافة الـ
    //التي يتم اضافتها داخل المصفوفة يعتمد على عدد الحقول المطلوب اخفائها IDعدد الـ
    var Fields_ID = [
        "13084", //الحقل الاولى ID
        "87943", //الحقل الاولى ID

    ];

    //لا يحتاج تغيير في ما يخص استدعاء الدالة التي سوف تقوم بغلق الحقل على الاحرف المطلوبة
    Numbers_Only(Fields_ID);


    ////////////////////////////////////////////////////////////////////////////Date
    document.getElementById("13080").addEventListener("keydown", function (event) {event.preventDefault();});
    document.getElementsByName("estMatInfoLicDate")[0].setAttribute("min", "2010-01-01");
    document.getElementsByName("estMatInfoLicDate")[0].setAttribute("max", "2030-12-31");
    
    ////////////////////////////////////////////////////////////////////////////Datee
    
    document.getElementById("13090").addEventListener("keydown", function (event) {event.preventDefault();});
    document.getElementsByName("estMatInfoLastDate")[0].setAttribute("min", "2010-01-01");
    document.getElementsByName("estMatInfoLastDate")[0].setAttribute("max", "2030-12-31");

  //--------------------------------------------------------------------------------------------------------------
    const now = new Date();
    const currentHour = now.getHours();
    const currentDay = now.getDay();

    let Values = [
        "87892", //الوزارة
        "87893", //الدائرة
        "87895", //ملاحظة تخص الكشف السريع
        "87897", //ليبل الاول
        "87899", //ليبل ثاني
        "10861_group", //معلومات المشروع وصاحب المشروع
        "10863_group", //تعهد بعدم بيع المواد المستوردة
        "10862_group", //مضمون الطلب يتضمن قائمة بالمواد المطلوب استيرادها
        "35155_group", //ملاحظة حول تفاصيل مناطق الكشف
        "35156_group", //استمارة الكشف
    ];

    let IsVaildTime = currentHour >= 7 && currentHour <= 15;
    let IsVaildDay = currentDay >= 0 && currentDay <= 4;

    if(IsVaildTime && IsVaildDay){
        Values.forEach((Hiding) => document.getElementById(Hiding).style.display = "block");
        document.getElementById("98337").style.display = "none"; //ليبل التنبيه
    }else{
        Values.forEach((Hiding) => document.getElementById(Hiding).style.display = "none");
        document.getElementById("98337").style.display = "block"; //ليبل التنبيه
        document.getElementById("98337").style.cssText =
            "color: #610000; font-size: 20px; font-weight: bold; padding-top: 15px; padding-bottom: 15px; text-align: center;";
    }
}