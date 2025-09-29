import React from 'react'

const App = () => {

  function readAmount(){

   let amount=document.getElementById("s1").value;
   document.getElementById("amount").value=amount;
  }

  function readYear(){
  let years=document.getElementById("s2").value;
   document.getElementById("years").value=years;

  }

    function readInterest(){
  let ins=document.getElementById("s3").value;
   document.getElementById("ins").value=ins;

  }


  function calculate(){

   let p=parseInt(document.getElementById("amount").value);
   let n=parseInt((document.getElementById("years").value)*12);
   let r=parseFloat((document.getElementById("ins").value)/100/12);

 let emi=Math.round(p*r/(1-(Math.pow(1/(1+r),n))));

 document.getElementById("hello").innerText=emi;






  }

 
  return (
    <>
    <div class="mt-4 justify-content-center d-flex">
    <h1>Emi Calculator</h1>
  </div>


 <div class="container  mt-5 d-flex justify-content-center">

  <div class="card shadow w-75 rounded-0 p-3">
   <div class="card-body">


  
    <div class="row">

     <div class="col-lg-4">

      <div class="input-group">
      <span class="input-group-text">Amount you need</span>
      <input type="text" placeholder="Amount" class="form-control" id="amount" min="100000" max="500000"/>
      
      </div>
     
     </div>

      <div class="col-lg-4">

       <div class="input-group">
         <span class="input-group-text">for</span>
       <input type="text" placeholder="years" size="2" class="form-control" id="years"/>
       <span class="input-group-text">years</span>
       </div>
      
     </div>

      <div class="col-lg-4">
       <div class="input-group">
        <span class="input-group-text">Interest rate</span>
        <input type="text" placeholder="Rate" size="2" class="form-control" id="ins"/>
        <span class="input-group-text">%</span>

       </div>
     </div>

    </div>

    

    <div class="row mt-4">

     <div class="col-lg-4">

      <input type="range" class="form-range" min="100000" max="500000" step="10000" onchange="readAmount()" id="s1"/>
      <div class="d-flex justify-content-between">
       <small>&#8377;100000</small>
       <small>&#8377;500000</small>
      </div>


     </div>

      <div class="col-lg-4">

        <input type="range" class="form-range" min="1" max="5" step="1" id="s2" onchange="readYear()"/>
      <div class="d-flex justify-content-between">
       <small>1 Year</small>
       <small>5 Year</small>
      </div>



     </div>

      <div class="col-lg-4">

         <input type="range" class="form-range" min="10" max="18" step="0.1" id="s3" onchange="readInterest()"/>
      <div class="d-flex justify-content-between">
       <small>10%</small>
       <small>18%</small>
      </div>


     </div>

    </div>


    <div class="text-end mt-5">
      <button class="btn btn-primary px-4" onclick="calculate()">Calculate</button>
    </div>

    <div class="mt-2">
  <h4 class="bg-secondary text-white p-4">Your Monthly EMI will be &#8377;<span id="hello"></span> per month</h4>
</div>
   
   </div>
  </div>
  

 </div>
 </>
    
  )
}

export default App


