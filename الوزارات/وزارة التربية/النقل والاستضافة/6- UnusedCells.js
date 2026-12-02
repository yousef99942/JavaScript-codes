{
    if (this.tab_click == "form") {
        let Values = [
            { Field_Prog: "Country", Field_ID: "98029", }, //اسم الدولة المراد النقل منها أو إليها
            { Field_Prog: "Dire", Field_ID: "97428", }, //اسم المدينة المراد النقل منها أو إليها
            { Field_Prog: "governorate", Field_ID: "97431", }, //اسم المؤسسة المراد النقل إليها
            { Field_Prog: "Dire1", Field_ID: "97434", }, //اسم المؤسسة المراد النقل إليها
        ];

        Values.forEach((Checking) => {
        if (this.form_data[Checking.Field_Prog] == null) {
            document.getElementById(Checking.Field_ID).style.visibility =
            "collapse";
        }
        });
    }
}