let show=document.querySelector(".box .image .show");
if(localStorage.getItem("phone") && localStorage.getItem("bgColor")){
    show.src=localStorage.getItem("phone");
    document.body.style.backgroundColor=localStorage.getItem("bgColor");
}else{
    show.src="./image/ph-blue.png";
    document.body.style.backgroundColor="#227dc8";
}
function changePhoto(image){
    show.src=image.src;
    document.body.style.backgroundColor=image.dataset.bgcolor;
    localStorage.setItem('phone',image.src);
    localStorage.setItem('bgColor',image.dataset.bgcolor);
}   