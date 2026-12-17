//console.log(document);
//console.log(document.all);
//console.log(document.all(4));
//console.log(document.all.length);
//console.log(document.domain);
//console.log(document.URL);
//console.log(document.doctype
//);
//
//
//console.log(document.head);
//
//console.log(document.body);
//
//console.log(document.charset);
//console.log(document.contentType);
//
//console.log(document.body.className);
//
//console.log(document.body.classList);
//
//console.log(document.forms);
//console.log(document.forms[0]);
//
//console.log(document.forms[0].id);
//
//console.log(document.forms[0].className);

//dom selectors for single elements in js
//let headers = document.getElementsByTagName('h1');
//headers = Array.from(headers);
//headers.forEach((header,index) => {
//console.log(header.className);
//header.style.color = 'white';
////header.style.color = '#fff';
//
//header.style.backgroundColor = "blue";
//header.style.padding = '10px';
//header.style.borderRadius = '5px';
//header.style.textAlign = 'center';
//
//header.innerHTML = `hello : ${index}`;
//
//
//});
//
//

//dom selectors for multiple elements in js
//
//let header = document.getElementById('add-post-title-id');
//header.style.color = 'white';
////header.style.color = '#fff';
//
//header.style.backgroundColor = "blue";
//header.style.padding = '10px';
//header.style.borderRadius = '5px';
//header.style.textAlign = 'center';


//let header = document.querySelector('#add-post-title-id');
//
//header.style.color = 'white';
////header.style.color = '#fff';
//
//header.style.backgroundColor = "blue";
//header.style.padding = '10px';
//header.style.borderRadius = '5px';
//header.style.textAlign = 'center';



//observing parent ,children,sibling properties

//let  tbody =document.querySelector('tbody');
//
//console.log(tbody);
//
//
//console.log(tbody.children); //çocukları döndür tbody içindeki olan
//console.log(tbody.childElementCount); //çocuklaron element sayısı döndürür
//
//console.log(tbody.children[1]);//1.çocuk  içindekini verir neler içeriyor
//
//tbody.children[1].innerHTML= '<span>test</span>';//bu şekille herhangi bir html elemtini ekleyebilirm mesela bırda 1.child tan sonra  eklendi 
//
//
//console.log(tbody.firstElementChild);//1.element i yazdırdı(ilk) çocuk
//
//
//console.log(tbody.lastElementChild);//son element i yazdırır. (son) çocuk.
//
//



//creat element with dom in js

//
//
// const tr = document.createElement('tr'); //bu şrkilde  biz  tag oluşturmuş oluruz 
//
//
//  const td1 = document.createElement('td'); //bu şrkilde  biz  tag oluşturmuş oluruz 
//
//  td1.className= 'post'; //class adını veririz td1 taga  <td></td>
//  td1.innerHTML = 'post 6';//yazı yazmış oluruz td1 taga  <td> post 1</td>
//
//td1.setAttribute('title','post-title-6');
//
//console.log(td1);// <td class ="post" title="post-title-6"> post 1</td>
//
//
//  const td2 = document.createElement('td'); //bu şrkilde  biz  tag oluşturmuş oluruz 
//
//
//
//   const span = document.createElement('span'); //span elemnti oluşumu
//
//   span.className='fa fa-times float-right pr-3';  //span elementine class adı vermek için
//
//   td2.append(span); //td2 içine span geçmesi için  aapend() metodu kullanılır.
//
//   console.log(td2); //<td><span class="fa fa-times floart-right pr-3"></span></td>
//
//tr.append(td1,td2); //bu şekilde td1  ve td2 yi tr içime  almış oluruz.
//
//console.log(tr); // <tr>
//// <td class="post" title="post-title-6">post1</td>
//// <td>
//// <span class="fa fa-times float-right pr-3"></span>
//// </td>
//// </tr>
//
//
//document.querySelector('tbody').append(tr);//biz tbody içine nasıl bu post 6 elemtini ekleriz  yani tabloya  yine  queryselector kullanarak koyaraz  ardından append metoduyla tr yi tbody içien alırız .
//


//various event listeners in js

//const clearBtn = document.querySelector('.clear-post'); //sen cear-post class ına bir element oluştur.

//clearBtn.addEventListener('click', function(event){
//
//    console.log('hi roaa alali');
//});//kullanıcı click yaptığında event adlı elemte bir şeyler  yaptır.



//clearBtn.addEventListener('dblclick', function(event){
//
//    console.log('hi');
//});//kullanıcı 2 kere click yaptığında event adlı elemte bir şeyler  yaptır.
//

//clearBtn.addEventListener('mouseover', function(event){
//
//    console.log('hi roaa alali');
//});//kullanıcı click yaptığında event adlı elemte bir şeyler  yaptır.
//


// 
//clearBtn.addEventListener("mouseup", function(event){
//
//    console.log('hi roaa alali');
//});//kullanıcı click yaptığında event adlı elemte bir şeyler  yaptır.
//


// 
//clearBtn.addEventListener("mousedown", function(event){
//
//    console.log('hi roaa alali');
//});//kullanıcı click yaptığında event adlı elemte bir şeyler  yaptır.
//




// 
//clearBtn.addEventListener("mousemove", function(event){
//
//    console.log('hi roaa alali');
//});//kullanıcı click yaptığında event adlı elemte bir şeyler  yaptır.



// 
//clearBtn.addEventListener("click", function(event){
//console.log(event);
//console.log(event.clientX);
//console.log(event.clientY);
//console.log(event.offsetX);
//console.log(event.offsetY);

//console.log(event.altKey);

//console.log(event.shiftKey);

//console.log(event.target);

//console.log(event.target.id); 

//console.log(event.target.className);
//
//console.log(event.target.innerHTML);

//event.target.style.backgroundColor = "yellow";
//});//kullanıcı click yaptığında event adlı elemte bir şeyler  yaptır.


//
//console.log(localStorage); //output storage {length: 0}
//
//localStorage.setItem("name","roaa alali"); //output  Storage {name: 'roaa alali', length: 1}
//
//
//
//let name  =  localStorage.getItem("name");
//
//console.log(name);
//
//
////remove item from localstorage
//
//localStorage.setItem('age',15);  //item ekleme
//localStorage.setItem("sallary", 500);   //item ekleme
//
//console.log(localStorage);//localstorage yazdırma
//
//localStorage.removeItem('age');//item silme
//
//console.log(localStorage); //sildikten sonra
//
//
//localStorage.clear(); //ben localstorage içindeki her şeyi silmek istiyorsam clear() fonksiyonunu kullanırım .
//
//
//console.log(localStorage);//sildikten sonra
//


//dealing with numbers in localstorage
//
//
//localStorage.setItem('age',23);
//
//let age =Number(localStorage.getItem('age'));
//
//console.log(age + 10);



//object and array storage in localstorage 
//
//let user = {
//    name  : 'roaa alali', age : 22,
//
//};
//
//localStorage.setItem("person",JSON.stringify(user));
//
//
//
//let per = localStorage.getItem("person");
//
//let x = JSON.parse(localStorage.getItem("person"));
//
//console.log(x);
//
//console.log("from localstorage = "+per);