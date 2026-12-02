{
    let Values = [
        {
            Selected_Value: ["نقل داخلي", "الاستضافة"],
            Fields_Prog: [
                "Dire", //المديرية المراد النقل او الاستضافة منها
                "governorate", //المحافظة
                "Dire1", //المديرية المراد النقل او الاستضافة إليها
            ],
            Fields_Location: [13, 15, 16],
        },
        {
            Selected_Value: ["نقل خارجي"],
            Fields_Prog: ["Country"],
            Fields_Location: [1],
        },
    ];

    let Result = Values.find((item) =>
        item.Selected_Value.includes(this.inputFormField.Typesone)
    );

    if (Result) {
        Result.Fields_Prog.forEach((field, index) => {
            if (
                this.inputFormField[field] == null ||
                this.inputFormField[field] == ""
            ) {
                this.evalErr.push(
                    `الحقل ${this.group_of_form[0].fields[Result.Fields_Location[index]].label} مطلوب`
                );
            }
        });
    }
}