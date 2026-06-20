function openModal(){
    document.getElementById("offerModal").style.display="block";
}

function closeModal(){
    document.getElementById("offerModal").style.display="none";
}

function saveCart(){
    localStorage.setItem("cartItem","Laptop");
    alert("Cart Saved");
}

function showCart(){
    let item = localStorage.getItem("cartItem");

    document.getElementById("cartResult").innerHTML =
    "Cart Item: " + item;
}

function getLocation(){

    if(navigator.geolocation){

        navigator.geolocation.getCurrentPosition(
            function(position){

                document.getElementById("location").innerHTML =
                "Latitude: " +
                position.coords.latitude +
                "<br>Longitude: " +
                position.coords.longitude;

            }
        );
    }
}