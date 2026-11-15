{
    ReqType(event){
        let Values = [
            {
                Selected_Value: "طلب منح حصة جديدة",
                Showed_Fields: [
                    "35783_group", // كتاب التخصيص الرسمي(كتاب مجلس المحافظة) والموافقة
                ],
                Hidden_Fields: [
                    "35903_group", //مجموعة بيانات المخول
                    "35789_group", // كتاب الناحية / مجلس المحافظة
                    "35859_group", // معلومات كتاب التجديد
                    "35923_group", // معلومات المتنازل اليه
                ],
            },
            {
                Selected_Value: "طلب استبدال محرك او رأس توليد او إعادة كشف",
                Showed_Fields: [
                    "35789_group", // كتاب الناحية / مجلس المحافظة
                ],
                Hidden_Fields: [
                    "35903_group", //مجموعة بيانات المخول
                    "35783_group", // كتاب التخصيص الرسمي(كتاب مجلس المحافظة) والموافقة
                    "35859_group", // معلومات كتاب التجديد
                    "35923_group", // معلومات المتنازل اليه
                ],
            },
            {
                Selected_Value: "طلب تجديد حصة",
                Showed_Fields: [
                    "35859_group", // معلومات كتاب التجديد
                ],
                Hidden_Fields: [
                    "35903_group", //مجموعة بيانات المخول
                    "35783_group", // كتاب التخصيص الرسمي(كتاب مجلس المحافظة) والموافقة
                    "35789_group", // كتاب الناحية / مجلس المحافظة
                    "35923_group", // معلومات المتنازل اليه
                ],
            },
            {
                Selected_Value: "طلب تنازل الى شخص آخر",
                Showed_Fields: [
                    "35923_group", // معلومات المتنازل اليه
                    "35783_group", // كتاب التخصيص الرسمي(كتاب مجلس المحافظة) والموافقة
                ],
                Hidden_Fields: [
                    "35903_group", //مجموعة بيانات المخول
                    "35789_group", // كتاب الناحية / مجلس المحافظة
                    "35859_group", // معلومات كتاب التجديد
                ],
            },
            {
                Selected_Value: "طلب تخصيص مخول",
                Showed_Fields: [
                    "35903_group", //مجموعة بيانات المخول
                ],
                Hidden_Fields: [
                    "35783_group", // كتاب التخصيص الرسمي(كتاب مجلس المحافظة) والموافقة
                    "35789_group", // كتاب الناحية / مجلس المحافظة
                    "35859_group", // معلومات كتاب التجديد
                    "35923_group", // معلومات المتنازل اليه
                ],
            },
        ];
        
        var Progs = [
            //مجموعة بيانات المخول
            "Fnm", //الاسم الاول
            "Snm", //الاسم الثاني
            "Thnm", //الاسم الثالث
            "Fournm", //الاسم الرابع
            "Mnm", //اسم الام الاول
            "MSecond", //اسم الام الثاني
            "Mthird", //اسم الام الثالث
            "AdressAuth", //العنوان
            // كتاب التخصيص الرسمي(كتاب مجلس المحافظة) والموافقة

            // كتاب الناحية / مجلس المحافظة

            // معلومات كتاب التجديد

            // معلومات المتنازل اليه
            
        ];

        Progs.forEach((Clearing) => this.inputFormField[Clearing] = null);

        let Result = Values.find((Finding) => event === Finding.Selected_Value);
        if(Result){
            Result.Showed_Fields.forEach((Hiding) => document.getElementById(Hiding).style.display = "block");

            Result.Hidden_Fields.forEach((Hiding) => document.getElementById(Hiding).style.display = "none");
        }else{
            Values.forEach((Moving) => {
                Moving.Showed_Fields.forEach((Hiding) => document.getElementById(Hiding).style.display = "none");
            })
        }
    },
}