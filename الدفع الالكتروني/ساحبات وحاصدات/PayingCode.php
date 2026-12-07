$userBill = [];
foreach($this->paymentItems as $payment_item){
$total_price = $payment_item->cost;
$ratios = [];

$Request_Type = $this->serviceRequest->RequestType; //نوع الطلب

if($Request_Type === "تسجيل الية زراعية"){
    $total_price = 25000;
}elseif($Request_Type === "رفع اشارة حجز"){
    $total_price = 10000;
}else{
    $total_price = 0;
}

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