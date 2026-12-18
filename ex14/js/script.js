(function () {
  "use strict";

  const wonders = [
    {
      id: 1,
      title: "1. Vịnh Hạ Long",
      image: "images/1-vinh-ha-long.jpg",
      alt: "Vịnh Hạ Long",
      description: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh."
    },
    {
      id: 2,
      title: "2. Hang Sơn Đoòng",
      image: "images/2-son-doong.jpg",
      alt: "Hang Sơn Đoòng",
      description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình."
    },
    {
      id: 3,
      title: "3. Thác Bản Giốc",
      image: "images/3-thac-ban-gioc.jpg",
      alt: "Thác Bản Giốc",
      description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng."
    },
    {
      id: 4,
      title: "4. Fansipan",
      image: "images/4-fansipan.jpg",
      alt: "Fansipan",
      description: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai."
    },
    {
      id: 5,
      title: "5. Đồng bằng sông Cửu Long",
      image: "images/5-mekong.jpg",
      alt: "Đồng bằng sông Cửu Long",
      description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam."
    },
    {
      id: 6,
      title: "6. Động Phong Nha",
      image: "images/6-phong-nha.jpg",
      alt: "Động Phong Nha",
      description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới."
    }
  ];

  const gridContainer = document.getElementById("wonders-grid");

  function renderWonders(list) {
    const fragment = document.createDocumentFragment();

    list.forEach(function (item) {
      const card = document.createElement("article");
      card.className = "wonder-card";

      const img = document.createElement("img");
      img.className = "wonder-image";
      img.src = item.image;
      img.alt = item.alt;
      img.width = 320;
      img.height = 150;
      img.loading = "lazy";

      const content = document.createElement("div");
      content.className = "wonder-content";

      const title = document.createElement("h2");
      title.className = "wonder-title";
      title.textContent = item.title;

      const desc = document.createElement("p");
      desc.className = "wonder-desc";
      desc.textContent = item.description;

      content.appendChild(title);
      content.appendChild(desc);
      card.appendChild(img);
      card.appendChild(content);
      fragment.appendChild(card);
    });

    gridContainer.appendChild(fragment);
  }

  renderWonders(wonders);
})();
