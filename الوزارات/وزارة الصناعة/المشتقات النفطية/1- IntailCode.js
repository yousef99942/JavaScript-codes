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
        "87950", //الحقل الاولى ID
        "13173", //الحقل الاسم الاول ID
        "89304", //الحقل الاسم الثاني ID
        "89305", //الحقل الاسم الثالث ID
        "89306", //الحقل الاسم الرابع ID

    ];
    Arabic_Only(Fields_ID);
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
        "89272", //الحقل الاولى ID
        "87979", //الحقل الاولى ID

    ];

    //لا يحتاج تغيير في ما يخص استدعاء الدالة التي سوف تقوم بغلق الحقل على الاحرف المطلوبة
    Numbers_Only(Fields_ID);


    ////////////////////////////////////////////////////////////////////////////Date
    document.getElementById("13170").addEventListener("keydown", function (event) {event.preventDefault();});
    document.getElementsByName("estMatFuelInfoLicDate")[0].setAttribute("min", "2010-01-01");
    document.getElementsByName("estMatFuelInfoLicDate")[0].setAttribute("max", "2030-12-31");
    
    ////////////////////////////////////////////////////////////////////////////Datee
    
    document.getElementById("13180").addEventListener("keydown", function (event) {event.preventDefault();});
    document.getElementsByName("estMatFuelInfoLastDate")[0].setAttribute("min", "2010-01-01");
    document.getElementsByName("estMatFuelInfoLastDate")[0].setAttribute("max", "2030-12-31");
    
    //---------------------------------------------------------------------------------------------------------------------
    const now = new Date();
    const currentHour = now.getHours();
    const currentDay = now.getDay();

    let Values = [
        "87249", //الوزارة
        "87250", //الدائرة
        "87774", //ملاحظة تخص الكشف السريع
        "87775", //ليبل الاول
        "87776", //ليبل ثاني
        "10879_group", //معلومات المشروع وصاحب المشروع
        "10880_group", //مضمون الطلب يتضمن قائمة بالزيوت والشحوم والوقود المطلوبة
        "10881_group", //تعهد بعدم بيع المواد المستلمة
        "35167_group", //ملاحظة حول تفاصيل مناطق الكشف
        "35168_group", //استمارة الكشف
    ];

    let IsVaildTime = currentHour >= 7 && currentHour <= 15;
    let IsVaildDay = currentDay >= 0 && currentDay <= 4;

    if(IsVaildTime && IsVaildDay){
        Values.forEach((Hiding) => document.getElementById(Hiding).style.display = "block");
        document.getElementById("98336").style.display = "none"; //ليبل التنبيه
    }else{
        Values.forEach((Hiding) => document.getElementById(Hiding).style.display = "none");
        document.getElementById("98336").style.display = "block"; //ليبل التنبيه
        document.getElementById("98336").style.cssText =
            "color: #610000; font-size: 20px; font-weight: bold; padding-top: 15px; padding-bottom: 15px; text-align: center;";
    }
}