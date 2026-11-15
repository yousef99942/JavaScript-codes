$userBill = [];
foreach($this->paymentItems as $payment_item){
$total_price = $payment_item->cost;

$Workshop_Type = $this->serviceRequest->WorkshopChoose; //نوع الدورة
$DaysNumber = $this->serviceRequest->noOfDays; //مدة الدورة
$Apply_Type = $this->serviceRequest->FFGG; //نوع الاستمارة

if($Apply_Type === "استمارة الترشيح للبرامج التدريبية"){
    if(
        $Workshop_Type === "البرنامــــــج المتخصـص لمنـــح حـــق التخويل من الدرجة (أ) والدرجة (ب) للمصارف" ||
        $Workshop_Type === "البرنامج المتخصص في اعداد المخمنين" ||
        $Workshop_Type === "البرنامج المتخصص في تأهيل الإدارات الوسطى"
    ){
        $total_price = 100000;
    }elseif($Workshop_Type === "برنامج وكلاء الإخراج الكمركي"){
        $total_price = 1100000;
    }elseif($Workshop_Type === "اخرى"){
        if($DaysNumber === "(5-7) ايام"){
		    $total_price = 30000;
        }elseif($DaysNumber === "(7-30) ايام"){
            $total_price = 40000;
        }elseif($DaysNumber === "(30-60) ايام"){
            $total_price = 50000;
        }elseif($DaysNumber === "(60-90) ايام"){
            $total_price = 60000;
        }else{
            $total_price = 0;
        }
    }else{
        $total_price = 0;
    }
}else{
	$total_price = 0;
}


$ratios = [];
foreach($this->ratios as $ratio){
array_push($ratios, [
'payment_transaction_ratio_id' => $ratio->id,
'value' => $ratio->ratio * 0.01 * $total_price
]);}

array_push($userBill,[
'user_id' => $this->userId,
'service_id' => $this->serviceId,
'service_request_id' => $this->serviceRequestId,
'payment_item_id' => $payment_item->id,
'quantity' => 1,
'total_price' => $total_price,
'ratios' => $ratios
]
);
}

return $userBill;