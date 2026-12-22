{
    const now = new Date();
    const currentHour = now.getHours();
    const currentDay = now.getDay();

    let Values = [
        "15190", //الوزارة
        "15191", //الدائرة
        "494_group", //معلومات تخص المواطن والمشروع
        "496_group", //المواد الأولية المستخدمة في الإنتاج
        "604_group", //معلومات تخص طلب الموافقة الأولية
        "495_group", //المكائن المستخدمة في الإنتاج
        "497_group", //التخصيصات المالية للمشروع
        "498_group", //تفاصيل نوع الإنتاج
        "500_group", //معلومات تبين صنف الأرض التي سيتم انشاء المشروع عليها
        "34806_group", //معلومات تسهيل
        "529_group", //التعهدات
    ];

    let IsVaildTime = currentHour >= 7 && currentHour <= 15;
    let IsVaildDay = currentDay >= 0 && currentDay <= 4;

    if(IsVaildTime && IsVaildDay){
        Values.forEach((Hiding) => document.getElementById(Hiding).style.display = "block");
        document.getElementById("98309").style.display = "none"; //ليبل التنبيه
    }else{
        Values.forEach((Hiding) => document.getElementById(Hiding).style.display = "none");
        document.getElementById("98309").style.display = "block"; //ليبل التنبيه
        document.getElementById("98309").style.cssText =
            "color: #610000; font-size: 20px; font-weight: bold; padding-top: 15px; padding-bottom: 15px; text-align: center;";
    }
}