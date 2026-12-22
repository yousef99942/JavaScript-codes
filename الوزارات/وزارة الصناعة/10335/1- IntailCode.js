{
    const now = new Date();
    const currentHour = now.getHours();
    const currentDay = now.getDay();

    let Values = [
        "34889", //الوزارة
        "34890", //الدائرة
        "52144", //ملاحظة تخص الكشف السريع
        "52145", //ليبل الاول
        "52146", //ليبل ثاني
        "10897_group", //معلومات المشروع وصاحب المشروع
        "10898_group", //تفاصيل المشروع ومالكي المشروع
        "10899_group", //التخصيصات الثابتة/ المبلغ (مليون دينار)
        "23268_group", //أرجو التفضل بالموافقة على (تعديل/ تثبيت) رأس مال المشروع لأغراض ضريبية/ تسجيل شركات/ أخرى
        "10900_group", //التخصيصات المتغيرة (رأس مال التشغيل لمدة 3 أشهر)/ المبلغ (مليون دينار)
        "10901_group", //التخصيصات المالية الكلية (رأس المال الكلي)
        "23273_group", //ملاحظة حول تفاصيل مناطق الكشف
        "22932_group", //استمارة الكشف
        "35063_group", //معلومات تسهيل
    ];

    let IsVaildTime = currentHour >= 7 && currentHour <= 15;
    let IsVaildDay = currentDay >= 0 && currentDay <= 4;

    if(IsVaildTime && IsVaildDay){
        Values.forEach((Hiding) => document.getElementById(Hiding).style.display = "block");
        document.getElementById("98311").style.display = "none"; //ليبل التنبيه
    }else{
        Values.forEach((Hiding) => document.getElementById(Hiding).style.display = "none");
        document.getElementById("98311").style.display = "block"; //ليبل التنبيه
        document.getElementById("98311").style.cssText =
            "color: #610000; font-size: 20px; font-weight: bold; padding-top: 15px; padding-bottom: 15px; text-align: center;";
    }
}