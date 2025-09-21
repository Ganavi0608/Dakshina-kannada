const hotels = [
    {id:1, name:"Sea View Resort", location:"Mangaluru", price:3000, rating:4.5},
    {id:2, name:"Mountain Inn", location:"Kodachadri", price:2500, rating:4.2},
];

const container = document.getElementById('hotelsContainer');

function displayHotels(list) {
    container.innerHTML = "";
    list.forEach(h => {
        const card = document.createElement('div');
        card.className = "card";
        card.innerHTML = `<div class="card-content">
                              <h3>${h.name}</h3>
                              <p>Location: ${h.location}</p>
                              <p>Price per night: ₹${h.price}</p>
                              <p>Rating: ${h.rating}</p>
                              <button onclick="window.location.href='booking.html?type=hotel&id=${h.id}'">Book Now</button>
                          </div>`;
        container.appendChild(card);
    });
}

displayHotels(hotels);
