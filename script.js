document.addEventListener("DOMContentLoaded", () => {
    const secoes = document.querySelectorAll("section, footer");
    const linksMenu = document.querySelectorAll(".linha-de-partida a");

    const opcoesObserver = {
        root: null,
        rootMargin: "-25% 0px -65% 0px" 
    };

    const callbackObserver = (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const idSecao = entry.target.getAttribute("id");
                
                linksMenu.forEach((link) => {
            
                    link.classList.remove("active");
                    
                    
                    if (link.getAttribute("href") === `#${idSecao}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    };

    const observer = new IntersectionObserver(callbackObserver, opcoesObserver);
    
    secoes.forEach((secao) => {
        if (secao.id) {
            observer.observe(secao);
        }
    });

    
    linksMenu.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const targetId = link.getAttribute("href");
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const cabecalhoHeight = document.querySelector(".cabecalho").offsetHeight;
                
                const targetPosition = targetSection.offsetTop - (window.innerWidth > 768 ? cabecalhoHeight : 0);

                window.scrollTo({
                    top: targetPosition,
                    behavior: "smooth"
                });
            }
        });
    });
});