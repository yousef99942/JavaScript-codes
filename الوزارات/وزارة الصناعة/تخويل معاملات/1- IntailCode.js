{
    const now = new Date();
    const currentHour = now.getHours();

    let Values = [
        "15188", //الوزارة
        "15189", //الدائرة
        "600_group", //معلومات تخص المواطن
        "11079_group", //معلومات تخص المشروع
        "11139_group", //تعهد خاص بالمخولين
    ];

    if(currentHour >= 7 && currentHour <= 15){
        Values.forEach((Hiding) => document.getElementById(Hiding).style.display = "block");
        document.getElementById("98317").style.display = "none"; //ليبل التنبيه
    }else{
        Values.forEach((Hiding) => document.getElementById(Hiding).style.display = "none");
        document.getElementById("98317").style.display = "block"; //ليبل التنبيه
        document.getElementById("98317").style.cssText =
            "color: #610000; font-size: 20px; font-weight: bold; padding-top: 15px; padding-bottom: 15px; text-align: center;";
    }
}