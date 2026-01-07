let savol = confirm("misol yechasmi?");

if (savol === true) {
    alert("sizga sayt random son berad");
    

    const random = Math.floor(Math.random() * 100);
    
 
    const togriJavob = Math.pow(random, 5); 
    
    
    let userJavob = prompt("sizga random son " + random + " Uni 5 darajasini toping:");

    if (Number(userJavob) === togriJavob) {
        alert("To'g'ri!");
    } else {
        alert("xato. togri javob " + togriJavob);
    }

} else {
    alert("yaxshi, keyinroq korishamiz");
}