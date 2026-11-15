{
  let First_Values = [
    {
      Selected_Value: "طلب منح حصة جديدة",
      Group_Number: [],
      Fields_Prog: [[]],
      Fields_Location: [[]],
    },
    {
      Selected_Value: "طلب استبدال محرك او رأس توليد او إعادة كشف",
      Group_Number: [],
      Fields_Prog: [
        []
    ],
      Fields_Location: [[]],
    },
    {
      Selected_Value: "طلب تجديد حصة",
      Group_Number: [],
      Fields_Prog: [[]],
      Fields_Location: [[]],
    },
    {
      Selected_Value: "طلب تنازل الى شخص آخر",
      Group_Number: [],
      Fields_Prog: [[], []],
      Fields_Location: [[], []],
    },
    {
      Selected_Value: "طلب تخصيص مخول",
      Group_Number: [3],
      Fields_Prog: [
        [
          "Fnm", //الاسم الاول
          "Snm", //الاسم الثاني
          "Thnm", //الاسم الثالث
          "Fournm", //الاسم الرابع
          "Mnm", //اسم الام الاول
          "MSecond", //اسم الام الثاني
          "Mthird", //اسم الام الثالث
          "AdressAuth", //العنوان
        ],
      ],
      Fields_Location: [
        [0, 1, 2, 3, 4, 5, 6, 7]
        ],
    },
  ];

  let Result = First_Values.find(
    (Checking) => this.inputFormField.Dnm === Checking.Selected_Value,
  );
  if (Result) {
    Result.Group_Number.forEach((Groups) => {
      let Field_Prog = Result.Fields_Prog[Result.Group_Number.indexOf(Groups)];
      let Field_Location =
        Result.Fields_Location[Result.Group_Number.indexOf(Groups)];

      Field_Prog.forEach((Checking) => {
        if (Checking == null || Checking == "") {
          let index_Value = Field_Prog.indexOf(Checking);
          this.evalErr.push(
            `الحقل ${this.group_of_form[Groups].fields[Field_Location[index_Value]].label} مطلوب`,
          );
        }
      });
    });
  }
}
