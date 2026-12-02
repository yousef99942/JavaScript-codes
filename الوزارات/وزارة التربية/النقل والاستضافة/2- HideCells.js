{
    First_Hide(event){
        this.inputFormField["Country"] = null; //اسم الدولة المراد النقل منها أو إليها
        this.inputFormField["Dire"] = null; //المديرية المراد النقل او الاستضافة منها
        this.inputFormField["governorate"] = null; //المحافظة
        this.inputFormField["Dire1"] = null; //المديرية المراد النقل او الاستضافة إليها
        if(event === "نقل داخلي" || event === "الاستضافة"){
            document.getElementById("98029").style.display = "none"; //اسم الدولة المراد النقل منها أو إليها
            document.getElementById("97428").style.display = "block"; //المديرية المراد النقل او الاستضافة منها
            document.getElementById("97431").style.display = "block"; //المحافظة
            document.getElementById("97434").style.display = "block"; //المديرية المراد النقل او الاستضافة إليها
        }else if(event === "نقل خارجي"){
            document.getElementById("98029").style.display = "block"; //اسم الدولة المراد النقل منها أو إليها
            document.getElementById("97428").style.display = "none"; //المديرية المراد النقل او الاستضافة منها
            document.getElementById("97431").style.display = "none"; //المحافظة
            document.getElementById("97434").style.display = "none"; //المديرية المراد النقل او الاستضافة إليها
        }else{
            document.getElementById("98029").style.display = "none"; //اسم الدولة المراد النقل منها أو إليها
            document.getElementById("97428").style.display = "none"; //المديرية المراد النقل او الاستضافة منها
            document.getElementById("97431").style.display = "none"; //المحافظة
            document.getElementById("97434").style.display = "none"; //المديرية المراد النقل او الاستضافة إليها
        }
    },
}