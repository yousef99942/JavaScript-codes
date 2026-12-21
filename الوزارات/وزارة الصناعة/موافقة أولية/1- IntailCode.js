{
    const now = new Date();
    const currentHour = now.getHours();

    let Values = [
        "15180", //الوزارة
        "15181", //الدائرة
        "11039_group", //معلومات تخص المواطن والمشروع
    ];

    if(currentHour >= 7 && currentHour <= 15){
        Values.forEach((Hiding) => document.getElementById(Hiding).style.display = "block");
        document.getElementById("98308").style.display = "none"; //ليبل التنبيه
    }else{
        Values.forEach((Hiding) => document.getElementById(Hiding).style.display = "none");
        document.getElementById("98308").style.display = "block"; //ليبل التنبيه
        document.getElementById("98308").style.cssText =
            "color: #610000; font-size: 20px; font-weight: bold; padding-top: 15px; padding-bottom: 15px; text-align: center;";
    }
}