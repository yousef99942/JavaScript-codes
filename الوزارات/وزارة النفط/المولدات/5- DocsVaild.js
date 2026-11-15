{
  // Function to handle document validation
  function validateDocuments(docsArray, PlaceNum) {
    // Loop through the docs array and validate each document field
    docsArray.forEach((docKey) => {
      if (Object.keys(this.inputDocsField).includes(docKey)) {
        // Loop through fields to find matching ones and validate
        this.group_of_docs[PlaceNum].fields.forEach((field) => {
          if (field.name == docKey) {
            // If no files uploaded, or document ID is null, add error
            if (
              this.inputDocsField[docKey].files.length === 0 &&
              field.document_id == null
            ) {
              this.evalErr.push(`الحقل ${field.label} مطلوب`);
            }
          }
        });
      } else {
        // If the document doesn't exist in inputDocsField, mark as required
        this.group_of_docs[PlaceNum].fields.forEach((field) => {
          if (docsArray.includes(field.name) && field.document_id == null) {
            this.evalErr.push(`الحقل ${field.label} مطلوب`);
          }
        });
      }
    });
  }

  let Values = [
    {
      Selected_Value: "طلب منح حصة جديدة",
      Docs_Prog: [[], [], [],],
      Group_Location: [],
    },
    {
      Selected_Value: "طلب استبدال محرك او رأس توليد او إعادة كشف",
      Docs_Prog: [[]],
      Group_Location: [],
    },
    {
      Selected_Value: "طلب تجديد حصة",
      Docs_Prog: [[]],
      Group_Location: [],
    },
    {
      Selected_Value: "طلب تنازل الى شخص آخر",
      Docs_Prog: [[]],
      Group_Location: [],
    },
    {
      Selected_Value: "طلب تخصيص مخول",
      Docs_Prog: [[]],
      Group_Location: [],
    },
  ];

  let Result = Values.find(
    (Checking) => this.form_data.Dnm === Checking.Selected_Value,
  );

  if (Result) {
    Result.Docs_Prog.forEach((Docs) => {
      validateDocuments.call(this, Docs, Result.Group_Location);
    });
  }
}
