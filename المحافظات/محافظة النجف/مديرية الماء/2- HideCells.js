{
    hidingc(event1){
        this.inputFormField["oname"] = null; //اسم صاحب الاشتراك الحالي
        this.inputFormField["nosub"] = null; //رقم الاشتراك
        if(event == "تغيير اسم المشترك" || event == "ايقاف تحقق اجور الماء" || event == "اعادة فتح مجرى الماء"){
            document.getElementById("74363").style.display = "block";
            document.getElementById("86212").style.display = "block";
        }else{
            document.getElementById("74363").style.display = "none";
            document.getElementById("86212").style.display = "none";
        }
    },

    First_Hide(event){
        let First_Group = [
            "74351", //الاسم الاول
            "74352", //الاسم الثاني
            "74353", //الاسم الثالث
            "74354", //الاسم الرابع
            "74355", //اللقب
            "74356", //اسم الام الاول
            "74357", //اسم الام الثاني
            "74358", //اسم الام الثالث
            "74359", //رقم البطاقة الوطنية
        ],
        Second_Group = [
            "98132", //اسم الدائرة او المؤسسة
            "98133", //اسم الوزارة او الجهة غير المرتبطة بوزارة
            "98135", //اسم المخول او الممثل القانوني
        ];

        let Values = [
            {
                Selected_Value: "مواطن",
                Showed_Fields: [...First_Group],
                Hidden_Fields: [...Second_Group],
            },
            {
                Selected_Value: "مؤسسة حكومية",
                Showed_Fields: [...Second_Group],
                Hidden_Fields: [...First_Group],
            },
        ];

        let Fields_Progs = [
            "name", //الاسم الاول
            "sname", //الاسم الثاني
            "fname", //الاسم الثالث
            "gfname", //الاسم الرابع
            "nname", //اللقب
            "mname", //اسم الام الاول
            "fmname", //اسم الام الثاني
            "gfmname", //اسم الام الثالث
            "idno", //رقم البطاقة الوطنية
            "OrganizationName", //اسم الدائرة او المؤسسة
            "NameOfMinistry", //اسم الوزارة او الجهة غير المرتبطة بوزارة
            "Authorized", //اسم المخول او الممثل القانوني
        ];

        Fields_Progs.forEach((Clearing) => this.inputFormField[Clearing] = null);

        let Result = Values.find((item) => item.Selected_Value == event);
        if(Result){
            Result.Showed_Fields.forEach((Show) => document.getElementById(Show).style.display = "block");
            Result.Hidden_Fields.forEach((Hide) => document.getElementById(Hide).style.display = "none");
        }else{
            First_Group.forEach((Show) => document.getElementById(Show).style.display = "none");
            Second_Group.forEach((Hide) => document.getElementById(Hide).style.display = "none");
        }

        if(event == "مواطن"){
            this.inputFormField.name = this.user.first_name;
            document.getElementsByName("name")[0].disabled = true; //الاسم الاول

            this.inputFormField.sname = this.user.middle_name;
            document.getElementsByName("sname")[0].disabled = true; //الاسم الثاني

            this.inputFormField.fname = this.user.last_name;
            document.getElementsByName("fname")[0].disabled = true; //الاسم الثالث

            this.inputFormField.gfname = this.user.forth_name;
            document.getElementsByName("gfname")[0].disabled = true; //الاسم الرابع

            this.inputFormField.mobilno = this.user.phone_num;
            document.getElementsByName("mobilno")[0].disabled = true; //رقم الهاتف
        }
    }
}