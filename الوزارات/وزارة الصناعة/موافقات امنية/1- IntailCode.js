{
    document.getElementById("610_group").style.display = "none";
    document.getElementById("664_group").style.display = "none";
    document.getElementById("665_group").style.display = "none";

    const now = new Date();
    const currentHour = now.getHours();
    const currentDay = now.getDay();

    let Values = [
        "15186", //الوزارة
        "15187", //الدائرة
        "661_group", //معلومات تخص المواطن والمشروع
        "610_group", //معلومات أمنية تخص المشاريع والمواد الأولية التي تتطلب موافقات أمنية
        "664_group", //البيانات الخاصة بالدوائر الحكومية
        "665_group", //البيانات الخاصة بالشركات والمكاتب
        "668_group", //تعهدات
    ];

    let IsVaildTime = currentHour >= 7 && currentHour <= 15;
    let IsVaildDay = currentDay >= 0 && currentDay <= 4;

    if(IsVaildTime && IsVaildDay){
        Values.forEach((Hiding) => document.getElementById(Hiding).style.display = "block");
        document.getElementById("98319").style.display = "none"; //ليبل التنبيه
    }else{
        Values.forEach((Hiding) => document.getElementById(Hiding).style.display = "none");
        document.getElementById("98319").style.display = "block"; //ليبل التنبيه
        document.getElementById("98319").style.cssText =
            "color: #610000; font-size: 20px; font-weight: bold; padding-top: 15px; padding-bottom: 15px; text-align: center;";
    }
}