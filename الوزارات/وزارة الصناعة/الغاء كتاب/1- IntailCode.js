{
    const now = new Date();
    const currentHour = now.getHours();
    const currentDay = now.getDay();

    let Values = [
        "26888", //الوزارة
        "26889", //الدائرة
        "11451_group", //معلومات تخص المواطن
        "11454_group", //معلومات تخص المشروع
    ];

    let IsVaildTime = currentHour >= 7 && currentHour <= 15;
    let IsVaildDay = currentDay >= 0 && currentDay <= 4;

    if(IsVaildTime && IsVaildDay){
        Values.forEach((Hiding) => document.getElementById(Hiding).style.display = "block");
        document.getElementById("98331").style.display = "none"; //ليبل التنبيه
    }else{
        Values.forEach((Hiding) => document.getElementById(Hiding).style.display = "none");
        document.getElementById("98331").style.display = "block"; //ليبل التنبيه
        document.getElementById("98331").style.cssText =
            "color: #610000; font-size: 20px; font-weight: bold; padding-top: 15px; padding-bottom: 15px; text-align: center;";
    }
}