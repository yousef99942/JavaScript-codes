{
    const now = new Date();
    const currentHour = now.getHours();
    const currentDay = now.getDay();

    let Values = [
        "34929", //الوزارة
        "34930", //الدائرة
        "52071", //ملاحظة تخص الكشف السريع
        "52072", //ليبل الاول
        "52073", //ليبل ثاني
        "10893_group", //معلومات المشروع/يتم التقديم على خدمة الكشف فقط في حالة طلب من الموظف  المعالج لغرض متابعة المشروع
        "23274_group", //ملاحظة حول تفاصيل مناطق الكشف
        "10894_group", //إحداثيات موقع المشروع الصناعي
    ];

    let IsVaildTime = currentHour >= 7 && currentHour <= 15;
    let IsVaildDay = currentDay >= 0 && currentDay <= 4;

    if(IsVaildTime && IsVaildDay){
        Values.forEach((Hiding) => document.getElementById(Hiding).style.display = "block");
        document.getElementById("98315").style.display = "none"; //ليبل التنبيه
    }else{
        Values.forEach((Hiding) => document.getElementById(Hiding).style.display = "none");
        document.getElementById("98315").style.display = "block"; //ليبل التنبيه
        document.getElementById("98315").style.cssText =
            "color: #610000; font-size: 20px; font-weight: bold; padding-top: 15px; padding-bottom: 15px; text-align: center;";
    }
}