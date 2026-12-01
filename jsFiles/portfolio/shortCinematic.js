const itemsPerPage = 12;
let currentPage = 1;

fetch("https://opensheet.elk.sh/18qqmRSW7wCL0nvER4sQkkl391qQpT9_sEIqOs45XeLE/Portfolio%20Short%20Cinematic")
    .then(res => res.json())
    .then(data => {

        const sorted = [...data].sort((a, b) => {
            const [mA, dA, yA] = a.shortCinematicTime.trim().split("-");
            const [mB, dB, yB] = b.shortCinematicTime.trim().split("-");

            const dateA = new Date(yA, mA - 1, dA);
            const dateB = new Date(yB, mB - 1, dB);

            return dateB - dateA; // Newest first
        });

        console.log(sorted);

        renderPage(sorted, currentPage);
        renderPagination(sorted);
    })
    .catch(err => console.error(err));

function renderPage(data, page) {
    const start = (page - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const paginatedItems = data.slice(start, end);

    const grid = document.querySelector(".portfolioGrid");
    grid.innerHTML = "";

    paginatedItems.forEach(item => {
        const card = document.createElement("a");

        let link = item.shortCinematicLink;
        if (!/^https?:\/\//i.test(link)) {
            link = "https://" + link;
        }
        card.href = link;
        card.className = "portfolioCard";
        card.target = "_blank";

        card.innerHTML = `
            <div class="portfolioImage" style="background-image:url('${item.shortCinematicImage}')"></div>
            <div class="portfolioExtraInfo">
                <span class="portfolioSkills">${item.shortCinematicType}</span>
                <span class="portfolioTime">${item.shortCinematicTime}</span>
            </div>
        `;

        grid.appendChild(card);
    });
}