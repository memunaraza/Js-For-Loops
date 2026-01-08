var arr = ["dave", "john", "smith", "william", "jones"];
var picUrl = [
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNatPJ6cB-XkyGkyVj6QiL3WmSYZv4gUvzUw&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAzBE_P3rPclK8gJnC-y1Mq7kNOvyL8yUHlg&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQEENRcvmpNONGi22Q4Cw4nDaSbp1unguDCQ&s",
  "https://i.pinimg.com/1200x/ff/81/19/ff81193bc34d6a1308e008edb6186444.jpg",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjk1tVipWnRnQNsM3BWLsfdCQfnulrlrqEXA&s",
];

for (var i = 0; i < arr.length; i++) {

  document.write(`<div class="container"> 
    <div class="card-group mycards">
  <div class="card mb-4 me-3">
    <img src="${picUrl[i]}" class="card-img-top" alt="...">
    <div class="card-body">
      <h5 class="card-title">${arr[i]}</h5>
      <p class="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
      <p class="card-text"><small class="text-body-secondary">Last updated 3 mins ago</small></p>
    </div>
  </div>
  <div class="card mb-4 me-3">
    <img src="${picUrl[i]}" class="card-img-top" alt="...">
    <div class="card-body">
      <h5 class="card-title">${arr[i]}</h5>
      <p class="card-text">This card has supporting text below as a natural lead-in to additional content.</p>
      <p class="card-text"><small class="text-body-secondary">Last updated 3 mins ago</small></p>
    </div>
  </div>
  <div class="card mb-4">
    <img src="${picUrl[i]}" class="card-img-top" alt="...">
    <div class="card-body">
      <h5 class="card-title">${arr[i]}</h5>
      <p class="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This card has even longer content than the first to show that equal height action.</p>
      <p class="card-text"><small class="text-body-secondary">Last updated 3 mins ago</small></p>
    </div>
  </div>
</div>
</div>`);
}
console.log("Loop ended");
