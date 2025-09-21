const events = [
    {id:1, name:"Kambala Festival", date:"2025-11-10", location:"Mangaluru", desc:"Exciting buffalo race tradition."},
    {id:2, name:"Yakshagana Performance", date:"2025-12-05", location:"Udupi", desc:"Classical folk theater show."},
];

const container = document.getElementById('eventsContainer');

function displayEvents(list) {
    container.innerHTML = "";
    list.forEach(e => {
        const card = document.createElement('div');
        card.className = "card";
        card.innerHTML = `<div class="card-content">
                              <h3>${e.name}</h3>
                              <p>Date: ${e.date}</p>
                              <p>Location: ${e.location}</p>
                              <p>${e.desc}</p>
                              <button onclick="window.location.href='booking.html?type=event&id=${e.id}'">Register</button>
                          </div>`;
        container.appendChild(card);
    });
}

displayEvents(events);
