{
    First_Filter(event){
        let Values = [
            {
                Selected_Value: "قسم المشاريع الوطنية الرقمية",
                Showed_Value: ["شعبة ادارة الفرق وقياس الاداء", "شعبة ادارة المخاطر", "شعبة الدعم والاستشارات", "مدير القسم"],
            }, //قسم المشاريع
            {
                Selected_Value: "قسم البيانات والحلول وإدارة الخدمات الرقمية",
                Showed_Value: ["شعبة ادارة البيانات", "شعبة النظم والحلول", "شعبة إدارة الخدمات", "مدير القسم"],
            }, //قسم الحلول
            {
                Selected_Value: "قسم البنى التحتية",
                Showed_Value: ["شعبة الشبكات", "شعبة امن المعلومات", "شعبة الخوادم", "شعبة الدعم اللوجستي", "مدير القسم"],
            }, //قسم البنى
            {
                Selected_Value: "قسم السياسات والامتثال والجودة",
                Showed_Value: ["شعبة السياسات والتشريعات", "شعبة متابعة التنفيذ وضمان الامتثال", "شعبة التميز المؤسسي", "شعبة متابعة المعايير الدولية والمحلية", "مدير القسم"],
            }, //قسم السياسات
        ];

        this.inputFormField["bbb"] = null; //الشعبة
        let Result = Values.find((Checking) => event === Checking.Selected_Value);

        if(Result){
            document.getElementById("97962").style.display = "block";
            this.group_of_form[0].fields[5].properties[0].values = Result.Showed_Value;
        }else{
            document.getElementById("97962").style.display = "none";
        }
    },

    First_Check(event){
        // if(event.length > 2){
        //     document.getElementById("97957").style.border = '2px solid red';

        //     const Help = document.createElement('small');
        //     Help.textContent = "يجب اختيار دائرتين فقط";

        //     document.getElementById("97957").insertAdjacentElement('afterend', Help);
        // }

        // التحقق من عدد القيم المختارة
        // التحقق من عدد القيم المختارة
        // التحقق من عدد القيم المختارة
        if (event.length > 2) {

            // تغيير لون إطار الحقل إلى الأحمر
            document.getElementById("97957").style.border = '1px solid red';

            // التحقق من وجود النص المساعد مسبقاً
            let Help = document.getElementById("97957-help");

            if (!Help) {
                Help = document.createElement('small');

                // إعطاء النص المساعد معرفاً لمنع تكراره
                Help.id = "97957-help";

                Help.textContent = "يجب اختيار دائرتين فقط";

                // تنسيق النص المساعد
                Help.style.fontSize = '16px';
                Help.style.fontWeight = '500';
                Help.style.color = '#d32f2f';
                Help.style.display = 'block';
                Help.style.marginTop = '0px';
                // إضافة النص أسفل حقل Checklist
                document.getElementById("97957").insertAdjacentElement('afterend', Help);
            }

        } else {

            // إعادة لون الإطار إلى وضعه الطبيعي
            document.getElementById("97957").style.border = '';

            // إزالة النص المساعد إذا كان موجوداً
            document.getElementById("97957-help")?.remove();
        }
    }
}