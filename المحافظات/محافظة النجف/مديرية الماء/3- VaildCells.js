{
  if (
    this.inputFormField.sel === "تغيير اسم المشترك" ||
    this.inputFormField.sel === "ايقاف تحقق اجور الماء" ||
    this.inputFormField.sel === "اعادة فتح مجرى الماء"
  ) {
   if (
      this.inputFormField["oname"] == null ||
      this.inputFormField["oname"] == ""
    ) {
        this.evalErr.push(`الحقل ${this.group_of_form[0].fields[18].label} مطلوب`); 
    }
    
   if (
      this.inputFormField["nosub"] == null ||
      this.inputFormField["nosub"] == ""
    ) {
        this.evalErr.push(`الحقل ${this.group_of_form[0].fields[19].label} مطلوب`);
    }
  }

  //--------------------------------------------------------------------------------------------
  let Values = [
    {
      Selected_Value: "مواطن",
      Fields_Prog: [
        "name", //الاسم الاول
        "sname", //الاسم الثاني
        "fname", //الاسم الثالث
        "gfname", //الاسم الرابع
        "nname", //اللقب
        "mname", //اسم الام الاول
        "fmname", //اسم الام الثاني
        "gfmname", //اسم الام الثالث
        "idno", //رقم البطاقة الوطنية
      ],
      Fields_Loction: [4, 5, 6, 7, 8, 9, 10, 11, 12],
    },
    {
      Selected_Value: "مؤسسة حكومية",
      Fields_Prog: [
        "OrganizationName", //اسم الدائرة او المؤسسة
        "NameOfMinistry", //اسم الوزارة او الجهة غير المرتبطة بوزارة
        "Authorized", //اسم المخول او الممثل القانوني
      ],
      Fields_Loction: [13, 14, 15],
    },
  ];

  let Result = Values.find((item) => item.Selected_Value === this.inputFormField.Applicant);

  if(Result){
    Result.Fields_Prog.forEach((Checking) => {
      let index = Result.Fields_Prog.indexOf(Checking);
      if (
        this.inputFormField[Checking] == null ||
        this.inputFormField[Checking] == ""
      ) {
        this.evalErr.push(`الحقل ${this.group_of_form[1].fields[Result.Fields_Loction[index]].label} مطلوب`);
      }
    })
  }
}