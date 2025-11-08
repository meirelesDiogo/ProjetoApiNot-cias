const chaveApi = "7b5583d047614c5aba18f9f304e60b7a";

function callApi() {
  const categoria = document.getElementById("selectCategoria").value;
  const container = document.getElementById("noticias");

  container.innerHTML = `<p>🔄 Carregando notícias...</p>`;

  // 🔹 Sem language=pt → mais notícias aparecem
  fetch(`https://newsapi.org/v2/top-headlines?country=us&category=${categoria}&apiKey=${chaveApi}`)
    .then(response => response.json())
    .then(data => {
      console.log(data); // veja as notícias no console

      if (data.status !== "ok" || !data.articles || data.articles.length === 0) {
        container.innerHTML = `<p>⚠️ Nenhuma notícia encontrada para esta categoria.</p>`;
        return;
      }

      container.innerHTML = data.articles.map(article => `
        <div class="noticia">
          <h2>${article.title}</h2>
          ${article.urlToImage ? `<img src="${article.urlToImage}" alt="Imagem da notícia">` : ""}
          <p>${article.description || ""}</p>
          <a href="${article.url}" target="_blank">Ler mais →</a>
        </div>
      `).join('');
    })
    .catch(error => {
      container.innerHTML = `<p style="color:red;">❌ Erro ao buscar notícias.</p>`;
      console.error(error);
    });
}
